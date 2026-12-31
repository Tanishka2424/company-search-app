import { describe, expect, it } from 'vitest';
import { CSV_HEADERS } from '../types/company';
import { parseCompanies } from './parseCompanies';

const HEADER = CSV_HEADERS.join(',');
const CIN = 'U91543WB1991PTC100411';
const row = (cin = CIN, date = '1991-10-04', status = 'Active') =>
  `${cin},Test Private Limited,,West Bengal,${date},${status},100000`;
const parse = (...rows: string[]) => parseCompanies([HEADER, ...rows].join('\n'));

describe('CSV parser', () => {
  it('reads a valid row and turns a blank old name into null', () => {
    const { companies, issues } = parse(row());
    expect(issues).toHaveLength(0);
    expect(companies[0].oldName).toBeNull();
    expect(companies[0].paidUpCapitalInr).toBe(100000);
  });

  it('throws when columns are missing', () => {
    expect(() => parseCompanies('name\nTest')).toThrow('missing columns');
  });

  it('rejects duplicate and invalid CINs', () => {
    const { companies, issues } = parse(row(), row(), row('BAD'));
    expect(companies).toHaveLength(1);
    expect(issues.map((issue) => issue.line)).toEqual([3, 4]);
  });

  it('rejects impossible dates and unknown statuses', () => {
    const { companies, issues } = parse(
      row(CIN, '1991-02-30'),
      row(CIN, '1991-10-04', 'Closed'),
    );
    expect(companies).toHaveLength(0);
    expect(issues).toHaveLength(2);
  });
});