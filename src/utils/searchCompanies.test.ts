import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { toSearchable } from './normalize';
import { parseCompanies } from './parseCompanies';
import { createSearchEngine } from './searchCompanies';

const csv = readFileSync('public/companies.csv', 'utf8');
const search = createSearchEngine(parseCompanies(csv).companies.map(toSearchable));
const types = (query: string) => search(query).map((r) => r.matchType);

describe('company search', () => {
  it('returns every company for an empty query', () => {
    expect(search('  ')).toHaveLength(600);
  });

  it('returns nothing for punctuation only', () => {
    expect(search('!!!')).toHaveLength(0);
  });

  it('finds a CIN regardless of case', () => {
    const [first] = search('u91543wb1991ptc100411');
    expect(first.matchType).toBe('cin-exact');
    expect(first.company.name).toBe('Quillon Agro India Private Limited');
  });

  it('finds a company by its former name', () => {
    const [first] = search('Everline Foods Pvt. Ltd.');
    expect(first.matchType).toBe('former-exact');
    expect(first.company.cin).toBe('U91543WB1991PTC100411');
  });

  it('ranks current names above former names', () => {
    expect(types('Harbourly Electricals').slice(0, 5)).toEqual([
      'name-exact',
      'name-exact',
      'former-exact',
      'former-exact',
      'former-exact',
    ]);
  });

  it('prefers the typed legal suffix', () => {
    expect(search('Manthan Logistics Limited')[0].company.name).toBe(
      'Manthan Logistics Limited',
    );
  });

  it('tolerates a typo', () => {
    const [first] = search('Manthan Logistcs');
    expect(first.matchType).toBe('name-fuzzy');
    expect(first.company.name).toContain('Manthan Logistics');
  });

  it('applies state and status filters', () => {
    const results = search('', { state: 'Kerala', status: 'Active' });
    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every((r) => r.company.state === 'Kerala' && r.company.status === 'Active'),
    ).toBe(true);
  });

  it('keeps matching while Pvt or Ltd is partly typed', () => {
    for (const suffix of ['Pv', 'Lt']) {
      const results = types(`Harbourly Electricals ${suffix}`);
      expect(results.length).toBeGreaterThan(0);
      expect(results.some((type) => type.endsWith('fuzzy'))).toBe(false);
    }
  });

  it('matches a partial CIN of six or more characters', () => {
    const results = search('U91543');
    expect(results.map((r) => r.company.cin)).toContain('U91543WB1991PTC100411');
    expect(search('U9154')).toHaveLength(0);
  });

  it('combines a query with a state filter', () => {
    const results = search('Harbourly Electricals', { state: 'Gujarat' });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((r) => r.company.state === 'Gujarat')).toBe(true);
  });

  it('does not fall back to fuzzy when filters hide real matches', () => {
    expect(search('Harbourly Electricals', { status: 'Strike Off' })).toHaveLength(0);
  });

  it('returns nothing for an unknown name', () => {
    expect(search('zzzzqq')).toHaveLength(0);
  });
});