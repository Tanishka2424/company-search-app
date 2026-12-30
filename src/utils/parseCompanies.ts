import Papa from 'papaparse';
import {
  COMPANY_STATUSES,
  CSV_HEADERS,
  type Company,
  type CompanyStatus,
  type ParseIssue,
  type ParseResult,
  type RawCompanyRow,
} from '../types/company';

const CIN_PATTERN = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/;

function isStatus(value: string): value is CompanyStatus {
  return (COMPANY_STATUSES as readonly string[]).includes(value);
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function parseCompanies(csvText: string): ParseResult {
  const parsed = Papa.parse<RawCompanyRow>(csvText, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: (header) => header.replace(/^\uFEFF/, '').trim(),
    transform: (value) => value.trim(),
  });

  const fields = parsed.meta.fields ?? [];
  const missing = CSV_HEADERS.filter((header) => !fields.includes(header));
  if (missing.length > 0) {
    throw new Error(`CSV is missing columns: ${missing.join(', ')}`);
  }

  const companies: Company[] = [];
  const issues: ParseIssue[] = parsed.errors.map((error) => ({
    line: (error.row ?? 0) + 2,
    message: error.message,
  }));
  const malformed = new Set(parsed.errors.map((error) => error.row));
  const seen = new Set<string>();

  parsed.data.forEach((row, index) => {
    if (malformed.has(index)) return;

    const line = index + 2;
    const cin = row.company_number.toUpperCase();
    const capital = Number(row.paid_up_capital_inr);
    const { status } = row;

    const reject = (message: string) => issues.push({ line, message });

    if (!CIN_PATTERN.test(cin)) return reject(`Invalid CIN "${cin}"`);
    if (seen.has(cin)) return reject(`Duplicate CIN "${cin}"`);
    if (!row.name) return reject('Company name is blank');
    if (!row.state) return reject('State is blank');
    if (!isStatus(status)) return reject(`Unknown status "${status}"`);
    if (!isIsoDate(row.incorporated)) {
      return reject(`Invalid date "${row.incorporated}"`);
    }
    if (!row.paid_up_capital_inr || !Number.isFinite(capital) || capital < 0) {
      return reject(`Invalid capital "${row.paid_up_capital_inr}"`);
    }

    seen.add(cin);
    companies.push({
      cin,
      name: row.name,
      oldName: row.old_name || null,
      state: row.state,
      incorporated: row.incorporated,
      status,
      paidUpCapitalInr: capital,
    });
  });

  return { companies, issues };
}