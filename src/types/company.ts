export const CSV_HEADERS = [
  'company_number',
  'name',
  'old_name',
  'state',
  'incorporated',
  'status',
  'paid_up_capital_inr',
] as const;

/** One CSV row exactly as parsed: every value is a string. */
export type RawCompanyRow = Record<(typeof CSV_HEADERS)[number], string>;

export const COMPANY_STATUSES = [
  'Active',
  'Amalgamated',
  'Strike Off',
  'Under Liquidation',
] as const;

export type CompanyStatus = (typeof COMPANY_STATUSES)[number];

export interface Company {
  cin: string;
  name: string;
  /** null when the CSV cell is blank */
  oldName: string | null;
  state: string;
  /** ISO date, YYYY-MM-DD */
  incorporated: string;
  status: CompanyStatus;
  paidUpCapitalInr: number;
}

export interface NormalizedName {
  /** lowercased, punctuation removed, Pvt/Ltd expanded */
  full: string;
  /** `full` without the trailing legal suffix */
  core: string;
}

export interface SearchableCompany extends Company {
  search: {
    cin: string;
    name: NormalizedName;
    oldName: NormalizedName | null;
  };
}

export interface ParseIssue {
  /** line number in the CSV file (header is line 1) */
  line: number;
  message: string;
}

export interface ParseResult {
  companies: Company[];
  issues: ParseIssue[];
}