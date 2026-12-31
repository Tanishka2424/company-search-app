import { Check, Copy } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CompanyStatus } from '../types/company';
import type { MatchType, SearchResult } from '../types/search';

const MATCH_LABELS: Record<MatchType, string | null> = {
  all: null,
  'cin-exact': 'Exact CIN match',
  'cin-prefix': 'Partial CIN match',
  'name-exact': 'Exact current name',
  'former-exact': 'Exact former name',
  'name-partial': 'Matched current name',
  'former-partial': 'Matched former name',
  'name-fuzzy': 'Close match: current name',
  'former-fuzzy': 'Close match: former name',
};

const STATUS_DOTS: Record<CompanyStatus, string> = {
  Active: 'bg-emerald-600',
  Amalgamated: 'bg-sky-600',
  'Strike Off': 'bg-rose-600',
  'Under Liquidation': 'bg-amber-500',
};

const dateFormat = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

const CELL = 'block py-0.5 md:table-cell md:px-3 md:py-2.5 md:align-top';


/** Crore from ₹1 crore upwards, lakh below it. */
function formatCapital(rupees: number): string {
  const inCrore = rupees >= 10_000_000;
  const value = rupees / (inCrore ? 10_000_000 : 100_000);
  const amount = value.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  return `₹${amount} ${inCrore ? 'Cr' : 'lakh'}`;
}


function CompanyRow({ company, matchType }: SearchResult) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const label = MATCH_LABELS[matchType];

  async function copyCin() {
    try {
      await navigator.clipboard.writeText(company.cin);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  return (
    <tr className="block border-b border-slate-200 px-3 py-3 hover:bg-slate-50 md:table-row md:p-0">
      <td className={CELL}>
        <p className="font-medium text-slate-900">{company.name}</p>
        {company.oldName && (
          <p className="text-xs text-slate-600">Formerly {company.oldName}</p>
        )}
        {label && <p className="text-xs text-blue-800">{label}</p>}
      </td>
      <td className={`${CELL} whitespace-nowrap`}>
        <span className="font-mono text-xs">{company.cin}</span>
        <button
          type="button"
          onClick={copyCin}
          aria-label={`Copy CIN ${company.cin}`}
          className="ml-1.5 align-middle text-slate-400 hover:text-blue-800"
        >
          {copyState === 'copied' ? (
            <Check className="size-3.5 text-emerald-700" aria-hidden />
          ) : (
            <Copy className="size-3.5" aria-hidden />
          )}
        </button>
        <span
          role="status"
          className={copyState === 'failed' ? 'ml-1.5 text-xs text-rose-700' : 'sr-only'}
        >
          {copyState === 'copied' && 'CIN copied'}
          {copyState === 'failed' && 'Copy failed'}
        </span>
      </td>
      <td className={CELL}>{company.state}</td>
      <td className={`${CELL} whitespace-nowrap tabular-nums`}>
        <span className="text-slate-500 md:hidden">Incorporated </span>
        {dateFormat.format(new Date(company.incorporated))}
      </td>
      <td className={`${CELL} whitespace-nowrap tabular-nums md:text-right`}>
        <span className="text-slate-500 md:hidden">Paid-up capital </span>
        {formatCapital(company.paidUpCapitalInr)}
      </td>
      <td className={`${CELL} whitespace-nowrap`}>
        <span
          className={`mr-1.5 inline-block size-2 rounded-full ${STATUS_DOTS[company.status]}`}
          aria-hidden
        />
        {company.status}
      </td>
    </tr>
  );
}

export default function CompanyTable({ results }: { results: SearchResult[] }) {
  return (
    <div className="overflow-x-auto border border-slate-300 bg-white">
      <table className="block w-full text-left text-sm md:table">
        <thead className="hidden border-b border-slate-300 bg-slate-100 text-xs text-slate-600 md:table-header-group">
          <tr>
            {['Company', 'CIN', 'State', 'Incorporated', 'Paid-up capital', 'Status'].map(
              (heading) => (
                <th
                  key={heading}
                  scope="col"
                  className={`px-3 py-2 font-semibold ${heading === 'Paid-up capital' ? 'text-right' : ''}`}
                >
                  {heading}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {results.map((result) => (
            <CompanyRow key={result.company.cin} {...result} />
          ))}
        </tbody>
      </table>
    </div>
  );
}