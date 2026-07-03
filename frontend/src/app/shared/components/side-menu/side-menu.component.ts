import { Component, inject, signal, ChangeDetectionStrategy, OnInit, DestroyRef } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { KeyboardService } from '../../../core/services/keyboard.service';
import { CompanyService } from '../../../core/services/company.service';
import { navigationSections } from '../../../core/navigation/navigation.data';
import { NavSection, NavItem } from '../../../core/models/erp.models';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="top-nav">
      <!-- Brand / breadcrumb -->
      <div class="nav-brand" (click)="clearSection()">
        <span class="nav-brand-icon">🥜</span>
        <div class="nav-brand-text">
          <div class="nav-company">{{ company.activeCompany().name }}</div>
          <div class="nav-gateway"><span class="nav-hotkey">G</span>Gateway</div>
        </div>
      </div>

      <!-- Module tabs -->
      <div class="nav-tabs">
        @for (section of sections; track section.key) {
          <div class="nav-tab-wrapper"
            (mouseenter)="onSectionHover(section.key)"
            (mouseleave)="onSectionLeave()">
            <button class="nav-tab"
              [class.active]="activeSection()?.key === section.key"
              [class.open]="hoveredKey() === section.key"
              (click)="selectSection(section)">
              <span class="nav-tab-key">{{ section.key }}</span>
              <span class="nav-tab-label">{{ section.label }}</span>
              <span class="nav-tab-caret">▾</span>
            </button>

            <!-- Dropdown -->
            @if (hoveredKey() === section.key) {
              <div class="nav-dropdown">
                @for (item of section.items; track item.key; let idx = $index) {
                  <button class="nav-dropdown-item"
                    [class.active]="isActiveItem(item)"
                    [class.keyboard-focus]="focusedItemIndex() === idx"
                    (click)="navigate(item)">
                    <span class="nav-dd-label">{{ item.label }}</span>
                    <span class="nav-dd-type {{ item.layoutType }}">{{ item.layoutType }}</span>
                  </button>
                }
              </div>
            }
          </div>
        }
      </div>

      <!-- Active section indicator -->
      @if (activeSection()) {
        <button class="nav-back" (click)="clearSection()">
          ‹ Back (Esc)
        </button>
      }
    </nav>
  `,
  styles: [`
    .top-nav {
      width: 100%;
      height: 100%;
      background: var(--clr-bg-header);
      border-bottom: 1px solid var(--clr-border);
      display: flex;
      align-items: center;
      gap: 0;
      overflow: visible;
      position: relative;
      z-index: 200;
    }

    /* Brand */
    .nav-brand {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: 0 var(--space-4);
      cursor: pointer;
      border-right: 1px solid var(--clr-border);
      height: 100%;
      min-width: 180px;
      flex-shrink: 0;
      transition: background var(--transition-fast);
    }
    .nav-brand:hover { background: var(--clr-bg-selected); }
    .nav-brand-icon { font-size: 18px; }
    .nav-company {
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-semi);
      color: var(--clr-text-accent);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 140px;
    }
    .nav-gateway {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 9px;
      color: var(--clr-text-on-header);
      opacity: 0.85;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      margin-top: 2px;
    }
    .nav-hotkey {
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: var(--font-weight-bold);
      color: var(--clr-text-accent);
      background: var(--clr-rhs-key-bg);
      border: 1px solid var(--clr-border);
      border-radius: var(--radius-sm);
      padding: 0 3px;
      text-align: center;
      line-height: 1.2;
    }

    /* Tabs */
    .nav-tabs {
      display: flex;
      align-items: center;
      height: 100%;
      flex: 1;
      overflow: visible;
    }

    .nav-tab-wrapper {
      position: relative;
      height: 100%;
      display: flex;
      align-items: center;
    }

    .nav-tab {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: 0 var(--space-4);
      height: 100%;
      background: transparent;
      border: none;
      border-bottom: 2px solid transparent;
      cursor: pointer;
      white-space: nowrap;
      transition: background var(--transition-fast), border-color var(--transition-fast);
      color: rgba(255,255,255,0.85);
    }
    .nav-tab:hover, .nav-tab.open {
      background: rgba(255,255,255,0.1);
      color: #ffffff;
    }
    .nav-tab.active {
      border-bottom-color: var(--clr-text-accent);
      background: rgba(255,255,255,0.12);
      color: #ffffff;
    }
    .nav-tab-key {
      font-family: var(--font-mono);
      font-size: var(--font-size-xs);
      font-weight: var(--font-weight-bold);
      color: var(--clr-text-accent);
      background: var(--clr-rhs-key-bg);
      border: 1px solid var(--clr-border);
      border-radius: var(--radius-sm);
      padding: 0 4px;
      min-width: 18px;
      text-align: center;
      flex-shrink: 0;
    }
    .nav-tab-label {
      font-size: var(--font-size-sm);
      color: inherit;
    }
    .nav-tab-caret {
      font-size: 9px;
      color: rgba(255,255,255,0.5);
      margin-left: 2px;
    }

    /* Dropdown */
    .nav-dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      min-width: 220px;
      background: var(--clr-bg-surface);
      border: 1px solid var(--clr-border);
      border-top: none;
      border-radius: 0 0 var(--radius-md) var(--radius-md);
      box-shadow: 0 8px 24px rgba(0,0,0,0.35);
      z-index: 300;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      padding: var(--space-1) 0;
    }
    .nav-dropdown-item {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-2) var(--space-4);
      height: 30px;
      background: transparent;
      border: none;
      cursor: pointer;
      text-align: left;
      width: 100%;
      transition: background var(--transition-fast);
    }
    .nav-dropdown-item:hover, .nav-dropdown-item.active, .nav-dropdown-item.keyboard-focus {
      background: var(--clr-bg-selected);
    }
    .nav-dd-label {
      font-size: var(--font-size-sm);
      color: var(--clr-text-primary);
      flex: 1;
    }
    .nav-dd-type {
      font-size: 9px;
      padding: 1px 4px;
      border-radius: 3px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      flex-shrink: 0;
    }
    .nav-dd-type.voucher   { background: var(--clr-badge-voucher-bg); color: var(--clr-badge-voucher-text); }
    .nav-dd-type.report    { background: var(--clr-badge-report-bg); color: var(--clr-badge-report-text); }
    .nav-dd-type.master    { background: var(--clr-badge-master-bg); color: var(--clr-badge-master-text); }
    .nav-dd-type.dashboard { background: var(--clr-badge-dashboard-bg); color: var(--clr-badge-dashboard-text); }

    /* Back button */
    .nav-back {
      margin-left: auto;
      margin-right: var(--space-4);
      cursor: pointer;
      color: var(--clr-text-muted);
      font-size: var(--font-size-xs);
      padding: var(--space-1) var(--space-3);
      white-space: nowrap;
      transition: color var(--transition-fast);
      flex-shrink: 0;
    }
    .nav-back:hover { color: var(--clr-text-accent); }
  `]
})
export class SideMenuComponent implements OnInit {
  protected company = inject(CompanyService);
  private kb = inject(KeyboardService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  readonly sections = navigationSections;
  readonly activeSection = signal<NavSection | null>(null);
  readonly hoveredKey = signal<string>('');
  readonly focusedItemIndex = signal<number>(-1);
  readonly currentUrl = signal<string>('');

  constructor() {
    // Handle keyboard events
    this.kb.hotkey$.pipe(takeUntilDestroyed()).subscribe(e => {
      // Allow top menu shortcuts across most layouts, except when in modals or main gateway
      if (e.context === 'modal' || e.context === 'popup' || e.context === 'lookup' || e.context === 'page-navigation') return;

      const hovered = this.hoveredKey();
      if (hovered) {
        const sec = this.sections.find(s => s.key === hovered);
        if (sec) {
          if (e.combo === 'ArrowDown') {
            this.focusedItemIndex.update(i => Math.min(i + 1, sec.items.length - 1));
            return;
          }
          if (e.combo === 'ArrowUp') {
            this.focusedItemIndex.update(i => Math.max(i - 1, 0));
            return;
          }
          if (e.combo === 'Enter') {
            const idx = this.focusedItemIndex();
            if (idx >= 0 && idx < sec.items.length) {
              this.navigate(sec.items[idx]);
            } else {
              this.selectSection(sec);
            }
            this.closeDropdown();
            return;
          }
        }
      }

      if (e.combo === 'Escape') {
        if (this.hoveredKey()) {
          this.closeDropdown();
          return;
        }
        if (this.activeSection()) {
          // If we're showing a section's sub-items, go back to Gateway view
          this.clearSection();
        }
        return;
      }

      // If user is typing in an input, don't intercept bare letters for menu
      const target = e.originalEvent?.target as HTMLElement;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);

      // If typing in an input, ignore all single-letter keyboard shortcuts here
      if (isInput) return;

      if (e.combo.length !== 1 || !/[a-zA-Z]/.test(e.combo)) {
        // We only care about single letter combos for section navigation below
        return;
      }

      // 'G' hotkey for Gateway
      if (e.combo.toLowerCase() === 'g') {
        this.clearSection();
        return;
      }

      const sec = this.sections.find(
        s => s.key.toLowerCase() === e.combo.toLowerCase()
      );
      if (sec) {
        // Open dropdown and focus the first item
        this.hoveredKey.set(sec.key);
        this.focusedItemIndex.set(0);
      }
    });
  }

  ngOnInit(): void {
    // Sync the menu to the current route immediately
    this.syncSectionToRoute(this.router.url);

    // Listen to future route changes
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((e) => {
      const navEnd = e as NavigationEnd;
      this.syncSectionToRoute(navEnd.urlAfterRedirects);
    });

    if (this.kb.activeContext() === 'global') {
      this.kb.setContext('side-menu');
    }
  }

  private syncSectionToRoute(url: string): void {
    this.currentUrl.set(url);
    const matched = this.sections.find(s => url.startsWith(s.routePrefix));
    if (matched) {
      this.activeSection.set(matched);
    } else {
      this.activeSection.set(null);
    }
  }

  isActiveItem(item: NavItem): boolean {
    return this.currentUrl().startsWith(item.route);
  }

  onSectionHover(key: string): void {
    this.hoveredKey.set(key);
    this.focusedItemIndex.set(-1);
  }

  onSectionLeave(): void {
    this.closeDropdown();
  }

  closeDropdown(): void {
    this.hoveredKey.set('');
    this.focusedItemIndex.set(-1);
  }

  selectSection(section: NavSection): void {
    this.activeSection.set(section);
    this.closeDropdown();
    this.router.navigateByUrl(section.defaultRoute);
  }

  clearSection(): void {
    this.activeSection.set(null);
    this.hoveredKey.set('');
    this.router.navigateByUrl('/tally-menu');
  }

  navigate(item: NavItem): void {
    this.router.navigateByUrl(item.route);
  }
}
