import Fuse from 'fuse.js';
import type { NormalizedName, SearchableCompany } from '../types/company';
import type { MatchType, SearchFilters, SearchResult } from '../types/search';
import { normalizeCin, normalizeName } from './normalize';

/** Lower number ranks higher. */
const TIER: Record<MatchType, number> = {
  all: 0,
  'cin-exact': 1,
  'cin-prefix': 2,
  'name-exact': 3,
  'former-exact': 4,
  'name-partial': 5,
  'former-partial': 6,
  'name-fuzzy': 7,
  'former-fuzzy': 7,
};

const CIN_QUERY = /^[LU]\d{5}/;

const ABBREVIATIONS: Partial<Record<string, string>> = {
  private: 'pvt',
  limited: 'ltd',
};

/** True when every query word starts some word of the name. */
function hasAllWords(name: NormalizedName, words: string[]): boolean {
  const nameWords = name.full.split(' ');
  return words.every((word, index) => {
    // The last word may still be being typed, e.g. "Pv" for Pvt or "Lt" for Ltd.
    const isLast = index === words.length - 1;
    return nameWords.some(
      (w) =>
        w.startsWith(word) ||
        (isLast && (ABBREVIATIONS[w]?.startsWith(word) ?? false)),
    );
  });
}

function classify(
  company: SearchableCompany,
  query: NormalizedName,
  cinQuery: string,
): MatchType | null {
  const { cin, name, oldName } = company.search;

  if (CIN_QUERY.test(cinQuery)) {
    if (cin === cinQuery) return 'cin-exact';
    return cin.startsWith(cinQuery) ? 'cin-prefix' : null;
  }

  const words = query.full.split(' ');
  if (name.core === query.core) return 'name-exact';
  if (oldName?.core === query.core) return 'former-exact';
  if (hasAllWords(name, words)) return 'name-partial';
  if (oldName && hasAllWords(oldName, words)) return 'former-partial';
  return null;
}

export function createSearchEngine(companies: SearchableCompany[]) {
  const fuse = new Fuse(companies, {
    keys: ['search.name.core', 'search.oldName.core'],
    includeScore: true,
    includeMatches: true,
    ignoreLocation: true,
    threshold: 0.25,
  });

  function fuzzy(query: NormalizedName) {
    if (query.core.length < 4) return [];
    return fuse.search(query.core).map(({ item, score, matches }) => ({
      company: item,
      matchType: (matches?.some((m) => m.key === 'search.name.core')
        ? 'name-fuzzy'
        : 'former-fuzzy') as MatchType,
      score: score ?? 1,
    }));
  }

  return function search(
    rawQuery: string,
    filters: SearchFilters = {},
  ): SearchResult[] {
    const query = normalizeName(rawQuery);
    const cinQuery = normalizeCin(rawQuery);

    let matches: (SearchResult & { score: number })[];

    if (!rawQuery.trim()) {
      matches = companies.map((company) => ({ company, matchType: 'all', score: 0 }));
    } else if (!query.full) {
      matches = [];
    } else {
      matches = companies.flatMap((company) => {
        const matchType = classify(company, query, cinQuery);
        return matchType ? [{ company, matchType, score: 0 }] : [];
      });
      // Typo tolerance is a fallback, so it never dilutes real matches.
      if (matches.length === 0 && !CIN_QUERY.test(cinQuery)) matches = fuzzy(query);
    }

    // A name typed with its suffix ("... Limited") prefers that exact form.
    const suffixRank = ({ company, matchType }: SearchResult) => {
      const matched = matchType.startsWith('former')
        ? company.search.oldName
        : company.search.name;
      return matched?.full === query.full ? 0 : 1;
    };

    return matches
      .filter(
        ({ company }) =>
          (!filters.state || company.state === filters.state) &&
          (!filters.status || company.status === filters.status),
      )
      .sort(
        (a, b) =>
          TIER[a.matchType] - TIER[b.matchType] ||
          a.score - b.score ||
          suffixRank(a) - suffixRank(b) ||
          a.company.name.localeCompare(b.company.name) ||
          a.company.cin.localeCompare(b.company.cin),
      )
      .map(({ company, matchType }) => ({ company, matchType }));
  };
}