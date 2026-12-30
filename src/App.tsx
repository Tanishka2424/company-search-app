import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ParseIssue, SearchableCompany } from './types/company';
import { toSearchable } from './utils/normalize';
import { parseCompanies } from './utils/parseCompanies';

type LoadState =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; companies: SearchableCompany[]; issues: ParseIssue[] };

export default function App() {
  const [state, setState] = useState<LoadState>({ kind: 'loading' });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}companies.csv`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`HTTP ${response.status} loading companies.csv`);
        const { companies, issues } = parseCompanies(await response.text());
        setState({ kind: 'ready', companies: companies.map(toSearchable), issues });
      } catch (error) {
        if (controller.signal.aborted) return;
        setState({
          kind: 'error',
          message: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  if (state.kind === 'loading') {
    return (
      <main className="flex items-center gap-2 p-8">
        <LoaderCircle className="size-5 animate-spin" aria-hidden /> Loading companies
      </main>
    );
  }

  if (state.kind === 'error') {
    return (
      <main role="alert" className="flex items-center gap-2 p-8 text-red-700">
        <CircleAlert className="size-5" aria-hidden /> {state.message}
      </main>
    );
  }

  const { companies, issues } = state;
  const formerNames = companies.filter((company) => company.oldName).length;
  const sample = companies.find((company) => company.oldName);

  return (
    <main className="mx-auto max-w-2xl space-y-4 p-8 text-slate-900">
      <h1 className="flex items-center gap-2 text-2xl font-semibold">
        <CircleCheck className="size-6 text-green-700" aria-hidden /> Stage 1 data check
      </h1>
      <ul>
        <li>Companies loaded: {companies.length}</li>
        <li>With a former name: {formerNames}</li>
        <li>Rejected rows or parse issues: {issues.length}</li>
      </ul>
      {issues.map((issue, index) => (
        <p key={index} className="text-red-700">
          Line {issue.line}: {issue.message}
        </p>
      ))}
      <pre className="overflow-x-auto rounded border border-slate-300 p-4 text-sm">
        {JSON.stringify(sample, null, 2)}
      </pre>
    </main>
  );
}