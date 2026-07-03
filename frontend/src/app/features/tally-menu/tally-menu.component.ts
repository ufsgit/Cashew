import { Component, ChangeDetectionStrategy, inject, signal, HostListener, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { navigationSections } from '../../core/navigation/navigation.data';
import { NavSection, NavItem } from '../../core/models/erp.models';
import { KeyboardService } from '../../core/services/keyboard.service';

interface MenuGroup {
  isGroup: boolean;
  title: string;
  items: NavItem[];
}

@Component({
  selector: 'app-tally-menu',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="tally-menu-container">
      <div class="tally-menu-header">
        Gateway
        <ng-container *ngIf="activeSubTitle()">
          <span class="header-separator">►</span> {{ activeSubTitle() | uppercase }}
        </ng-container>
      </div>
      <div class="tally-menu-body" [class.no-padding]="isGroupedView()">
        
        <!-- LEVEL 1: Authentic Tally Prime Root Menu -->
        <ng-container *ngIf="!activeSubTitle()">
          <div class="menu-section">
            <div class="section-title">MASTERS</div>
            <button class="menu-item" (click)="openSub('Create Master', masterGroups, true)">
              <span [innerHTML]="getHighlightedLabel('C', 'Create Master')"></span>
            </button>
            <button class="menu-item" (click)="openSub('Alter Master', masterGroups, true)">
              <span [innerHTML]="getHighlightedLabel('A', 'Alter Master')"></span>
            </button>
            <button class="menu-item" (click)="nav('/masters/chart-of-accounts')">
              <span [innerHTML]="getHighlightedLabel('H', 'Chart of Accounts')"></span>
            </button>
          </div>
          
          <div class="menu-section">
            <div class="section-title">TRANSACTIONS</div>
            <button class="menu-item" (click)="openSub('Vouchers', voucherSections)">
              <span [innerHTML]="getHighlightedLabel('V', 'Vouchers')"></span>
            </button>
          </div>

          <div class="menu-section">
            <div class="section-title">REPORTS</div>
            <button class="menu-item" (click)="openSub('Dashboard', dashboardItems)">
              <span [innerHTML]="getHighlightedLabel('O', 'Dashboard')"></span>
            </button>
            <button class="menu-item" (click)="openSub('Display More Reports', reportItems)">
              <span [innerHTML]="getHighlightedLabel('D', 'Display More Reports')"></span>
            </button>
            <div class="menu-divider"></div>
            <button class="menu-item" (click)="quit()">
              <span class="hotkey">Q</span>uit
            </button>
          </div>
        </ng-container>

        <!-- LEVEL 2: Sub Items List -->
        <ng-container *ngIf="activeSubTitle()">
          <div class="menu-section" [class.list-of-masters]="isGroupedView()">
            <div class="section-title" [class.list-of-masters-header]="isGroupedView()">
              {{ isGroupedView() ? 'List of Masters' : (activeSubTitle() | uppercase) }}
            </div>
            
            <ng-container *ngIf="isGroupedView()">
              <div class="master-actions">
                <button class="action-btn" (click)="triggerChangeCompany()">Change Company</button>
              </div>
              <div class="menu-divider" style="margin: 2px 8px; background-color: #aebfd4;"></div>
              
              <div class="scroll-area">
                <ng-container *ngFor="let group of activeItems()">
                  <div class="group-header">{{ group.title }}</div>
                  <button *ngFor="let item of group.items" class="menu-item grouped-item" (click)="handleSubItemClick(item)">
                    <span [innerHTML]="getHighlightedLabel(item.key, item.label)"></span>
                  </button>
                </ng-container>
              </div>
            </ng-container>

            <ng-container *ngIf="!isGroupedView()">
              <button *ngFor="let item of activeItems()" class="menu-item" (click)="handleSubItemClick(item)">
                <span [innerHTML]="getHighlightedLabel(item.key, item.label)"></span>
              </button>
            </ng-container>

          </div>
        </ng-container>

      </div>
      
      <!-- Footer / Hint -->
      <div class="tally-menu-footer">
        <span *ngIf="activeSubTitle()">Press <strong>Esc</strong> to go back</span>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      justify-content: center;
      padding: var(--space-12) var(--space-4);
      height: 100%;
      width: 100%;
    }

    .tally-menu-container {
      width: fit-content;
      min-width: 380px;
      height: fit-content;
      background-color: var(--clr-tally-menu-bg);
      border: 1px solid var(--clr-tally-menu-border);
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-lg);
      border-radius: var(--radius-md);
      overflow: hidden;
    }

    .tally-menu-header {
      background-color: var(--clr-bg-header);
      color: var(--clr-text-on-header);
      text-align: center;
      padding: var(--space-2);
      font-size: var(--font-size-base);
      font-weight: 500;
      border-bottom: 2px solid var(--clr-primary-dark);
      flex-shrink: 0;
    }

    .header-separator {
      font-size: 10px;
      margin: 0 var(--space-2);
      color: var(--clr-primary-light);
    }

    .tally-menu-body {
      padding: var(--space-6) var(--space-8);
      display: flex;
      flex-direction: column;
      flex-wrap: wrap;
      align-content: center;
      gap: var(--space-6) var(--space-12);
    }

    .tally-menu-body.no-padding {
      padding: 0;
      gap: 0;
    }

    .menu-section {
      display: flex;
      flex-direction: column;
      width: 300px;
      margin-bottom: var(--space-2);
    }

    .section-title {
      color: var(--clr-text-secondary);
      font-size: 11px;
      font-weight: bold;
      text-transform: uppercase;
      text-align: center;
      margin-bottom: var(--space-2);
      letter-spacing: 0.5px;
    }

    .menu-item {
      background: transparent;
      border: none;
      text-align: center;
      padding: var(--space-1) var(--space-4);
      cursor: pointer;
      font-size: var(--font-size-base);
      color: var(--clr-text-primary);
      transition: background 0.2s;
      width: 100%;
    }

    .menu-item:hover, .menu-item:focus {
      background-color: var(--clr-tally-menu-hover);
      outline: none;
    }

    .menu-divider {
      height: 1px;
      background-color: var(--clr-border);
      margin: var(--space-2) 0;
    }

    .tally-menu-footer {
      padding: var(--space-2);
      text-align: center;
      font-size: var(--font-size-xs);
      color: var(--clr-text-muted);
      border-top: 1px solid var(--clr-border);
    }

    ::ng-deep .hotkey {
      font-weight: bold;
      color: var(--clr-hotkey); /* Red hotkeys like classic Tally! */
    }
    
    .menu-item:hover ::ng-deep .hotkey, .menu-item:focus ::ng-deep .hotkey {
      color: var(--clr-hotkey-hover);
    }

    /* List of Masters Specific Styles */
    .list-of-masters {
      width: 100%;
      min-width: 300px;
      background: var(--clr-bg-app);
      border: none;
      box-shadow: none;
      border-radius: 0;
      padding-bottom: 8px;
      margin: 0;
    }
    
    .list-of-masters-header {
      background-color: var(--clr-primary-dark);
      color: var(--clr-text-white) !important;
      text-transform: none;
      font-size: 13px;
      padding: 4px 8px;
      text-align: left;
      margin-bottom: 0;
      letter-spacing: normal;
    }

    .master-actions {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      padding: 4px 8px;
      gap: 2px;
    }

    .action-btn {
      background: transparent;
      border: none;
      color: #1a1a1a;
      font-size: 11px;
      cursor: pointer;
      padding: 1px 4px;
    }
    .action-btn:hover {
      text-decoration: underline;
      color: #2b579a;
    }

    .scroll-area {
      overflow-y: auto;
      max-height: 400px;
    }

    .group-header {
      font-weight: bold;
      font-size: 12px;
      padding: 4px 8px 2px 8px;
      color: #000;
      text-align: left;
    }

    .grouped-item {
      text-align: left;
      padding: 2px 8px 2px 24px; /* Indented */
      font-size: 12px;
      width: 100%;
      color: #1a1a1a;
    }
    
    .grouped-item:hover, .grouped-item:focus {
      background-color: var(--clr-tally-menu-hover);
      color: var(--clr-text-primary);
    }
    .grouped-item:hover ::ng-deep .hotkey, .grouped-item:focus ::ng-deep .hotkey {
      color: var(--clr-hotkey-hover);
    }
  `]
})
export class TallyMenuComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private kb = inject(KeyboardService);
  sections = navigationSections;
  
  // State for drill-down menu
  activeSubTitle = signal<string>('');
  activeItems = signal<any[]>([]);
  isGroupedView = signal<boolean>(false);

  // Pre-computed lists
  masterGroups: MenuGroup[] = [];
  dashboardItems: NavItem[] = [];
  reportItems: NavItem[] = [];
  voucherSections: { key: string, label: string, isSection: boolean, items: NavItem[] }[] = [];

  ngOnInit() {
    this.kb.pushContext('page-navigation');
    
    // Process Dashboard and Reports
    const dashboardSec = this.sections.find(s => s.key === 'D');
    this.dashboardItems = dashboardSec ? dashboardSec.items : [];

    const reportsSec = this.sections.find(s => s.key === 'T');
    this.reportItems = reportsSec ? reportsSec.items : [];

    // Process Vouchers
    const voucherParentKeys = ['P', 'R', 'J', 'V', 'S', 'H', 'F']; 
    this.voucherSections = this.sections
      .filter(s => voucherParentKeys.includes(s.key))
      .map(s => ({
        key: s.key,
        label: s.label,
        isSection: true,
        items: s.items.filter(i => i.layoutType === 'voucher')
      }))
      .filter(s => s.items.length > 0);

    // Build Master Groups
    const accountGroups: NavItem[] = [];
    const inventoryGroups: NavItem[] = [];
    const adminGroups: NavItem[] = [];

    const mastersSec = this.sections.find(s => s.key === 'M');
    const hrSec = this.sections.find(s => s.key === 'H');
    
    if (mastersSec) {
      mastersSec.items.forEach(item => {
        if (item.label.includes('Account')) accountGroups.push(item);
        else if (item.label.includes('Company') || item.label.includes('User')) adminGroups.push(item);
        else inventoryGroups.push(item); 
      });
    }
    if (hrSec) {
      const emp = hrSec.items.find(i => i.key === 'E');
      if (emp) adminGroups.push(emp);
    }
    
    this.masterGroups = [];
    if (accountGroups.length) this.masterGroups.push({ isGroup: true, title: 'Accounting Masters', items: accountGroups });
    if (inventoryGroups.length) this.masterGroups.push({ isGroup: true, title: 'Inventory Masters', items: inventoryGroups });
    if (adminGroups.length) this.masterGroups.push({ isGroup: true, title: 'Administration / Company Details', items: adminGroups });
  }

  ngOnDestroy() {
    this.kb.popContext();
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (this.kb.activeContext() !== 'page-navigation') return;

    // If user is typing in an input, ignore keyboard shortcuts
    const target = event.target as HTMLElement;
    const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
    if (isInput) return;

    const key = event.key.toLowerCase();
    
    // Escape to go back
    if (event.key === 'Escape' && this.activeSubTitle()) {
      this.activeSubTitle.set('');
      this.activeItems.set([]);
      this.isGroupedView.set(false);
      event.preventDefault();
      return;
    }

    // Quit (only from root)
    if (key === 'q' && !this.activeSubTitle()) {
      this.quit();
      event.preventDefault();
      return;
    }

    // Hotkey selection
    if (/[a-z]/.test(key) && key.length === 1) {
      if (!this.activeSubTitle()) {
        // Root menu hotkeys
        switch (key) {
          case 'c': this.openSub('Create Master', this.masterGroups, true); event.preventDefault(); break;
          case 'a': this.openSub('Alter Master', this.masterGroups, true); event.preventDefault(); break;
          case 'h': this.nav('/masters/chart-of-accounts'); event.preventDefault(); break;
          case 'v': this.openSub('Vouchers', this.voucherSections); event.preventDefault(); break;
          case 'o': this.openSub('Dashboard', this.dashboardItems); event.preventDefault(); break;
          case 'd': this.openSub('Display More Reports', this.reportItems); event.preventDefault(); break;
        }
      } else {
        // Sub-menu search
        let match;
        if (this.isGroupedView()) {
           for (const group of this.activeItems()) {
             match = group.items.find((i: any) => i.key.toLowerCase() === key);
             if (match) break;
           }
        } else {
           match = this.activeItems().find(i => i.key.toLowerCase() === key);
        }

        if (match) {
          this.handleSubItemClick(match);
          event.preventDefault();
        }
      }
    }
  }

  openSub(title: string, itemsOrGroups: any[], isGrouped = false): void {
    if (itemsOrGroups && itemsOrGroups.length > 0) {
      this.activeSubTitle.set(title);
      this.activeItems.set(itemsOrGroups);
      this.isGroupedView.set(isGrouped);
    }
  }

  handleSubItemClick(item: any): void {
    if (item.isSection) {
      // Drill down into voucher section
      this.openSub(item.label + ' Vouchers', item.items);
    } else {
      let route = item.route;
      if (this.activeSubTitle() === 'Create Master' || this.activeSubTitle().includes('Vouchers')) {
        route = route + '/add';
      }
      this.nav(route);
    }
  }

  triggerChangeCompany(): void {
    // Send F3 key event globally to trigger the change company popup
    this.kb.hotkey$.next({
      combo: 'F3',
      context: 'global',
      originalEvent: new KeyboardEvent('keydown', { key: 'F3' })
    });
  }

  nav(route: string): void {
    this.router.navigateByUrl(route);
  }

  quit(): void {
    this.router.navigateByUrl('/');
  }

  getHighlightedLabel(key: string, label: string): string {
    const index = label.toLowerCase().indexOf(key.toLowerCase());
    if (index !== -1) {
      const before = label.substring(0, index);
      const match = label.substring(index, index + key.length);
      const after = label.substring(index + key.length);
      return `${before}<span class="hotkey">${match}</span>${after}`;
    }
    return `<span class="hotkey">${key}</span> - ${label}`;
  }
}
