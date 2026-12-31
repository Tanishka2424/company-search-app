import { CircleAlert, LoaderCircle, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import CompanyTable from './components/CompanyTable';
import { COMPANY_STATUSES, type SearchableCompany } from './types/company';
import type { SearchFilters } from './types/search';
import { toSearchable } from './utils/normalize';
import { parseCompanies } from './utils/parseCompanies';
import { createSearchEngine } from './utils/searchCompanies';

const PAGE_SIZE = 20;

const CONTROL =
  'w-full rounded-sm border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:outline-2 focus:outline-blue-800';

type LoadState =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; companies: SearchableCompany[]; rejected: number };

export default function App() {
  const [load, setLoad] = useState<LoadState>({ kind: 'loading' });
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>({});
  const [limit, setLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCompanies() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}companies.csv`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status} loading companies.csv`);
        const { companies, issues } = parseCompanies(await response.text());
        setLoad({
          kind: 'ready',
          companies: companies.map(toSearchable),
          rejected: issues.length,
        });
      } catch (error) {
        if (controller.signal.aborted) return;
        setLoad({
          kind: 'error',
          message: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    void loadCompanies();
    return () => controller.abort();
  }, []);

  const directory = useMemo(() => {
    if (load.kind !== 'ready') return null;
    return {
      total: load.companies.length,
      search: createSearchEngine(load.companies),
      states: [...new Set(load.companies.map((c) => c.state))].sort(),
    };
  }, [load]);

  // Search without the status filter, so each status tab can show its count.
  const matches = useMemo(
    () => directory?.search(query, { state: filters.state }) ?? [],
    [directory, query, filters.state],
  );

  // Every change to the query or filters goes back to the first page.
  function updateQuery(value: string) {
    setQuery(value);
    setLimit(PAGE_SIZE);
  }

  function updateFilters(next: SearchFilters) {
    setFilters(next);
    setLimit(PAGE_SIZE);
  }

  function clearAll() {
    updateQuery('');
    updateFilters({});
  }

  if (load.kind === 'error') {
    return (
      <main role="alert" className="flex items-center gap-2 p-8 text-red-700">
        <CircleAlert className="size-5" aria-hidden /> {load.message}
      </main>
    );
  }

  if (load.kind === 'loading' || !directory) {
    return (
      <main className="flex items-center gap-2 p-8">
        <LoaderCircle className="size-5 animate-spin" aria-hidden /> Loading companies
      </main>
    );
  }

  const results = filters.status
    ? matches.filter((match) => match.company.status === filters.status)
    : matches;
  const shown = results.slice(0, limit);
  const hasFilters = Boolean(filters.state || filters.status);
  const hiddenByFilters =
    results.length === 0 && hasFilters ? directory.search(query).length : 0;
  const remaining = results.length - shown.length;
  const hasCriteria = Boolean(query || filters.state || filters.status);

  const tabs = [undefined, ...COMPANY_STATUSES].map((status) => ({
    status,
    label: status ?? 'All',
    count: status
      ? matches.filter((match) => match.company.status === status).length
      : matches.length,
  }));

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-3 px-4 py-3">
          <h1 className="text-lg font-semibold">Company Search</h1>
          <p className="text-sm text-slate-300">{directory.total} companies</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-3 px-4 py-5">
        {load.rejected > 0 && (
          <p role="alert" className="text-sm text-amber-800">
            {load.rejected} CSV rows could not be read and are not searchable.
          </p>
        )}

        <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <label className="relative block">
            <span className="sr-only">Company name, former name or CIN</span>
            <Search className="absolute top-3 left-3 size-4 text-slate-400" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Search name, former name or CIN"
              className={`${CONTROL} pl-9`}
            />
          </label>

          <select
            aria-label="State"
            value={filters.state ?? ''}
            onChange={(e) =>
              updateFilters({ ...filters, state: e.target.value || undefined })
            }
            className={CONTROL}
          >
            <option value="">All states</option>
            {directory.states.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </select>
        </div>

        <div
          role="group"
          aria-label="Status"
          className="flex flex-wrap gap-x-5 border-b border-slate-300 text-sm"
        >
          {tabs.map(({ status, label, count }) => (
            <button
              key={label}
              type="button"
              aria-pressed={filters.status === status}
              onClick={() => updateFilters({ ...filters, status })}
              className={`border-b-2 py-2 ${
                filters.status === status
                  ? 'border-blue-800 font-semibold text-blue-800'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {label} <span className="tabular-nums">{count}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 text-sm text-slate-600">
          <p aria-live="polite">
            {results.length === 0
              ? 'No companies found'
              : `Showing ${shown.length} of ${results.length} companies`}
          </p>
          {hasCriteria && (
            <button
              type="button"
              onClick={clearAll}
              className="flex items-center gap-1 text-blue-800 hover:underline"
            >
              <X className="size-4" aria-hidden /> Clear all
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="space-y-2 border border-dashed border-slate-300 p-6 text-center text-slate-600">
            {hiddenByFilters > 0 ? (
              <>
                <p>
                  Your filters are hiding {hiddenByFilters} matching{' '}
                  {hiddenByFilters === 1 ? 'company' : 'companies'}.
                </p>
                <button
                  type="button"
                  onClick={() => updateFilters({})}
                  className="font-medium text-blue-800 hover:underline"
                >
                  Clear filters
                </button>
              </>
            ) : (
              <p>
                Check the spelling. For a CIN, type at least the first 6 characters,
                starting with U or L.
              </p>
            )}
          </div>
        ) : (
          <CompanyTable results={shown} />
        )}

        {remaining > 0 && (
          <button
            type="button"
            onClick={() => setLimit(limit + PAGE_SIZE)}
            className={`${CONTROL} font-medium hover:bg-slate-100`}
          >
            Show {Math.min(PAGE_SIZE, remaining)} more
          </button>
        )}
      </main>
    </div>
  );
}