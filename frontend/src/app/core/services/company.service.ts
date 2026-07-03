import { Injectable, signal, computed } from '@angular/core';
import { Company } from '../models/erp.models';

const MOCK_COMPANIES: Company[] = [
  {
    id: 'comp-001',
    name: 'Cashew Pro Industries Pvt. Ltd.',
    shortName: 'Cashew Pro',
    gstin: '32AABCC1234A1Z5',
    address: 'Kollam, Kerala',
    state: 'Kerala',
    financialYear: '2024-2025',
    currency: 'INR',
  },
  {
    id: 'comp-002',
    name: 'Premier Cashew Exports Ltd.',
    shortName: 'Premier Cashew',
    gstin: '29AABCP5678B2Y6',
    address: 'Mangalore, Karnataka',
    state: 'Karnataka',
    financialYear: '2024-2025',
    currency: 'INR',
  },
];

@Injectable({ providedIn: 'root' })
export class CompanyService {
  readonly companies    = signal<Company[]>(MOCK_COMPANIES);
  readonly activeCompany = signal<Company>(MOCK_COMPANIES[0]);
  readonly activeCompanyId = computed(() => this.activeCompany().id);

  switchCompany(id: string): void {
    const company = this.companies().find(c => c.id === id);
    if (company) this.activeCompany.set(company);
  }
}
