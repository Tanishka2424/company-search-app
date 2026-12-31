import type { CompanyStatus, SearchableCompany } from './company';

export type MatchType =
  | 'all'
  | 'cin-exact'
  | 'cin-prefix'
  | 'name-exact'
  | 'former-exact'
  | 'name-partial'
  | 'former-partial'
  | 'name-fuzzy'
  | 'former-fuzzy';

export interface SearchResult {
  company: SearchableCompany;
  matchType: MatchType;
}

export interface SearchFilters {
  state?: string;
  status?: CompanyStatus;
}