import { Component, ChangeDetectionStrategy, signal, computed, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MasterListComponent, MasterColumnDef, SummaryCard } from '../../../shared/components/master-list/master-list.component';

export type CompanyStatus = 'Active' | 'Inactive' | 'Draft' | 'Suspended';

export interface Company {
  companyCode: string;
  companyName: string;
  shortName: string;
  financialYear: string;
  country: string;
  state: string;
  city: string;
  currency: string;
  gstNumber: string;
  companyType: string;
  status: CompanyStatus;
  createdOn: string;
}

const DUMMY_COMPANIES: Company[] = [
  {
    companyCode: 'COMP001',
    companyName: 'Acme Corporation',
    shortName: 'Acme',
    financialYear: '2026-2027',
    country: 'United States',
    state: 'California',
    city: 'San Francisco',
    currency: 'USD',
    gstNumber: 'US123456789',
    companyType: 'Corporation',
    status: 'Active',
    createdOn: '2026-01-15'
  },
  {
    companyCode: 'COMP002',
    companyName: 'Global Tech Industries',
    shortName: 'GTI',
    financialYear: '2026-2027',
    country: 'India',
    state: 'Maharashtra',
    city: 'Mumbai',
    currency: 'INR',
    gstNumber: '27AADCB2230M1Z2',
    companyType: 'Private Limited',
    status: 'Active',
    createdOn: '2026-02-10'
  },
  {
    companyCode: 'COMP003',
    companyName: 'European Logistics LLC',
    shortName: 'EU Log',
    financialYear: '2025-2026',
    country: 'Germany',
    state: 'Bavaria',
    city: 'Munich',
    currency: 'EUR',
    gstNumber: 'DE987654321',
    companyType: 'LLC',
    status: 'Inactive',
    createdOn: '2025-11-20'
  },
  {
    companyCode: 'COMP004',
    companyName: 'Sunrise Trading Co.',
    shortName: 'Sunrise',
    financialYear: '2026-2027',
    country: 'Singapore',
    state: 'Singapore',
    city: 'Singapore',
    currency: 'SGD',
    gstNumber: 'SG554433221',
    companyType: 'Private Limited',
    status: 'Draft',
    createdOn: '2026-06-05'
  }
];

@Component({
  selector: 'app-company-management',
  standalone: true,
  imports: [CommonModule, MasterListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './company-management.component.html',
  styleUrl: './company-management.component.css'
})
export class CompanyManagementComponent implements OnInit {
  // Inject router for navigation
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // State
  companies = signal<Company[]>([]);
  loading = signal<boolean>(true);

  // Computed properties for summary cards
  totalCompanies = computed(() => this.companies().length);
  activeCompanies = computed(() => this.companies().filter(c => c.status === 'Active').length);
  inactiveCompanies = computed(() => this.companies().filter(c => c.status === 'Inactive').length);
  currentFinancialYear = computed(() => '2026-2027');

  summaryCards = computed<SummaryCard[]>(() => [
    {
      icon: '🏢',
      iconColorClass: 'icon-blue',
      value: this.totalCompanies() < 10 ? '0' + this.totalCompanies() : this.totalCompanies(),
      label: 'Total Companies'
    },
    {
      icon: '✅',
      iconColorClass: 'icon-green',
      value: this.activeCompanies() < 10 ? '0' + this.activeCompanies() : this.activeCompanies(),
      label: 'Active Companies'
    },
    {
      icon: '⏸️',
      iconColorClass: 'icon-gray',
      value: this.inactiveCompanies() < 10 ? '0' + this.inactiveCompanies() : this.inactiveCompanies(),
      label: 'Inactive'
    },
    {
      icon: '📅',
      iconColorClass: 'icon-orange',
      value: this.currentFinancialYear(),
      label: 'Current Financial Year'
    }
  ]);

  // Column Configuration for Master Table
  companyColumns: MasterColumnDef[] = [
    { key: 'companyCode', header: 'COMPANY CODE', type: 'text' },
    { key: 'companyName', header: 'COMPANY NAME', type: 'text' },
    { key: 'shortName', header: 'SHORT NAME', type: 'text' },
    { key: 'financialYear', header: 'FINANCIAL YEAR', type: 'text' },
    { key: 'country', header: 'COUNTRY', type: 'text' },
    { key: 'state', header: 'STATE', type: 'text' },
    { key: 'city', header: 'CITY', type: 'text' },
    { key: 'currency', header: 'CURRENCY', type: 'text' },
    { key: 'gstNumber', header: 'GST NUMBER', type: 'text' },
    { key: 'companyType', header: 'TYPE', type: 'text' },
    {
      key: 'status',
      header: 'STATUS',
      type: 'badge',
      badgeConfig: {
        'ACTIVE': 'badge-active',
        'INACTIVE': 'badge-inactive',
        'DRAFT': 'badge-draft',
        'SUSPENDED': 'badge-suspended'
      }
    },
    { key: 'createdOn', header: 'CREATED ON', type: 'date' },
    { key: 'actions', header: 'ACTIONS', type: 'action' }
  ];

  // Filtering and Search
  searchTerm = signal<string>('');
  statusFilter = signal<string>('');
  yearFilter = signal<string>('');

  // Computed values
  filteredCompanies = computed(() => {
    let filtered = this.companies();
    const term = this.searchTerm().toLowerCase();
    const status = this.statusFilter();
    const year = this.yearFilter();

    if (term) {
      filtered = filtered.filter(c =>
        c.companyName.toLowerCase().includes(term) ||
        c.companyCode.toLowerCase().includes(term) ||
        c.shortName.toLowerCase().includes(term)
      );
    }

    if (status) {
      filtered = filtered.filter(c => c.status === status);
    }

    if (year) {
      filtered = filtered.filter(c => c.financialYear === year);
    }

    return filtered;
  });

  ngOnInit() {
    // Simulate API call to fetch master data
    setTimeout(() => {
      this.companies.set(DUMMY_COMPANIES);
      this.loading.set(false);
    }, 800);
  }

  // Actions
  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  onStatusFilter(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.statusFilter.set(select.value);
  }

  onYearChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.yearFilter.set(select.value);
  }

  resetFilters() {
    this.searchTerm.set('');
    this.statusFilter.set('');
    this.yearFilter.set('');
  }

  newCompany() {
    // Navigate to the add page relative to the current route
    this.router.navigate(['add'], { relativeTo: this.route });
  }

  viewCompany(company: Company) {
    console.log('View company:', company.companyCode);
  }

  editCompany(company: Company) {
    console.log('Edit company:', company.companyCode);
  }

  deleteCompany(company: Company) {
    if (confirm(`Are you sure you want to delete ${company.companyName}?`)) {
      this.companies.update(comps => comps.filter(c => c.companyCode !== company.companyCode));
    }
  }
}
