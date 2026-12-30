import type { Company, NormalizedName, SearchableCompany } from '../types/company';

const LEGAL_SUFFIX = /\s+(private limited|limited|llp)$/;

export function normalizeText(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\bpvt\b/g, 'private')
    .replace(/\bltd\b/g, 'limited')
    .trim()
    .replace(/\s+/g, ' ');
}

export function normalizeName(value: string): NormalizedName {
  const full = normalizeText(value);
  return { full, core: full.replace(LEGAL_SUFFIX, '') };
}

export function normalizeCin(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

export function toSearchable(company: Company): SearchableCompany {
  return {
    ...company,
    search: {
      cin: normalizeCin(company.cin),
      name: normalizeName(company.name),
      oldName: company.oldName ? normalizeName(company.oldName) : null,
    },
  };
}