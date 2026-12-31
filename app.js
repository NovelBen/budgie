/**
 * ==============================================================================
 * BUDGIE - APPLICATION CORE LOGIC
 * High-performance, offline-first personal budgeting application
 * Features: Speed Add, Income Input, Per-Category Budget Limits (Groceries, Gas, Misc),
 * Google Sheets Auto-Sync, PWA Offline Support, Zero Emojis (Pure SVG Icons)
 * ==============================================================================
 */

(() => {
  'use strict';

  // ============================================================================
  // SVG ICON REGISTRY
  // ============================================================================
  const ICONS = {
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>',
    pot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10M8 4v3M16 4v3"/><path d="M8 7h8a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z"/><path d="M4.500 13.500h15"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20v-7M12 20V4M19 20v-11"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>',
    skip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l9 7-9 7zM19 5v14"/></svg>',
    backspace: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 5H9l-7 7 7 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z"/><path d="M17 9.500l-5 5M12 9.500l5 5"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    dining: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>',
    groceries: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>',
    transit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>',
    shopping: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>',
    bills: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
    entertainment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>',
    health: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>',
    activity: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
    dollar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>'
  };

  function getIconSvg(name) {
    return ICONS[name] || ICONS.tag;
  }

  // ============================================================================
  // CONSTANTS & CATEGORY DEFINITIONS
  // User requested primary categories: Groceries, Gas, Misc
  // ============================================================================
  const STORAGE_KEYS = {
    TRANSACTIONS: 'budgie_transactions_v3',
    CATEGORIES: 'budgie_categories_v3',
    SETTINGS: 'budgie_settings_v3',
    SYNC_QUEUE: 'budgie_sync_queue_v3',
    RECURRING: 'budgie_recurring_v3',
    SAVINGS_GOALS: 'budgie_savings_goals_v3',
    DISMISSED_OVERSPENDS: 'budgie_dismissed_overspends_v3',
    MONTH_CLOSE: 'budgie_month_close_v1'
  };

  const DEFAULT_CATEGORIES = [
    { id: 'groceries', name: 'Groceries', icon: 'groceries', color: '#84CC16', budgetLimit: 400 },
    { id: 'gas', name: 'Gas', icon: 'transit', color: '#3B82F6', budgetLimit: 150 },
    { id: 'misc', name: 'Misc', icon: 'tag', color: '#8B5CF6', budgetLimit: 200 },
    { id: 'food', name: 'Food & Dining', icon: 'dining', color: '#10B981', budgetLimit: 300 },
    { id: 'bills', name: 'Bills & Utilities', icon: 'bills', color: '#F43F5E', budgetLimit: 500 },
    { id: 'entertainment', name: 'Entertainment', icon: 'entertainment', color: '#EC4899', budgetLimit: 150 },
    { id: 'health', name: 'Health & Wellness', icon: 'health', color: '#06B6D4', budgetLimit: 100 }
  ];

  const DEFAULT_INCOME_CATEGORIES = [
    { id: 'paycheck', name: 'Paycheck', icon: 'dollar', color: '#10B981' },
    { id: 'sidegig', name: 'Side Gig', icon: 'activity', color: '#06B6D4' },
    { id: 'investment', name: 'Investment', icon: 'star', color: '#F59E0B' },
    { id: 'gift', name: 'Gift / Refund', icon: 'gift', color: '#EC4899' },
    { id: 'income_misc', name: 'Misc Income', icon: 'tag', color: '#8B5CF6' }
  ];

  const DEFAULT_RESERVED_CATEGORY_IDS = ['gas', 'bills'];

  const DEFAULT_SETTINGS = {
    expectedIncome: 3500,
    monthlyBudget: 2000,
    currency: '$',
    sheetsUrl: '',
    haptics: true,
    autoRollOverspend: true,
    reservedCategoryIds: [...DEFAULT_RESERVED_CATEGORY_IDS]
  };

  // ============================================================================
  // LOCAL CALENDAR-DATE HELPERS (avoid UTC parsing of YYYY-MM-DD)
  // ============================================================================
  function localDateStr(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseLocalDate(dateStr) {
    if (!dateStr) return new Date();
    const datePart = String(dateStr).slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
      const [y, m, d] = datePart.split('-').map(Number);
      return new Date(y, m - 1, d);
    }
    const parsed = new Date(dateStr);
    return isNaN(parsed.getTime()) ? new Date() : parsed;
  }

  function currentMonthKey(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function lastDateOfMonthStr(year, monthIndex) {
    return localDateStr(new Date(year, monthIndex + 1, 0));
  }

  function firstDateOfMonthStr(year, monthIndex) {
    return localDateStr(new Date(year, monthIndex, 1));
  }

  function shiftMonthKey(monthKey, delta) {
    const [y, m] = String(monthKey).split('-').map(Number);
    return currentMonthKey(new Date(y, (m - 1) + delta, 1));
  }

  function monthKeyToDate(monthKey) {
    const [y, m] = String(monthKey).split('-').map(Number);
    return new Date(y, m - 1, 1);
  }

  function formatMonthLabel(monthKey) {
    const d = monthKeyToDate(monthKey);
    return d.toLocaleString('default', { month: 'long', year: 'numeric' });
  }

  function getSelectedAnalyticsMonthKey() {
    return state.analyticsMonthKey || currentMonthKey();
  }

  // ============================================================================
  // LOOKING AHEAD
  // ============================================================================
  const FORECAST_MONTHS = 12;

  // Average everyday spending over the last three finished months, not counting pot money
  function getUsualSpending() {
    const amounts = [];
    for (let i = 1; i <= 3; i++) {
      const m = getMonthBudgetModel(monthKeyToDate(shiftMonthKey(currentMonthKey(), -i)));
      if (m.spent > 0) amounts.push(m.funSpent - m.funFromPots);
    }
    return amounts.length > 0 ? roundCents(amounts.reduce((s, a) => s + a, 0) / amounts.length) : null;
  }

  // Runs each coming month in order, so pots fill up and shortfalls carry over
  function getForecast() {
    const now = currentMonthKey();
    const rollsOver = state.settings.autoRollOverspend !== false;
    const balances = new Map(state.savingsGoals.map(p => [p, p.savedAmount || 0]));
    const usualSpending = getUsualSpending();
    let carryover = rollsOver && !state.dismissedOverspends.includes(now) ? getMonthOverspend(now) : 0;

    return Array.from({ length: FORECAST_MONTHS }, (_, i) => {
      const monthKey = shiftMonthKey(now, i + 1);
      const date = monthKeyToDate(monthKey);
      const pots = state.savingsGoals.map(pot => {
        const amount = getPotPlanAmount(pot, monthKey, balances.get(pot));
        balances.set(pot, roundCents(balances.get(pot) + amount));
        return { name: pot.name, amount };
      }).filter(p => p.amount > 0);
      const model = getMonthBudgetModel(date, {
        useExpectedFloor: true,
        carryover,
        savingsReserved: roundCents(getSavingsReservedForMonth(monthKey) + pots.reduce((s, p) => s + p.amount, 0))
      });
      carryover = rollsOver && model.availableRaw < -0.004 ? roundCents(-model.availableRaw) : 0;
      return {
        ...model,
        isFuture: true,
        pots,
        usualSpending,
        scheduled: getUncommittedRecurringForMonth(date.getFullYear(), date.getMonth()).items.filter(item => !item.posted)
      };
    });
  }

  function describeForecastIncome(metrics) {
    const known = metrics.scheduledIncome + metrics.receivedIncome;
    if (metrics.projectedIncome <= 0) return 'Add your paycheck in Recurring to see what you can spend.';
    if (known <= 0) return `Uses your expected income from Settings. Add your paycheck in Recurring for a closer estimate.`;
    if (metrics.projectedIncome - known > 0.004) {
      return `Your scheduled paychecks add up to ${formatMoney(known)}, so this uses the higher expected income from Settings.`;
    }
    return 'Based on your scheduled paychecks, bills, pots and budgets as they are today.';
  }

  function renderComingMonths(forecast) {
    dom.comingMonthsList.innerHTML = forecast.slice(0, 6).map(m => {
      const over = m.availableRaw < -0.004;
      return `
        <button type="button" class="row" data-forecast-month="${m.monthKey}">
          <span class="row-text">
            <strong>${formatMonthLabel(m.monthKey)}</strong>
            <small>${formatMoney(m.projectedIncome)} in, ${formatMoney(m.projectedIncome - m.availableRaw)} planned</small>
          </span>
          <span class="row-end"><strong class="${over ? 'neg' : ''}">${formatMoney(m.availableRaw)}</strong><small>${over ? 'short' : 'to spend'}</small></span>
        </button>`;
    }).join('');
  }

  function renderForecastDetails(metrics) {
    dom.forecastNote.textContent = describeForecastIncome(metrics);
    const line = (title, detail, amount, isIncome) => `
      <div class="row plain">
        <span class="row-text"><strong>${escapeHtml(title)}</strong></span>
        <small>${detail}</small>
        <span class="row-end"><strong class="${isIncome ? 'pos' : ''}">${isIncome ? '+' : ''}${formatMoney(amount)}</strong></span>
      </div>`;
    const rows = [
      ...metrics.scheduled.map(i => line(i.title, formatDateFriendly(i.date), i.amount, i.type === 'income')),
      ...metrics.pots.map(p => line(p.name, 'Pot', p.amount, false))
    ];
    dom.forecastItems.innerHTML = rows.join('') || '<p class="empty">Nothing scheduled this month.</p>';
  }

  function getAnalyticsMonthBounds() {
    const now = new Date();
    const newest = new Date(now.getFullYear(), now.getMonth() + FORECAST_MONTHS, 1);
    let oldest = new Date(now.getFullYear(), now.getMonth() - 24, 1);
    (state.transactions || []).forEach(tx => {
      const d = parseLocalDate(tx.date || tx.createdAt);
      if (isNaN(d.getTime())) return;
      const start = new Date(d.getFullYear(), d.getMonth(), 1);
      if (start < oldest) oldest = start;
    });
    return { oldest, newest };
  }

  function isAnalyticsLiveMonth() {
    return state.analyticsTimeframe === 'month' && getSelectedAnalyticsMonthKey() === currentMonthKey();
  }

  function getReservedCategoryIds() {
    const stored = state.settings && state.settings.reservedCategoryIds;
    if (Array.isArray(stored) && (stored.length > 0 || state.settings.reservedExact)) {
      return stored.slice();
    }
    return DEFAULT_RESERVED_CATEGORY_IDS.slice();
  }

  function isCategoryReserved(cat) {
    if (!cat) return false;
    const ids = getReservedCategoryIds();
    if (ids.includes(cat.id)) return true;
    // Once edited in the app, only the chosen categories count
    if (state.settings.reservedExact) return false;
    const name = (cat.name || '').toLowerCase();
    if (ids.includes('gas') && (cat.id === 'gas' || name === 'gas' || name.includes('gas'))) {
      return true;
    }
    if (ids.includes('bills') && (cat.id === 'bills' || name.includes('bill'))) {
      return true;
    }
    return false;
  }

  function isTxReservedExpense(tx) {
    if (!tx || tx.type === 'income') return false;
    const cat = (state.categories || []).find(c => c.id === tx.categoryId || c.name === tx.category);
    if (cat) return isCategoryReserved(cat);
    const ids = getReservedCategoryIds();
    if (ids.includes(tx.categoryId)) return true;
    if (state.settings.reservedExact) return false;
    const name = (tx.category || '').toLowerCase();
    if (ids.includes('gas') && name.includes('gas')) return true;
    if (ids.includes('bills') && name.includes('bill')) return true;
    return false;
  }

  function findCategoryForRule(rule) {
    if (!rule) return null;
    return (state.categories || []).find(c => c.id === rule.categoryId || c.name === rule.category) || null;
  }

  const DEMO_TRANSACTIONS = [
    {
      id: 'tx_demo_inc_1',
      type: 'income',
      amount: 1750.00,
      category: 'Paycheck',
      categoryId: 'paycheck',
      note: 'Bi-weekly Direct Deposit',
      method: 'Bank',
      date: localDateStr(),
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      synced: true
    },
    {
      id: 'tx_demo_1',
      type: 'expense',
      amount: 68.40,
      category: 'Groceries',
      categoryId: 'groceries',
      note: 'Trader Joe’s groceries',
      method: 'Card',
      date: localDateStr(),
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      synced: true
    },
    {
      id: 'tx_demo_2',
      type: 'expense',
      amount: 42.00,
      category: 'Gas',
      categoryId: 'gas',
      note: 'Shell fuel fill-up',
      method: 'Card',
      date: localDateStr(),
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
      synced: true
    },
    {
      id: 'tx_demo_3',
      type: 'expense',
      amount: 19.99,
      category: 'Misc',
      categoryId: 'misc',
      note: 'Home essentials',
      method: 'Card',
      date: localDateStr(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 1)),
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      synced: true
    },
    {
      id: 'tx_demo_4',
      type: 'expense',
      amount: 15.50,
      category: 'Food & Dining',
      categoryId: 'food',
      note: 'Chipotle Lunch',
      method: 'Card',
      date: localDateStr(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() - 2)),
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      synced: true
    }
  ];

  // ============================================================================
  // APP STATE
  // ============================================================================
  const state = {
    transactions: [],
    recurringRules: [],
    categories: [],
    incomeCategories: [...DEFAULT_INCOME_CATEGORIES],
    settings: { ...DEFAULT_SETTINGS },
    syncQueue: [],
    
    // Speed Add State
    entryMode: 'expense', // 'expense' or 'income'
    currentAmountStr: '',
    selectedCategoryId: 'groceries',
    selectedMethod: 'Card',
    
    // Filter & Search State
    activeView: 'view-add',
    historyCategoryFilter: 'all',
    historySearchQuery: '',
    historyTimeframe: 'month', // 'month' | 'all'
    historyMonthKey: '', // '' = current month
    analyticsTimeframe: 'month', // 'month' | 'all'
    analyticsMonthKey: '',
    
    // Custom Category Form State
    newCategoryIcon: 'tag',
    newCategoryColor: '#10B981',
    newCategoryBudget: 200,

    // Savings Goals & Overspend Rollover State
    savingsGoals: [],
    dismissedOverspends: [],
    monthClose: { carryovers: {}, carryAccepted: [], leftoverDone: [] },
    contributingGoalId: null,
    newGoalColor: '#10B981',
    newGoalIcon: 'dollar',

    deferredInstallPrompt: null
  };

  // ============================================================================
  // DOM ELEMENT REFERENCES
  // ============================================================================
  const dom = {};

  function cacheDomElements() {
    // Every element with an id is available as dom.<id>
    document.querySelectorAll('[id]').forEach(el => { dom[el.id] = el; });
    dom.toast = dom.toastNotification;
    dom.dockTabs = document.querySelectorAll('.dock-tab');
    dom.appViews = document.querySelectorAll('.app-view');
  }

  // Fill in icons and pickers declared in the HTML
  function hydrateStaticUi() {
    document.querySelectorAll('[data-i]').forEach(el => { el.innerHTML = getIconSvg(el.dataset.i); });
    document.querySelectorAll('[data-icons]').forEach(el => {
      el.innerHTML = el.dataset.icons.split(' ').map((name, i) =>
        `<button type="button" class="icon-opt ${i === 0 ? 'active' : ''}" data-icon="${name}" aria-label="${name}">${getIconSvg(name)}</button>`
      ).join('');
    });
    document.querySelectorAll('[data-colors]').forEach(el => {
      el.innerHTML = el.dataset.colors.split(' ').map((color, i) =>
        `<button type="button" class="color-opt ${i === 0 ? 'active' : ''}" data-color="${color}" style="--c: ${color}" aria-label="Color ${i + 1}"></button>`
      ).join('');
    });
  }

  function closeModals() {
    document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.add('hidden'));
  }

  function setupModals() {
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('[data-close-modal]')) modal.classList.add('hidden');
      });
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModals();
    });
  }

  // ============================================================================
  // THEME
  // ============================================================================
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme() {
    const choice = state.settings.theme || 'auto';
    const theme = choice === 'auto' ? (systemDark.matches ? 'dark' : 'light') : choice;
    document.documentElement.dataset.theme = theme;
    const known = [...dom.paletteChoice.querySelectorAll('button')].map(b => b.dataset.paletteChoice);
    const palette = known.includes(state.settings.palette) ? state.settings.palette : 'sky';
    document.documentElement.dataset.palette = palette;
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();

    const mark = (btn, active) => {
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    };
    dom.themeChoice.querySelectorAll('button').forEach(b => mark(b, b.dataset.themeChoice === choice));
    dom.paletteChoice.querySelectorAll('button').forEach(b => mark(b, b.dataset.paletteChoice === palette));
  }

  function setupTheme() {
    applyTheme();
    systemDark.addEventListener('change', applyTheme);
    dom.themeChoice.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-theme-choice]');
      if (!btn) return;
      triggerHaptic(12);
      state.settings.theme = btn.dataset.themeChoice;
      saveSettings();
      applyTheme();
    });
    dom.paletteChoice.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-palette-choice]');
      if (!btn) return;
      triggerHaptic(12);
      state.settings.palette = btn.dataset.paletteChoice;
      saveSettings();
      applyTheme();
    });
  }

  // ============================================================================
  // STORAGE & DATA LOAD/SAVE
  // ============================================================================
  function loadData() {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        state.settings = { ...DEFAULT_SETTINGS, ...parsedSettings };
        if (!Object.prototype.hasOwnProperty.call(parsedSettings, 'reservedCategoryIds')) {
          state.settings.reservedCategoryIds = [...DEFAULT_RESERVED_CATEGORY_IDS];
        }
      }

      const storedCategories = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      if (storedCategories) {
        const parsed = JSON.parse(storedCategories);
        state.categories = parsed.map(c => {
          delete c.emoji;
          if (!c.icon) c.icon = 'tag';
          if (typeof c.budgetLimit === 'undefined') c.budgetLimit = 200;
          return c;
        });
      } else {
        state.categories = [...DEFAULT_CATEGORIES];
        saveCategories();
      }

      const storedTx = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      if (storedTx) {
        state.transactions = JSON.parse(storedTx);
      } else {
        state.transactions = [];
        saveTransactions();
      }

      const storedRec = localStorage.getItem(STORAGE_KEYS.RECURRING);
      state.recurringRules = storedRec ? JSON.parse(storedRec) : [];

      const storedQueue = localStorage.getItem(STORAGE_KEYS.SYNC_QUEUE);
      state.syncQueue = storedQueue ? JSON.parse(storedQueue) : [];

      const storedGoals = localStorage.getItem(STORAGE_KEYS.SAVINGS_GOALS);
      state.savingsGoals = storedGoals ? JSON.parse(storedGoals) : [];

      const storedDismissed = localStorage.getItem(STORAGE_KEYS.DISMISSED_OVERSPENDS);
      state.dismissedOverspends = storedDismissed ? JSON.parse(storedDismissed) : [];

      const storedClose = localStorage.getItem(STORAGE_KEYS.MONTH_CLOSE);
      loadMonthClose(storedClose ? JSON.parse(storedClose) : null);
      migrateSavingsGoals();
      saveSavingsGoals();
      saveDismissedOverspends();

    } catch (err) {
      console.error('Budgie: Error loading stored data:', err);
      state.transactions = [];
      state.recurringRules = [];
      state.categories = [...DEFAULT_CATEGORIES];
      state.settings = { ...DEFAULT_SETTINGS };
      state.syncQueue = [];
      state.savingsGoals = [];
      state.dismissedOverspends = [];
    }
  }

  function saveRecurringRules() {
    try {
      localStorage.setItem(STORAGE_KEYS.RECURRING, JSON.stringify(state.recurringRules));
    } catch (e) {
      console.error('Error saving recurring rules:', e);
    }
  }

  function saveTransactions() {
    try {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(state.transactions));
    } catch (e) {
      console.error('Error saving transactions:', e);
    }
  }

  function saveCategories() {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(state.categories));
    } catch (e) {
      console.error('Error saving categories:', e);
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
    } catch (e) {
      console.error('Error saving settings:', e);
    }
  }

  function saveSyncQueue() {
    try {
      localStorage.setItem(STORAGE_KEYS.SYNC_QUEUE, JSON.stringify(state.syncQueue));
      updatePendingBadge();
    } catch (e) {
      console.error('Error saving sync queue:', e);
    }
  }

  function saveSavingsGoals() {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVINGS_GOALS, JSON.stringify(state.savingsGoals));
    } catch (e) {
      console.error('Error saving savings goals:', e);
    }
  }

  function loadMonthClose(data) {
    state.monthClose = {
      carryovers: {},
      carryAccepted: [],
      // First run: only ask about leftovers from months that end after this
      leftoverDone: [shiftMonthKey(currentMonthKey(), -1)],
      ...(data || {})
    };
    saveMonthClose();
  }

  function saveMonthClose() {
    try {
      localStorage.setItem(STORAGE_KEYS.MONTH_CLOSE, JSON.stringify(state.monthClose));
    } catch (e) {
      console.error('Error saving month close:', e);
    }
  }

  function saveDismissedOverspends() {
    try {
      localStorage.setItem(STORAGE_KEYS.DISMISSED_OVERSPENDS, JSON.stringify(state.dismissedOverspends));
    } catch (e) {
      console.error('Error saving dismissed overspends:', e);
    }
  }

  // ============================================================================
  // HAPTIC FEEDBACK (Android Vibration)
  // ============================================================================
  function triggerHaptic(duration = 14) {
    if (!state.settings.haptics) return;
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(duration);
      } catch (e) {
        // Ignored
      }
    }
  }

  // ============================================================================
  // TOAST NOTIFICATIONS (Pure SVG Vector Icons)
  // ============================================================================
  let toastTimer = null;
  function showToast(title, desc, iconName = 'check', action = null) {
    if (!dom.toast) return;
    clearTimeout(toastTimer);
    dom.toastTitle.textContent = title;
    dom.toastDesc.textContent = desc;
    dom.toastIcon.innerHTML = getIconSvg(iconName);
    if (dom.toastActionBtn) {
      dom.toastActionBtn.classList.toggle('hidden', !action);
      dom.toastActionBtn.textContent = action ? action.label : '';
      dom.toastActionBtn.onclick = action ? () => {
        clearTimeout(toastTimer);
        dom.toast.classList.add('hidden');
        triggerHaptic(15);
        action.onClick();
      } : null;
    }
    dom.toast.classList.remove('hidden');

    toastTimer = setTimeout(() => {
      dom.toast.classList.add('hidden');
    }, action ? 7000 : 3200);
  }

  // ============================================================================
  // ENTRY MODE (EXPENSE vs INCOME)
  // ============================================================================
  function setEntryMode(mode) {
    triggerHaptic(16);
    state.entryMode = mode;

    if (mode === 'income') {
      dom.modeIncomeBtn.classList.add('active');
      dom.modeIncomeBtn.setAttribute('aria-selected', 'true');
      dom.modeExpenseBtn.classList.remove('active');
      dom.modeExpenseBtn.setAttribute('aria-selected', 'false');

      dom.amountDisplayContainer.classList.add('income-mode');
      dom.submitBtnText.textContent = 'Save Income';
      dom.currencySymbol.textContent = '+' + state.settings.currency;

      // Select first income category
      state.selectedCategoryId = state.incomeCategories[0].id;

      // Render income presets
      renderPresetsRow([100, 500, 1000, 2000]);
    } else {
      dom.modeExpenseBtn.classList.add('active');
      dom.modeExpenseBtn.setAttribute('aria-selected', 'true');
      dom.modeIncomeBtn.classList.remove('active');
      dom.modeIncomeBtn.setAttribute('aria-selected', 'false');

      dom.amountDisplayContainer.classList.remove('income-mode');
      dom.submitBtnText.textContent = 'Save Expense';
      dom.currencySymbol.textContent = state.settings.currency;

      // Select Groceries by default
      state.selectedCategoryId = 'groceries';

      // Render expense presets
      renderPresetsRow([5, 10, 20, 50]);
    }

    renderCategoryGrid();
    renderPayFrom();
  }

  function renderPresetsRow(presetValues) {
    let html = '';
    presetValues.forEach(val => {
      html += `<button type="button" class="chip preset-chip" data-add="${val}">+${val}</button>`;
    });
    html += `<button type="button" class="chip" id="clearAmountBtn">Clear</button>`;
    dom.quickPresetsRow.innerHTML = html;

    dom.quickPresetsRow.querySelectorAll('.preset-chip[data-add]').forEach(chip => {
      chip.addEventListener('click', () => {
        const val = parseFloat(chip.getAttribute('data-add'));
        addPresetAmount(val);
      });
    });

    const clearBtn = document.getElementById('clearAmountBtn');
    if (clearBtn) clearBtn.addEventListener('click', clearAmount);
  }

  // ============================================================================
  // SPEED ADD & NUMPAD LOGIC
  // ============================================================================
  function handleNumpadInput(key) {
    triggerHaptic(12);
    let str = state.currentAmountStr;

    if (key === 'backspace') {
      if (str.length > 0) {
        str = str.slice(0, -1);
      }
    } else if (key === '.') {
      if (!str.includes('.')) {
        str = str === '' ? '0.' : str + '.';
      }
    } else if (/^[0-9]$/.test(key)) {
      const dotIndex = str.indexOf('.');
      if (dotIndex !== -1 && str.length - dotIndex > 2) {
        return;
      }
      if (str === '0') {
        str = key;
      } else {
        str += key;
      }
    }

    state.currentAmountStr = str;
    updateAmountDisplay();
  }

  function addPresetAmount(amountToAdd) {
    triggerHaptic(18);
    const currentVal = parseFloat(state.currentAmountStr) || 0;
    const newVal = (currentVal + amountToAdd).toFixed(2);
    state.currentAmountStr = newVal;
    updateAmountDisplay();
  }

  function clearAmount() {
    triggerHaptic(15);
    state.currentAmountStr = '';
    updateAmountDisplay();
  }

  function updateAmountDisplay() {
    const raw = state.currentAmountStr;
    const num = parseFloat(raw);

    if (!raw || isNaN(num) || num === 0) {
      dom.amountDisplay.textContent = '0.00';
      dom.submitExpenseBtn.disabled = true;
      dom.amountDisplayContainer.classList.remove('active-typing');
    } else {
      dom.amountDisplay.textContent = raw;
      dom.submitExpenseBtn.disabled = false;
      dom.amountDisplayContainer.classList.add('active-typing');
    }
    renderPayFrom();
  }

  function renderCategoryGrid() {
    dom.categoryGrid.innerHTML = '';
    const activeList = state.entryMode === 'income' ? state.incomeCategories : state.categories;

    activeList.forEach((cat) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `category-chip ${cat.id === state.selectedCategoryId ? 'selected' : ''}`;
      chip.setAttribute('data-category-id', cat.id);
      chip.setAttribute('role', 'radio');
      chip.setAttribute('aria-checked', cat.id === state.selectedCategoryId);

      chip.innerHTML = `
        <span class="bubble" style="--c: ${cat.color}">${getIconSvg(cat.icon || 'tag')}</span>
        <span>${escapeHtml(cat.name)}</span>
      `;

      chip.addEventListener('click', () => {
        triggerHaptic(14);
        state.selectedCategoryId = cat.id;
        document.querySelectorAll('.category-chip').forEach(c => {
          c.classList.remove('selected');
          c.setAttribute('aria-checked', 'false');
        });
        chip.classList.add('selected');
        chip.setAttribute('aria-checked', 'true');
      });

      dom.categoryGrid.appendChild(chip);
    });

    if (state.entryMode !== 'income') {
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'category-chip';
      add.innerHTML = `<span class="bubble" style="--c: var(--ink-2)">${getIconSvg('plus')}</span><span>New</span>`;
      add.addEventListener('click', () => openCategoryModal());
      dom.categoryGrid.appendChild(add);
    }
  }

  // ============================================================================
  // LOG ENTRY (EXPENSE OR INCOME SUBMISSION)
  // ============================================================================
  function saveCurrentExpense() {
    const amount = parseFloat(state.currentAmountStr);
    if (isNaN(amount) || amount <= 0) return;

    triggerHaptic(30);

    const isIncome = state.entryMode === 'income';
    const activeList = isIncome ? state.incomeCategories : state.categories;
    const categoryObj = activeList.find(c => c.id === state.selectedCategoryId) || activeList[0];
    const note = dom.expenseNoteInput.value.trim();
    const date = dom.expenseDateInput.value || localDateStr();
    const now = new Date();

    const newTx = {
      id: 'tx_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
      type: isIncome ? 'income' : 'expense',
      amount: parseFloat(amount.toFixed(2)),
      category: categoryObj.name,
      categoryId: categoryObj.id,
      note: note || categoryObj.name,
      method: state.selectedMethod,
      date: date,
      dateStr: date,
      timeStr: now.toTimeString().split(' ')[0],
      createdAt: now.toISOString(),
      synced: false
    };

    state.transactions.unshift(newTx);
    saveTransactions();

    enqueueForSheetSync(newTx);

    const paidPot = isIncome ? null : state.savingsGoals.find(p => p.id === dom.payFromSelect.value);
    const fromPot = paidPot ? setPotPayment(newTx, paidPot.id) : 0;
    dom.payFromSelect.value = '';

    const actionText = isIncome ? 'Income saved' : 'Expense saved';
    const prefix = isIncome ? '+' : '-';
    showToast(
      actionText, 
      fromPot > 0
        ? `${formatMoney(fromPot)} from ${paidPot.name}${fromPot < newTx.amount ? `, ${formatMoney(newTx.amount - fromPot)} from left to spend` : ''}`
        : `${prefix}${state.settings.currency}${newTx.amount.toFixed(2)} (${categoryObj.name})`,
      isIncome ? 'dollar' : 'check'
    );

    // If recurring toggle was active, create a recurring rule
    if (dom.expenseIsRecurringToggle && dom.expenseIsRecurringToggle.checked) {
      const freq = dom.recurFrequencySelect ? dom.recurFrequencySelect.value : 'monthly';
      const chosenDay = dom.recurDayInput ? parseInt(dom.recurDayInput.value, 10) || 1 : 1;
      const targetDay = freq === 'monthly' ? Math.min(31, Math.max(1, chosenDay)) : parseInt(date.slice(8, 10), 10);
      const nextDue = getNextOccurrence(date, freq, targetDay);

      const newRule = {
        id: 'rec_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        title: note || categoryObj.name,
        amount: parseFloat(amount.toFixed(2)),
        type: isIncome ? 'income' : 'expense',
        category: categoryObj.name,
        categoryId: categoryObj.id,
        frequency: freq,
        nextDueDate: nextDue,
        dueDay: targetDay,
        autoPost: true,
        active: true,
        lastPostedDate: date
      };

      state.recurringRules.push(newRule);
      saveRecurringRules();
      pushSettingsToSheets();
      renderRecurringList();
      renderRecurringSummary();

      dom.expenseIsRecurringToggle.checked = false;
      if (dom.recurOptionsRow) dom.recurOptionsRow.classList.add('hidden');
    }

    state.currentAmountStr = '';
    dom.expenseNoteInput.value = '';
    updateAmountDisplay();

    const detailsEl = document.getElementById('optionalDetails');
    if (detailsEl) detailsEl.open = false;

    updateTopMonthHeader();
    renderGlanceBar();
    renderHistoryFeed();
    renderAnalytics();
  }

  // ============================================================================
  // SPEECH-TO-TEXT VOICE EXPENSE/INCOME ENTRY
  // ============================================================================
  function setupVoiceRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      dom.voiceAddBtn.style.display = 'none';
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    let isListening = false;

    dom.voiceAddBtn.addEventListener('click', () => {
      triggerHaptic(20);
      if (isListening) {
        recognition.stop();
        return;
      }

      try {
        recognition.start();
        isListening = true;
        dom.voiceAddBtn.classList.add('listening');
        dom.voiceStatusHint.classList.remove('hidden');
        dom.voiceStatusHint.textContent = 'Listening... e.g. "Groceries 65" or "Gas 40 dollars"';
      } catch (err) {
        console.warn('Speech recognition error:', err);
      }
    });

    recognition.onresult = (event) => {
      isListening = false;
      dom.voiceAddBtn.classList.remove('listening');
      dom.voiceStatusHint.classList.add('hidden');

      const transcript = event.results[0][0].transcript.toLowerCase();
      parseVoiceExpense(transcript);
    };

    recognition.onerror = () => {
      isListening = false;
      dom.voiceAddBtn.classList.remove('listening');
      dom.voiceStatusHint.classList.add('hidden');
    };

    recognition.onend = () => {
      isListening = false;
      dom.voiceAddBtn.classList.remove('listening');
      dom.voiceStatusHint.classList.add('hidden');
    };
  }

  function parseVoiceExpense(text) {
    let amount = null;
    const amountMatch = text.match(/\$?([0-9]+(?:\.[0-9]{1,2})?)/);
    if (amountMatch) {
      amount = parseFloat(amountMatch[1]);
    }

    let matchedCat = null;
    const lower = text.toLowerCase();

    // Check for income keywords first
    if (lower.includes('paycheck') || lower.includes('salary') || lower.includes('income')) {
      setEntryMode('income');
      matchedCat = 'paycheck';
    } else if (lower.includes('side gig') || lower.includes('freelance') || lower.includes('bonus')) {
      setEntryMode('income');
      matchedCat = 'sidegig';
    } else if (lower.includes('grocer') || lower.includes('trader') || lower.includes('safeway') || lower.includes('market') || lower.includes('food')) {
      setEntryMode('expense');
      matchedCat = 'groceries';
    } else if (lower.includes('gas') || lower.includes('fuel') || lower.includes('chevron') || lower.includes('shell')) {
      setEntryMode('expense');
      matchedCat = 'gas';
    } else if (lower.includes('misc') || lower.includes('other') || lower.includes('stuff')) {
      setEntryMode('expense');
      matchedCat = 'misc';
    } else if (lower.includes('coffee') || lower.includes('latte') || lower.includes('starbucks')) {
      setEntryMode('expense');
      matchedCat = 'food';
    } else if (lower.includes('bill') || lower.includes('electric') || lower.includes('wifi') || lower.includes('rent')) {
      setEntryMode('expense');
      matchedCat = 'bills';
    }

    if (matchedCat) {
      state.selectedCategoryId = matchedCat;
      renderCategoryGrid();
    }

    if (amount && amount > 0) {
      triggerHaptic(25);
      state.currentAmountStr = amount.toFixed(2);
      updateAmountDisplay();
      dom.expenseNoteInput.value = text;
      showToast('Got it', `Heard: "${text}"`, 'mic');
    } else {
      showToast('No amount heard', `Heard: "${text}"`, 'info');
    }
  }

  // ============================================================================
  // GOOGLE SHEETS SYNC ENGINE
  // ============================================================================
  let syncQueueDebounceTimer = null;
  function enqueueForSheetSync(tx) {
    if (!state.settings.sheetsUrl) {
      updateSyncStatusBadge('local');
      return;
    }

    state.syncQueue.push(tx);
    saveSyncQueue();
    updatePendingBadge();

    // 4-second buffer: allows user to delete/undo an accidental entry before it uploads to Google Sheets
    if (syncQueueDebounceTimer) {
      clearTimeout(syncQueueDebounceTimer);
    }
    syncQueueDebounceTimer = setTimeout(() => {
      syncQueueDebounceTimer = null;
      processSyncQueue();
    }, 4000);
  }

  let settingsSyncDebounceTimer = null;
  let settingsCountdownInterval = null;

  function updateSettingsSyncStatusUI(remainingSeconds) {
    dom.settingsSyncStatusText.textContent = remainingSeconds > 0
      ? `Settings saved. Sending to your sheet in ${remainingSeconds}s.`
      : '';
  }

  function scheduleSettingsPushToSheets(delaySeconds = 30) {
    if (!state.settings.sheetsUrl) {
      updateSettingsSyncStatusUI(0);
      return;
    }

    if (settingsSyncDebounceTimer) {
      clearTimeout(settingsSyncDebounceTimer);
      settingsSyncDebounceTimer = null;
    }
    if (settingsCountdownInterval) {
      clearInterval(settingsCountdownInterval);
      settingsCountdownInterval = null;
    }

    let remaining = delaySeconds;
    updateSettingsSyncStatusUI(remaining);

    settingsCountdownInterval = setInterval(() => {
      remaining--;
      if (remaining > 0) {
        updateSettingsSyncStatusUI(remaining);
      } else {
        clearInterval(settingsCountdownInterval);
        settingsCountdownInterval = null;
      }
    }, 1000);

    settingsSyncDebounceTimer = setTimeout(() => {
      settingsSyncDebounceTimer = null;
      if (settingsCountdownInterval) {
        clearInterval(settingsCountdownInterval);
        settingsCountdownInterval = null;
      }
      pushSettingsToSheets();
      updateSettingsSyncStatusUI(0);
    }, delaySeconds * 1000);
  }

  function flushPendingSettingsSync() {
    if (settingsSyncDebounceTimer) {
      clearTimeout(settingsSyncDebounceTimer);
      settingsSyncDebounceTimer = null;
    }
    if (settingsCountdownInterval) {
      clearInterval(settingsCountdownInterval);
      settingsCountdownInterval = null;
    }
    if (state.settings.sheetsUrl) {
      pushSettingsToSheets();
    }
    updateSettingsSyncStatusUI(0);
  }

  function pushSettingsToSheets() {
    if (!state.settings.sheetsUrl) return;

    const payload = {
      action: 'saveSettings',
      settings: {
        expectedIncome: state.settings.expectedIncome,
        monthlyBudget: state.settings.monthlyBudget,
        currency: state.settings.currency,
        haptics: state.settings.haptics
      },
      categories: state.categories.map(c => ({
        id: c.id,
        name: c.name,
        color: c.color,
        icon: c.icon,
        budgetLimit: c.budgetLimit
      })),
      recurringRules: state.recurringRules,
      savingsGoals: (state.savingsGoals || []).map(g => ({
        id: g.id,
        name: g.name,
        targetAmount: g.targetAmount,
        savedAmount: g.savedAmount,
        targetMonth: g.targetMonth,
        monthlyContribution: g.monthlyContribution || 0,
        completed: g.completed,
        autoGeneratedFromOverspend: g.autoGeneratedFromOverspend
      }))
    };

    // Replace any previous saveSettings in queue
    state.syncQueue = state.syncQueue.filter(item => item.action !== 'saveSettings');
    state.syncQueue.push(payload);
    saveSyncQueue();
    updatePendingBadge();
    processSyncQueue();
  }

  async function pullSettingsFromSheets(force = false) {
    if (!state.settings.sheetsUrl || !navigator.onLine) return;

    try {
      const response = await fetch(state.settings.sheetsUrl, { method: 'GET' });
      const data = await response.json();

      if (data && data.settings) {
        const remote = data.settings;
        let hasChanges = false;

        const isLocalDefault = (state.settings.expectedIncome === 3500);

        if ((force || isLocalDefault) && remote.settings) {
          if (typeof remote.settings.expectedIncome === 'number') {
            state.settings.expectedIncome = remote.settings.expectedIncome;
            hasChanges = true;
          }
          if (remote.settings.currency) {
            state.settings.currency = remote.settings.currency;
            hasChanges = true;
          }
          if (typeof remote.settings.haptics === 'boolean') {
            state.settings.haptics = remote.settings.haptics;
          }
          saveSettings();
        }

        if (Array.isArray(remote.categories) && remote.categories.length > 0) {
          remote.categories.forEach(rc => {
            const localCat = state.categories.find(c => c.id === rc.id || c.name === rc.name);
            if (localCat && typeof rc.budgetLimit === 'number' && rc.budgetLimit !== localCat.budgetLimit) {
              localCat.budgetLimit = rc.budgetLimit;
              hasChanges = true;
            }
          });
          if (hasChanges) saveCategories();
        }

        if (Array.isArray(remote.recurringRules) && remote.recurringRules.length > 0 && state.recurringRules.length === 0) {
          state.recurringRules = remote.recurringRules;
          saveRecurringRules();
          renderRecurringList();
          hasChanges = true;
        }

        if (hasChanges) {
          loadSettingsIntoDom();
          applyTheme();
          renderGlanceBar();
          renderAnalytics();
          renderHistoryFeed();
          renderCategoryLimitsEditor();
          showToast('Settings updated', 'Loaded from your Google Sheet', 'cloud');
        }
      }
    } catch (err) {
      console.warn('Budgie: Pull settings from sheets:', err);
    }
  }

  function sendDeleteSync(txId) {
    if (!state.settings.sheetsUrl) return;

    // If this transaction is currently pending in syncQueue, cancel the pending upload
    const pendingIdx = state.syncQueue.findIndex(item => !item.action && item.id === txId);
    if (pendingIdx !== -1) {
      state.syncQueue.splice(pendingIdx, 1);
      saveSyncQueue();
      return;
    }

    const payload = { action: 'delete', id: txId };
    state.syncQueue.push(payload);
    saveSyncQueue();
    processSyncQueue();
  }

  function sendUpdateSync(tx) {
    if (!state.settings.sheetsUrl) return;

    // If this transaction is currently pending in syncQueue as an unsent new add, update it in place
    const pendingAddIdx = state.syncQueue.findIndex(item => !item.action && item.id === tx.id);
    if (pendingAddIdx !== -1) {
      state.syncQueue[pendingAddIdx] = { ...tx };
      saveSyncQueue();
      return;
    }

    // If already queued as a pending update, update the payload
    const pendingUpdateIdx = state.syncQueue.findIndex(item => item.action === 'update' && item.id === tx.id);
    if (pendingUpdateIdx !== -1) {
      state.syncQueue[pendingUpdateIdx] = { action: 'update', id: tx.id, item: { ...tx } };
      saveSyncQueue();
      return;
    }

    const payload = { action: 'update', id: tx.id, item: { ...tx } };
    state.syncQueue.push(payload);
    saveSyncQueue();
    updatePendingBadge();

    if (syncQueueDebounceTimer) {
      clearTimeout(syncQueueDebounceTimer);
    }
    syncQueueDebounceTimer = setTimeout(() => {
      syncQueueDebounceTimer = null;
      processSyncQueue();
    }, 4000);
  }

  function sendClearAllSync() {
    if (!state.settings.sheetsUrl) return;
    state.syncQueue = [{ action: 'clearAll' }];
    saveSyncQueue();
    processSyncQueue();
  }

  let isSyncing = false;
  async function processSyncQueue() {
    if (isSyncing || state.syncQueue.length === 0) return;
    if (!state.settings.sheetsUrl) {
      updateSyncStatusBadge('local');
      return;
    }

    if (!navigator.onLine) {
      updateSyncStatusBadge('offline');
      return;
    }

    isSyncing = true;
    updateSyncStatusBadge('syncing');

    try {
      while (state.syncQueue.length > 0 && navigator.onLine) {
        const nextItem = state.syncQueue[0];

        if (nextItem.action) {
          // Special action (delete or clearAll)
          await fetch(state.settings.sheetsUrl, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify(nextItem)
          });

          // Action sent successfully
          state.syncQueue.shift();
          saveSyncQueue();
        } else {
          // Gather consecutive normal transactions to batch send
          const batch = [];
          while (state.syncQueue.length > 0 && !state.syncQueue[0].action) {
            batch.push(state.syncQueue.shift());
          }

          if (batch.length > 0) {
            await fetch(state.settings.sheetsUrl, {
              method: 'POST',
              mode: 'no-cors',
              headers: {
                'Content-Type': 'text/plain;charset=utf-8'
              },
              body: JSON.stringify(batch)
            });

            const syncedIds = new Set(batch.map(item => item.id));
            state.transactions.forEach(t => {
              if (syncedIds.has(t.id)) t.synced = true;
            });
            saveTransactions();
            saveSyncQueue();
          }
        }
      }

      updateSyncStatusBadge('online');
      showToast('Sheet updated', 'Your changes are in Google Sheets', 'cloud');

    } catch (err) {
      console.warn('Budgie: Google Sheets sync deferred:', err);
      updateSyncStatusBadge('offline');
    } finally {
      isSyncing = false;
      updatePendingBadge();
    }
  }

  function updateSyncStatusBadge(status) {
    dom.syncStatusBadge.className = 'sync-badge ' + status;
    if (status === 'online') {
      dom.syncStatusText.textContent = 'Synced';
    } else if (status === 'offline') {
      const count = state.syncQueue.length;
      dom.syncStatusText.textContent = count > 0 ? `${count} Queued` : 'Offline';
    } else if (status === 'syncing') {
      dom.syncStatusText.textContent = 'Syncing...';
    } else {
      dom.syncStatusText.textContent = 'Saved';
    }
  }

  function updatePendingBadge() {
    if (dom.pendingCountBadge) {
      dom.pendingCountBadge.textContent = state.syncQueue.length;
      dom.pendingCountBadge.classList.toggle('hidden', state.syncQueue.length === 0);
    }
  }

  // ============================================================================
  // BUDGET & ANALYTICS CALCULATIONS
  // One story: projected income minus savings, bills, and reserved leftover
  // (gas/bills by default) equals daily / fun spend.
  // ============================================================================
  function isRecurringPostedOnDate(rule, dateStr) {
    if (!rule || !dateStr) return false;
    const target = String(dateStr).slice(0, 10);
    return (state.transactions || []).some(tx => {
      const txDate = String(tx.date || '').slice(0, 10);
      if (txDate !== target) return false;
      if (tx.note && tx.note.includes(rule.title) && tx.note.includes('(Recurring)')) {
        return true;
      }
      return false;
    });
  }

  function getUncommittedRecurringForMonth(year, monthIndex) {
    const monthStart = firstDateOfMonthStr(year, monthIndex);
    const monthEnd = lastDateOfMonthStr(year, monthIndex);
    let totalExpense = 0;
    let totalIncome = 0;
    const items = [];
    const expenseByCategoryId = {};

    (state.recurringRules || []).forEach(rule => {
      if (!rule.active) return;

      let nextDate = rule.nextDueDate;
      if (!nextDate) return;

      let safetyLimit = 0;
      while (nextDate <= monthEnd && safetyLimit < 62) {
        safetyLimit++;
        if (nextDate >= monthStart) {
          const isPosted = isRecurringPostedOnDate(rule, nextDate);
          const itemType = rule.type || 'expense';
          items.push({
            title: rule.title,
            amount: rule.amount,
            type: itemType,
            date: nextDate,
            frequency: rule.frequency,
            categoryId: rule.categoryId,
            posted: isPosted
          });

          if (!isPosted) {
            if (itemType === 'income') {
              totalIncome += rule.amount;
            } else {
              totalExpense += rule.amount;
              const catId = rule.categoryId || '';
              expenseByCategoryId[catId] = (expenseByCategoryId[catId] || 0) + rule.amount;
            }
          }
        }
        const prevDate = nextDate;
        nextDate = getNextOccurrence(nextDate, rule.frequency, getRuleDueDay(rule));
        if (!nextDate || nextDate <= prevDate) break;
      }
    });

    items.sort((a, b) => a.date.localeCompare(b.date));
    return { items, totalExpense, totalIncome, expenseByCategoryId };
  }

  function getUncommittedRecurringThisMonth() {
    const now = new Date();
    return getUncommittedRecurringForMonth(now.getFullYear(), now.getMonth());
  }

  // Average monthly cost of a rule across a full year (52 weeks, 26 fortnights).
  function getMonthlyEquivalent(rule) {
    switch (rule.frequency) {
      case 'weekly': return rule.amount * 52 / 12;
      case 'biweekly': return rule.amount * 26 / 12;
      case 'semimonthly': return rule.amount * 2;
      case 'yearly': return rule.amount / 12;
      default: return rule.amount;
    }
  }

  function getMonthlyRecurringIncomeEquivalent() {
    return (state.recurringRules || [])
      .filter(r => r.active && r.type === 'income')
      .reduce((sum, r) => sum + getMonthlyEquivalent(r), 0);
  }

  function persistDerivedMonthlyBudget(funBudget) {
    const rounded = Math.round(Math.max(0, funBudget) * 100) / 100;
    if (state.settings.monthlyBudget !== rounded) {
      state.settings.monthlyBudget = rounded;
      saveSettings();
    }
  }

  function getMonthBudgetModel(refDate = new Date(), opts = {}) {
    const year = refDate.getFullYear();
    const month = refDate.getMonth();
    const monthKey = currentMonthKey(refDate);
    const today = new Date();
    const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

    let totalMonthSpent = 0;
    let receivedIncome = 0;
    let funSpent = 0;
    let funFromPots = 0;
    let reservedSpent = 0;
    const categoryTotals = {};
    const categoryTotalsById = {};
    const methodTotals = {};
    const reservedSpentById = {};
    const potPaid = getPotPaidByTx();
    const potPaidByCategory = {};

    (state.transactions || []).forEach(tx => {
      const txDate = parseLocalDate(tx.date || tx.createdAt);
      if (txDate.getFullYear() !== year || txDate.getMonth() !== month) return;

      if (tx.type === 'income') {
        receivedIncome += tx.amount;
        return;
      }

      totalMonthSpent += tx.amount;
      if (potPaid[tx.id]) {
        const key = tx.categoryId || tx.category;
        potPaidByCategory[key] = (potPaidByCategory[key] || 0) + potPaid[tx.id];
      }
      categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
      if (tx.categoryId) {
        categoryTotalsById[tx.categoryId] = (categoryTotalsById[tx.categoryId] || 0) + tx.amount;
      }
      methodTotals[tx.method || 'Card'] = (methodTotals[tx.method || 'Card'] || 0) + tx.amount;

      if (isTxReservedExpense(tx)) {
        reservedSpent += tx.amount;
        const cat = (state.categories || []).find(c => c.id === tx.categoryId || c.name === tx.category);
        const catId = cat ? cat.id : (tx.categoryId || tx.category);
        reservedSpentById[catId] = (reservedSpentById[catId] || 0) + tx.amount;
      } else {
        funSpent += tx.amount;
        funFromPots += potPaid[tx.id] || 0;
      }
    });

    const uncommitted = getUncommittedRecurringForMonth(year, month);
    const scheduledIncome = uncommitted.totalIncome;
    const unpostedRecurringExpenses = uncommitted.totalExpense;
    const expectedIncome = parseFloat(state.settings.expectedIncome) || 0;
    const projectedIncome = (isCurrentMonth || (opts && opts.useExpectedFloor))
      ? Math.max(receivedIncome + scheduledIncome, expectedIncome)
      : (receivedIncome + scheduledIncome);

    const savingsReserved = opts.savingsReserved ?? getSavingsReservedForMonth(monthKey);
    const carryover = opts.carryover ?? getCarryover(monthKey);
    const isPastMonth = monthKey < currentMonthKey();

    const reservedBreakdown = [];
    let leftoverReserved = 0;
    (state.categories || []).forEach(cat => {
      if (!isCategoryReserved(cat)) return;
      const spent = (categoryTotalsById[cat.id] || categoryTotals[cat.name] || 0);
      const unpostedInCat = uncommitted.expenseByCategoryId[cat.id] || 0;
      const limit = cat.budgetLimit || 0;
      // Once a month is over, unspent gas and bill money is no longer held back
      // Costs paid from a pot don't use up the held budget
      const fromPots = potPaidByCategory[cat.id] || potPaidByCategory[cat.name] || 0;
      const leftover = isPastMonth ? 0 : Math.max(0, limit - (spent - fromPots) - unpostedInCat);
      leftoverReserved += leftover;
      reservedBreakdown.push({
        id: cat.id,
        name: cat.name,
        color: cat.color,
        spent,
        limit,
        leftover,
        unposted: unpostedInCat
      });
    });

    const billsReserved = unpostedRecurringExpenses + leftoverReserved;
    const availableRaw = projectedIncome - carryover - savingsReserved - unpostedRecurringExpenses - leftoverReserved - funSpent - reservedSpent;
    const remaining = Math.max(0, availableRaw);
    const displayBudgetFinal = Math.max(0, projectedIncome - carryover - savingsReserved - unpostedRecurringExpenses - leftoverReserved - reservedSpent);
    const percentSpent = displayBudgetFinal > 0 ? Math.min(100, (funSpent / displayBudgetFinal) * 100) : (funSpent > 0 ? 100 : 0);

    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const dayOfMonth = isCurrentMonth ? today.getDate() : totalDaysInMonth;
    const daysLeft = isCurrentMonth ? Math.max(1, totalDaysInMonth - dayOfMonth + 1) : 0;
    const dailySafeSpend = isCurrentMonth
      ? (daysLeft > 0 ? remaining / daysLeft : 0)
      : (totalDaysInMonth > 0 ? funSpent / totalDaysInMonth : 0);

    const netBalance = receivedIncome - totalMonthSpent;

    if (isCurrentMonth) {
      persistDerivedMonthlyBudget(displayBudgetFinal);
    }

    return {
      spent: totalMonthSpent,
      funSpent,
      funFromPots,
      reservedSpent,
      income: projectedIncome,
      receivedIncome,
      scheduledIncome,
      expectedIncome,
      paycheckEquivalent: getMonthlyRecurringIncomeEquivalent(),
      netBalance,
      budget: displayBudgetFinal,
      remaining,
      availableRaw,
      percentSpent,
      daysLeft,
      dailySafeSpend,
      categoryTotals,
      categoryTotalsById,
      methodTotals,
      savingsReserved,
      carryover,
      unpostedRecurringExpenses,
      leftoverReserved,
      reservedBreakdown,
      billsReserved,
      projectedIncome,
      monthKey,
      isCurrentMonth,
      isAllTime: false,
      daysInMonth: totalDaysInMonth
    };
  }

  function getAllTimeBudgetModel() {
    let totalSpent = 0;
    let receivedIncome = 0;
    let funSpent = 0;
    let reservedSpent = 0;
    const categoryTotals = {};
    const categoryTotalsById = {};
    const methodTotals = {};

    (state.transactions || []).forEach(tx => {
      if (tx.type === 'income') {
        receivedIncome += tx.amount;
        return;
      }
      totalSpent += tx.amount;
      categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
      if (tx.categoryId) {
        categoryTotalsById[tx.categoryId] = (categoryTotalsById[tx.categoryId] || 0) + tx.amount;
      }
      methodTotals[tx.method || 'Card'] = (methodTotals[tx.method || 'Card'] || 0) + tx.amount;
      if (isTxReservedExpense(tx)) {
        reservedSpent += tx.amount;
      } else {
        funSpent += tx.amount;
      }
    });

    const netBalance = receivedIncome - totalSpent;

    return {
      spent: totalSpent,
      funSpent,
      reservedSpent,
      income: receivedIncome,
      receivedIncome,
      scheduledIncome: 0,
      expectedIncome: parseFloat(state.settings.expectedIncome) || 0,
      paycheckEquivalent: getMonthlyRecurringIncomeEquivalent(),
      netBalance,
      budget: 0,
      remaining: Math.max(0, netBalance),
      availableRaw: netBalance,
      percentSpent: receivedIncome > 0 ? Math.min(100, (totalSpent / receivedIncome) * 100) : (totalSpent > 0 ? 100 : 0),
      daysLeft: 0,
      dailySafeSpend: 0,
      categoryTotals,
      categoryTotalsById,
      methodTotals,
      savingsReserved: 0,
      carryover: 0,
      unpostedRecurringExpenses: 0,
      leftoverReserved: 0,
      reservedBreakdown: [],
      billsReserved: 0,
      projectedIncome: receivedIncome,
      monthKey: 'all',
      isCurrentMonth: false,
      isAllTime: true,
      daysInMonth: 0
    };
  }

  // Shared by the Add and Insights panels
  function paintHero(hero, amountEl, labelEl, fillEl, metrics, label) {
    const over = metrics.availableRaw < -0.004;
    hero.classList.toggle('is-over', over);
    labelEl.textContent = over ? 'Over by' : label;
    amountEl.textContent = formatMoney(metrics.availableRaw);
    fillEl.style.width = `${over ? 100 : Math.min(100, metrics.percentSpent)}%`;
  }

  function describeDaily(metrics) {
    if (metrics.availableRaw < 0) return `Nothing left to spend for ${metrics.daysLeft} more ${metrics.daysLeft === 1 ? 'day' : 'days'}`;
    if (metrics.daysLeft === 1) return 'Last day of the month';
    return `${formatMoney(metrics.dailySafeSpend)} a day for ${metrics.daysLeft} days`;
  }

  function renderGlanceBar() {
    renderSavingsNotice();
    renderPayFrom();
    const metrics = getMonthBudgetModel();
    paintHero(dom.budgetGlanceCard, dom.glanceRemaining, dom.glanceLabel, dom.glanceFill, metrics, 'Left to spend');
    dom.glanceDailyAmount.textContent = describeDaily(metrics);
    dom.glanceHeld.textContent = `${formatMoney(metrics.billsReserved)} to pay`;
    renderBudgetSheetTotals(metrics);

    const pay = metrics.paycheckEquivalent;
    dom.paycheckIncomeHint.textContent = pay > 0
      ? `Your paychecks average ${formatMoney(pay)} a month over a year. Each month uses its actual paydays, or this figure if it's higher.`
      : 'Add your paycheck in Recurring so each month uses your actual paydays.';
  }

  function updateTopMonthHeader() {
    const now = new Date();
    const monthName = now.toLocaleString('default', { month: 'long', year: 'numeric' });
    dom.currentMonthYear.textContent = monthName;
  }

  // ============================================================================
  // VIEW 2: TRANSACTIONS HISTORY RENDERING
  // ============================================================================
  function getTxDateKey(tx) {
    return String(tx.date || tx.createdAt || '').slice(0, 10);
  }

  function getHistoryMonthKey() {
    return state.historyMonthKey || currentMonthKey();
  }

  // Months you can page through: first to last transaction, always including now
  function getHistoryMonthBounds() {
    const now = currentMonthKey();
    let oldest = now;
    let newest = now;
    state.transactions.forEach(tx => {
      const key = getTxDateKey(tx).slice(0, 7);
      if (!/^\d{4}-\d{2}$/.test(key)) return;
      if (key < oldest) oldest = key;
      if (key > newest) newest = key;
    });
    return { oldest, newest };
  }

  function formatMoney(amount) {
    return `${state.settings.currency}${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  function sumTransactions(txs) {
    let spent = 0;
    let income = 0;
    txs.forEach(t => {
      if (t.type === 'income') income += t.amount;
      else spent += t.amount;
    });
    return { spent, income, net: income - spent };
  }

  function setHistoryMonth(monthKey) {
    state.historyTimeframe = 'month';
    state.historyMonthKey = monthKey === currentMonthKey() ? '' : monthKey;
    renderHistoryFeed();
  }

  function setupHistoryPeriodNav() {
    const step = (delta) => {
      triggerHaptic(12);
      setHistoryMonth(shiftMonthKey(getHistoryMonthKey(), delta));
    };
    dom.historyPrevMonthBtn.addEventListener('click', () => step(-1));
    dom.historyNextMonthBtn.addEventListener('click', () => step(1));
    dom.historyPeriodLabelBtn.addEventListener('click', () => {
      triggerHaptic(12);
      setHistoryMonth(currentMonthKey());
    });
    dom.historyAllTimeBtn.addEventListener('click', () => {
      triggerHaptic(12);
      state.historyTimeframe = state.historyTimeframe === 'all' ? 'month' : 'all';
      renderHistoryFeed();
    });
  }

  // Jump from an Insights category to the transactions behind it
  function showCategoryInHistory(categoryName) {
    const cat = state.categories.find(c => c.name === categoryName);
    state.historyCategoryFilter = cat ? cat.id : categoryName;
    state.historySearchQuery = '';
    dom.historySearchInput.value = '';
    dom.clearSearchBtn.classList.add('hidden');
    state.historyTimeframe = state.analyticsTimeframe;
    const monthKey = getSelectedAnalyticsMonthKey();
    state.historyMonthKey = monthKey === currentMonthKey() ? '' : monthKey;
    renderCategoryFilterPills();
    switchView('view-history');
    const activePill = dom.categoryFilterPills.querySelector('.filter-pill.active');
    if (activePill) activePill.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function renderHistoryFeed() {
    const query = state.historySearchQuery.toLowerCase().trim();
    const filterCat = state.historyCategoryFilter;
    const monthKey = getHistoryMonthKey();
    // Searching always looks across every month
    const singleMonth = !query && state.historyTimeframe === 'month';

    const filtered = state.transactions.filter(tx => {
      if (singleMonth && getTxDateKey(tx).slice(0, 7) !== monthKey) return false;
      const matchCat = filterCat === 'all' || tx.categoryId === filterCat || tx.category === filterCat;
      const matchQuery = !query || 
        (tx.note && tx.note.toLowerCase().includes(query)) ||
        (tx.category && tx.category.toLowerCase().includes(query)) ||
        (tx.amount.toString().includes(query));
      return matchCat && matchQuery;
    });

    const bounds = getHistoryMonthBounds();
    const isAllTime = state.historyTimeframe === 'all';
    dom.historyPeriodBar.classList.toggle('hidden', !!query);
    dom.historyPeriodLabelBtn.textContent = isAllTime ? 'All months' : formatMonthLabel(monthKey);
    dom.historyPrevMonthBtn.disabled = isAllTime || monthKey <= bounds.oldest;
    dom.historyNextMonthBtn.disabled = isAllTime || monthKey >= bounds.newest;
    dom.historyAllTimeBtn.classList.toggle('active', isAllTime);
    dom.historyAllTimeBtn.setAttribute('aria-pressed', String(isAllTime));

    const totals = sumTransactions(filtered);
    dom.historyCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'entry' : 'entries'}${query ? ' across all months' : ''}`;
    dom.historyTotalSpent.textContent = formatMoney(totals.spent);
    dom.historyTotalIncome.textContent = formatMoney(totals.income);
    dom.historyTotalNet.textContent = `${totals.net < 0 ? '-' : '+'}${formatMoney(totals.net)}`;
    dom.historyTotalNet.className = totals.net < 0 ? 'neg' : 'pos';

    if (filtered.length === 0) {
      dom.transactionsFeed.innerHTML = '';
      if (state.transactions.length === 0) {
        dom.historyEmptyTitle.textContent = 'No transactions yet';
        dom.historyEmptyDesc.textContent = 'Tap Add to enter your first one.';
      } else if (query || filterCat !== 'all') {
        dom.historyEmptyTitle.textContent = 'No matches';
        dom.historyEmptyDesc.textContent = query
          ? 'Try a different search or category.'
          : 'Nothing in this category here. Try another month or category.';
      } else {
        dom.historyEmptyTitle.textContent = `Nothing in ${formatMonthLabel(monthKey)}`;
        dom.historyEmptyDesc.textContent = 'Use the arrows above to look at another month.';
      }
      dom.historyEmptyState.classList.remove('hidden');
      return;
    }

    dom.historyEmptyState.classList.add('hidden');

    const groups = {};
    const monthGroups = {};
    filtered.forEach(tx => {
      const dateKey = getTxDateKey(tx);
      (groups[dateKey] = groups[dateKey] || []).push(tx);
      const mKey = dateKey.slice(0, 7);
      (monthGroups[mKey] = monthGroups[mKey] || []).push(tx);
    });

    const sortedDates = Object.keys(groups).sort((a, b) => b.localeCompare(a));
    const todayStr = localDateStr();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = localDateStr(yesterday);
    let lastMonthKey = null;

    let html = '';

    sortedDates.forEach(dateStr => {
      const txs = groups[dateStr];
      const dateMonthKey = dateStr.slice(0, 7);
      if (!singleMonth && dateMonthKey !== lastMonthKey) {
        lastMonthKey = dateMonthKey;
        const m = sumTransactions(monthGroups[dateMonthKey]);
        html += `
          <div class="month-head">
            <h2>${formatMonthLabel(dateMonthKey)}</h2>
            <span>${formatMoney(m.spent)} spent${m.income > 0 ? ` · ${formatMoney(m.income)} in` : ''}</span>
          </div>
        `;
      }
      const dayNet = txs.reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);

      let dateTitle = dateStr;
      if (dateStr === todayStr) {
        dateTitle = 'Today';
      } else if (dateStr === yesterdayStr) {
        dateTitle = 'Yesterday';
      } else {
        const d = new Date(dateStr + 'T00:00:00');
        dateTitle = d.toLocaleDateString('default', { weekday: 'short', month: 'short', day: 'numeric' });
      }

      const sign = dayNet >= 0 ? '+' : '-';
      const dayTotalText = `${sign}${formatMoney(dayNet)}`;

      html += `
        <div class="day">
          <div class="day-head"><span>${dateTitle}</span><span>${dayTotalText}</span></div>
          <div class="card list">${txs.map(renderTransactionRow).join('')}</div>
        </div>
      `;
    });

    dom.transactionsFeed.innerHTML = html;
  }

  function renderTransactionRow(tx) {
    const isIncome = tx.type === 'income';
    const cat = [...state.categories, ...state.incomeCategories]
      .find(c => c.id === tx.categoryId || c.name === tx.category) || { icon: isIncome ? 'dollar' : 'tag', color: '#8B5CF6' };
    const recurring = (tx.note || '').includes('(Recurring)');
    const title = (tx.note || '').replace(' (Recurring)', '').trim() || tx.category;
    const payment = getPotPayment(tx.id);
    const details = [title !== tx.category && tx.category, recurring ? 'Recurring' : (tx.method || 'Card'), payment && `${payment.pot.name} pot`].filter(Boolean).join(' · ');
    return `
      <button type="button" class="row" data-tx-id="${escapeHtml(tx.id)}">
        <span class="bubble" style="--c: ${cat.color}">${getIconSvg(cat.icon || 'tag')}</span>
        <span class="row-text"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(details)}</small></span>
        <span class="row-end"><strong class="${isIncome ? 'pos' : ''}">${isIncome ? '+' : ''}${formatMoney(tx.amount)}</strong></span>
      </button>`;
  }

  function deleteTransaction(id) {
    triggerHaptic(20);
    const txIndex = state.transactions.findIndex(t => t.id === id);
    if (txIndex === -1) return;

    const removed = state.transactions.splice(txIndex, 1)[0];
    saveTransactions();
    const payment = getPotPayment(removed.id);
    if (payment) setPotPayment(removed, null); // the money goes back in the pot

    sendDeleteSync(removed.id);

    showToast('Deleted', `${removed.note || removed.category}, ${formatMoney(removed.amount)}`, 'trash', {
      label: 'Undo',
      onClick: () => {
        state.transactions.splice(txIndex, 0, removed);
        saveTransactions();
        if (payment) setPotPayment(removed, payment.pot.id);
        removed.synced = false;
        enqueueForSheetSync(removed);
        renderHistoryFeed();
        renderGlanceBar();
        renderAnalytics();
      }
    });

    renderHistoryFeed();
    renderGlanceBar();
    renderAnalytics();
  }

  function renderCategoryFilterPills() {
    let html = `<button type="button" class="chip filter-pill ${state.historyCategoryFilter === 'all' ? 'active' : ''}" data-filter="all">All</button>`;

    state.categories.forEach(cat => {
      const active = state.historyCategoryFilter === cat.id ? 'active' : '';
      html += `
        <button type="button" class="chip filter-pill ${active}" data-filter="${cat.id}">
          ${getIconSvg(cat.icon || 'tag')}
          <span>${escapeHtml(cat.name)}</span>
        </button>
      `;
    });

    dom.categoryFilterPills.innerHTML = html;

    dom.categoryFilterPills.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        triggerHaptic(12);
        state.historyCategoryFilter = pill.getAttribute('data-filter');
        renderCategoryFilterPills();
        renderHistoryFeed();
      });
    });
  }

  // ============================================================================
  // VIEW 3: BUDGETS & ANALYTICS RENDERING
  // ============================================================================
  function shiftAnalyticsMonth(delta) {
    const bounds = getAnalyticsMonthBounds();
    const nextKey = shiftMonthKey(getSelectedAnalyticsMonthKey(), delta);
    const nextDate = monthKeyToDate(nextKey);
    if (nextDate < bounds.oldest || nextDate > bounds.newest) {
      if (state.analyticsTimeframe === 'all') {
        state.analyticsTimeframe = 'month';
        renderAnalytics();
      }
      return;
    }
    state.analyticsTimeframe = 'month';
    state.analyticsMonthKey = nextKey;
    renderAnalytics();
  }

  function jumpAnalyticsToCurrentMonth() {
    state.analyticsTimeframe = 'month';
    state.analyticsMonthKey = currentMonthKey();
    renderAnalytics();
  }

  function updateInsightsPeriodChrome(metrics) {
    const monthKey = getSelectedAnalyticsMonthKey();
    const bounds = getAnalyticsMonthBounds();
    const selected = monthKeyToDate(monthKey);
    const view = dom['view-analytics'];

    view.classList.toggle('insights-all-time', metrics.isAllTime);
    view.classList.toggle('not-current-month', !metrics.isCurrentMonth);
    view.classList.toggle('future-month', !!metrics.isFuture);
    dom.analyticsPeriodLabelBtn.textContent = metrics.isAllTime ? 'All months' : formatMonthLabel(monthKey);
    dom.analyticsAllTimeBtn.classList.toggle('active', metrics.isAllTime);
    dom.analyticsAllTimeBtn.setAttribute('aria-pressed', String(metrics.isAllTime));
    dom.analyticsPrevMonthBtn.disabled = metrics.isAllTime || selected <= bounds.oldest;
    dom.analyticsNextMonthBtn.disabled = metrics.isAllTime || selected >= bounds.newest;
  }

  function setupInsightsPeriodNav() {
    if (dom.analyticsPrevMonthBtn) {
      dom.analyticsPrevMonthBtn.addEventListener('click', () => {
        triggerHaptic(12);
        shiftAnalyticsMonth(-1);
      });
    }
    if (dom.analyticsNextMonthBtn) {
      dom.analyticsNextMonthBtn.addEventListener('click', () => {
        triggerHaptic(12);
        shiftAnalyticsMonth(1);
      });
    }
    if (dom.analyticsPeriodLabelBtn) {
      dom.analyticsPeriodLabelBtn.addEventListener('click', () => {
        triggerHaptic(12);
        jumpAnalyticsToCurrentMonth();
      });
    }
    dom.comingMonthsList.addEventListener('click', (e) => {
      const row = e.target.closest('[data-forecast-month]');
      if (!row) return;
      triggerHaptic(12);
      state.analyticsTimeframe = 'month';
      state.analyticsMonthKey = row.dataset.forecastMonth;
      renderAnalytics();
      dom['view-analytics'].scrollIntoView();
    });
    dom.categoryBarsList.addEventListener('click', (e) => {
      const row = e.target.closest('[data-cat-name]');
      if (row) showCategoryInHistory(row.dataset.catName);
    });
    if (dom.analyticsAllTimeBtn) {
      dom.analyticsAllTimeBtn.addEventListener('click', () => {
        triggerHaptic(12);
        if (state.analyticsTimeframe === 'all') {
          jumpAnalyticsToCurrentMonth();
          return;
        }
        state.analyticsTimeframe = 'all';
        renderAnalytics();
      });
    }
  }

  function renderAnalytics() {
    if (!state.analyticsMonthKey) state.analyticsMonthKey = currentMonthKey();
    const isAllTime = state.analyticsTimeframe === 'all';
    const monthKey = getSelectedAnalyticsMonthKey();
    const forecast = getForecast();
    const metrics = isAllTime
      ? getAllTimeBudgetModel()
      : forecast.find(m => m.monthKey === monthKey) || getMonthBudgetModel(monthKeyToDate(monthKey));
    renderComingMonths(forecast);

    updateInsightsPeriodChrome(metrics);

    if (!isAllTime) {
      paintHero(dom.analyticsHero, dom.analyticsRemaining, dom.analyticsHeroLabel, dom.analyticsBudgetBar, metrics,
        metrics.isFuture ? 'Left after bills and pots' : metrics.isCurrentMonth ? 'Left to spend' : 'Left over');
      if (metrics.isFuture) {
        const short = metrics.availableRaw < -0.004;
        if (short) dom.analyticsHeroLabel.textContent = 'Short by';
        dom.analyticsHeroSub.textContent = short
          ? 'Bills, pots and budgets add up to more than your income'
          : `About ${formatMoney(metrics.remaining / metrics.daysInMonth)} a day`;
        renderForecastDetails(metrics);
      } else dom.analyticsHeroSub.textContent = metrics.isCurrentMonth
        ? describeDaily(metrics)
        : `You spent ${formatMoney(metrics.dailySafeSpend)} a day, not counting bills and set-aside budgets`;
    }

    dom.analyticsTotalIncome.textContent = formatMoney(metrics.projectedIncome);
    dom.analyticsIncomeHint.textContent = !isAllTime && metrics.projectedIncome - metrics.receivedIncome > 0.004
      ? `${formatMoney(metrics.receivedIncome)} so far`
      : '';
    dom.analyticsTotalExpense.textContent = formatMoney(metrics.spent);
    dom.analyticsNetBalance.textContent = `${metrics.netBalance < 0 ? '-' : '+'}${formatMoney(metrics.netBalance)}`;
    dom.analyticsNetBalance.className = metrics.netBalance < 0 ? 'neg' : 'pos';

    renderBudgetWaterfall(metrics);
    renderCategoryBars(metrics);
    renderPaymentBreakdown(metrics.methodTotals);
    renderMonthCloseCard();
    renderSavingsGoals();
  }

  function renderBudgetWaterfall(metrics) {
    if (!dom.budgetWaterfall) return;
    const sym = state.settings.currency;
    const rows = [
      { label: 'Income', value: metrics.projectedIncome, tone: 'income' }
    ];
    if (metrics.carryover > 0.004) {
      const from = formatMonthName(shiftMonthKey(metrics.monthKey, -1));
      rows.push({ label: `Overspent in ${from}`, value: -metrics.carryover, tone: 'hold', canRemove: metrics.isCurrentMonth });
    }
    if (metrics.savingsReserved > 0.004) {
      rows.push({ label: 'Set aside in pots', value: -metrics.savingsReserved, tone: 'hold' });
    } else if (metrics.savingsReserved < -0.004) {
      rows.push({ label: 'Taken from pots', value: -metrics.savingsReserved, tone: 'income' });
    }
    if (metrics.unpostedRecurringExpenses > 0.004) {
      rows.push({ label: metrics.isFuture ? 'Bills and subscriptions' : 'Bills still to come', value: -metrics.unpostedRecurringExpenses, tone: 'hold' });
    }
    (metrics.reservedBreakdown || []).forEach(item => {
      if (item.leftover > 0.004) {
        rows.push({ label: metrics.isFuture ? `${item.name} budget` : `${item.name}, still to pay`, value: -item.leftover, tone: 'hold' });
      }
    });
    if (metrics.reservedSpent > 0.004) {
      rows.push({ label: 'Bills and set-aside costs paid', value: -metrics.reservedSpent, tone: 'hold' });
    }
    if (metrics.funSpent > 0.004) {
      rows.push({ label: 'Everyday spending', value: -metrics.funSpent, tone: 'spend' });
    }
    rows.push({ label: metrics.isFuture ? 'Left after bills and pots' : 'Left to spend', value: metrics.availableRaw, tone: 'left' });
    if (metrics.isFuture && metrics.usualSpending !== null) {
      const likely = metrics.availableRaw - metrics.usualSpending;
      rows.push({ label: 'Your usual everyday spending', value: -metrics.usualSpending, tone: 'spend' });
      rows.push({ label: likely < 0 ? 'Likely to go over by' : 'Likely left at month end', value: Math.abs(likely), tone: 'left' });
    }

    dom.budgetWaterfall.innerHTML = rows.map(row => `
      <div class="calc-row ${row.tone}">
        <span>${escapeHtml(row.label)}${row.canRemove ? '<button type="button" class="link" data-remove-carry>Remove</button>' : ''}</span>
        <span>${row.value < 0 ? '−' : ''}${formatMoney(row.value)}</span>
      </div>
    `).join('');
  }

  function renderCategoryBars(metrics) {
    const totals = metrics.categoryTotals;
    const known = state.categories.map(cat => ({
      cat, name: cat.name, spent: metrics.categoryTotalsById[cat.id] || totals[cat.name] || 0, limit: metrics.isAllTime ? 0 : (cat.budgetLimit || 0)
    }));
    // Spending filed under a category that no longer exists. Renamed ones still match by id.
    const isKnown = (name) => state.categories.some(c => c.name === name ||
      state.transactions.some(t => t.category === name && t.categoryId === c.id));
    const others = Object.keys(totals).filter(name => !isKnown(name)).map(name => ({
      cat: { icon: 'tag', color: '#8B5CF6' }, name, spent: totals[name], limit: 0
    }));
    const rows = [...known, ...others].filter(r => r.spent > 0).sort((a, b) => b.spent - a.spent);

    if (rows.length === 0) {
      dom.categoryBarsList.innerHTML = '<p class="empty">No spending yet.</p>';
      return;
    }
    const largest = rows[0].spent;
    dom.categoryBarsList.innerHTML = rows.map(r => {
      const over = r.limit > 0 && r.spent > r.limit;
      const width = Math.min(100, (r.spent / (r.limit > 0 ? r.limit : largest)) * 100);
      let note = `${Math.round((r.spent / metrics.spent) * 100)}% of spending`;
      if (r.limit > 0) {
        note = over ? `${formatMoney(r.spent - r.limit)} over ${formatMoney(r.limit)}` : `${formatMoney(r.limit - r.spent)} left of ${formatMoney(r.limit)}`;
      }
      return `
        <button type="button" class="row" data-cat-name="${escapeHtml(r.name)}">
          <span class="bubble" style="--c: ${r.cat.color}">${getIconSvg(r.cat.icon || 'tag')}</span>
          <span class="row-text">
            <strong>${escapeHtml(r.name)}</strong><small class="${over ? 'neg' : ''}">${note}</small>
            <span class="meter ${over ? 'over' : ''}" style="--c: ${r.cat.color}; display: block"><div style="width: ${width}%"></div></span>
          </span>
          <span class="row-end"><strong>${formatMoney(r.spent)}</strong></span>
        </button>`;
    }).join('');
  }

  function renderPaymentBreakdown(methodTotals) {
    const entries = Object.entries(methodTotals).sort((a, b) => b[1] - a[1]);
    dom.methodBreakdownRow.innerHTML = entries.length === 0
      ? '<p class="empty">No spending yet.</p>'
      : entries.map(([method, amount]) => `
        <div class="row plain">
          <span class="row-text">${method === 'Auto' ? 'Added automatically' : escapeHtml(method)}</span>
          <span class="row-end"><strong>${formatMoney(amount)}</strong></span>
        </div>`).join('');
  }

  // What is still scheduled this month, soonest first
  function renderUpcomingBills() {
    const items = getUncommittedRecurringThisMonth().items.filter(i => !i.posted);
    dom.upcomingBillsCard.classList.toggle('hidden', items.length === 0);
    dom.upcomingBillsTitle.textContent = `Still to come in ${formatMonthName(currentMonthKey())}`;
    dom.upcomingBillsList.innerHTML = items.map(item => `
      <div class="row plain">
        <span class="row-text"><strong>${escapeHtml(item.title)}</strong></span>
        <small>${formatDateFriendly(item.date)}</small>
        <span class="row-end"><strong class="${item.type === 'income' ? 'pos' : ''}">${item.type === 'income' ? '+' : ''}${formatMoney(item.amount)}</strong></span>
      </div>`).join('');
  }

  // ============================================================================
  // SAVINGS POTS
  // A pot records money set aside. Every change is an entry tagged with the month
  // whose money it came from, so a month's "Left to spend" is reduced exactly once.
  // movedAmount is how much has really been transferred to the pot's account.
  // ============================================================================
  const DEFAULT_POT_ACCOUNT = 'Savings account';

  function roundCents(n) {
    return Math.round(n * 100) / 100;
  }

  function formatMonthName(monthKey) {
    return monthKeyToDate(monthKey).toLocaleString('default', { month: 'long' });
  }

  function createPot(fields) {
    return {
      id: 'goal_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      name: 'Savings',
      account: DEFAULT_POT_ACCOUNT,
      mode: 'none', // 'monthly' | 'date' | 'none'
      targetAmount: 0,
      targetMonth: 'all',
      monthlyContribution: 0,
      savedAmount: 0,
      movedAmount: 0,
      entries: [],
      plannedMonth: '',
      isDefault: false,
      completed: false,
      color: '#10B981',
      icon: 'dollar',
      createdAt: new Date().toISOString(),
      ...fields
    };
  }

  // Convert goals saved by older versions. Pots already converted are left alone.
  function migrateSavingsGoals() {
    const now = currentMonthKey();
    const pots = [];
    (Array.isArray(state.savingsGoals) ? state.savingsGoals : []).forEach(g => {
      if (!g) return;
      if (Array.isArray(g.entries)) {
        pots.push(g);
        return;
      }
      const saved = g.savedAmount || 0;
      const target = g.targetAmount || 0;
      const reached = !!g.completed || (target > 0 && saved >= target);

      if (g.autoGeneratedFromOverspend) {
        // Overspending is now carried over by the budget itself
        if (reached && g.overspentMonth && !state.dismissedOverspends.includes(g.overspentMonth)) {
          state.dismissedOverspends.push(g.overspentMonth);
        }
        if (saved <= 0) return;
        pots.push(createPot({ id: g.id, name: g.name, savedAmount: saved, color: g.color, icon: g.icon }));
        return;
      }

      const hasDate = g.targetMonth && g.targetMonth !== 'all';
      let mode = 'none';
      if (hasDate && g.targetMonth >= now && !reached) mode = 'date';
      else if (!hasDate && g.monthlyContribution > 0) mode = 'monthly';

      pots.push(createPot({
        id: g.id,
        name: g.name,
        mode,
        targetAmount: target,
        targetMonth: mode === 'date' ? g.targetMonth : 'all',
        monthlyContribution: mode === 'monthly' ? g.monthlyContribution : 0,
        savedAmount: saved,
        completed: reached,
        color: g.color || '#10B981',
        icon: g.icon || 'dollar',
        createdAt: g.createdAt || new Date().toISOString(),
        // Goals for later months held nothing this month, so start them next month
        plannedMonth: mode === 'date' && g.targetMonth > now ? now : ''
      }));
    });
    state.savingsGoals = pots;
    ensureDefaultPot();
  }

  function ensureDefaultPot() {
    const pots = state.savingsGoals;
    if (pots.length === 0 || pots.some(p => p.isDefault)) return;
    const pot = pots.find(p => /emergency|rainy/i.test(p.name)) || pots[0];
    pot.isDefault = true;
  }

  function setDefaultPot(pot) {
    state.savingsGoals.forEach(p => { p.isDefault = p === pot; });
  }

  // What a pot should set aside in a month, given its balance before that amount
  function getPotPlanAmount(pot, monthKey, balance) {
    const target = pot.targetAmount || 0;
    const remaining = target > 0 ? Math.max(0, target - balance) : Infinity;
    if (pot.mode === 'monthly') {
      return roundCents(Math.min(pot.monthlyContribution || 0, remaining));
    }
    if (pot.mode === 'date' && target > 0 && pot.targetMonth >= monthKey) {
      const [y1, m1] = monthKey.split('-').map(Number);
      const [y2, m2] = pot.targetMonth.split('-').map(Number);
      const monthsLeft = (y2 - y1) * 12 + (m2 - m1) + 1;
      return Math.min(remaining, Math.ceil(roundCents(remaining / monthsLeft * 100)) / 100);
    }
    return 0;
  }

  function updatePotCompleted(pot) {
    pot.completed = pot.targetAmount > 0 && pot.savedAmount >= pot.targetAmount;
  }

  function addPotEntry(pot, amount, kind, monthKey = currentMonthKey()) {
    pot.entries.push({
      id: 'pe_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      date: localDateStr(),
      month: monthKey,
      amount: roundCents(amount),
      kind // 'plan' | 'add' | 'out' | 'leftover' | 'spend'
    });
    pot.savedAmount = roundCents((pot.savedAmount || 0) + amount);
    updatePotCompleted(pot);
  }

  // Create or correct this month's planned entry for a pot
  function applyPotPlan(pot, monthKey = currentMonthKey()) {
    const existing = pot.entries.find(e => e.kind === 'plan' && e.month === monthKey);
    if (existing) {
      pot.entries = pot.entries.filter(e => e !== existing);
      pot.savedAmount = roundCents(pot.savedAmount - existing.amount);
    }
    // Never plan less than has already been spent from it
    const amount = Math.max(getPotPlanAmount(pot, monthKey, pot.savedAmount), roundCents(-pot.savedAmount));
    if (amount > 0) addPotEntry(pot, amount, 'plan', monthKey);
    updatePotCompleted(pot);
    pot.plannedMonth = monthKey;
  }

  // Runs on launch and when changing tabs, so a new month sets its money aside once
  function ensureMonthlyPlans() {
    const now = currentMonthKey();
    const due = state.savingsGoals.filter(p => (p.plannedMonth || '') < now);
    if (due.length === 0) return;
    due.forEach(p => applyPotPlan(p, now));
    saveSavingsGoals();
  }

  function getSavingsReservedForMonth(monthKey) {
    return roundCents(state.savingsGoals.reduce((sum, pot) =>
      sum + (pot.entries || []).reduce((s, e) => e.month === monthKey ? s + e.amount : s, 0), 0));
  }

  // Net amount still to transfer, per real account. Negative means move it back.
  // Pot payments live in the pot's history, linked to the expense by txId
  function getPotPayment(txId) {
    for (const pot of state.savingsGoals) {
      const entry = pot.entries.find(e => e.kind === 'spend' && e.txId === txId);
      if (entry) return { pot, entry, amount: -entry.amount };
    }
    return null;
  }

  function getPotPaidByTx() {
    const paid = {};
    state.savingsGoals.forEach(p => (p.entries || []).forEach(e => {
      if (e.kind === 'spend') paid[e.txId] = (paid[e.txId] || 0) - e.amount;
    }));
    return paid;
  }

  // Pay an expense from a pot, or pass no pot to put the money back.
  // A pot never goes below zero: the rest comes from left to spend.
  function setPotPayment(tx, potId) {
    const current = getPotPayment(tx.id);
    if (current) {
      current.pot.entries = current.pot.entries.filter(e => e !== current.entry);
      current.pot.savedAmount = roundCents(current.pot.savedAmount + current.amount);
      updatePotCompleted(current.pot);
    }
    const pot = potId && tx.type !== 'income' ? state.savingsGoals.find(p => p.id === potId) : null;
    const amount = pot ? roundCents(Math.min(tx.amount, pot.savedAmount)) : 0;
    if (amount > 0) {
      addPotEntry(pot, -amount, 'spend', tx.date.slice(0, 7));
      Object.assign(pot.entries[pot.entries.length - 1], { txId: tx.id, date: tx.date });
    }
    if (current || amount > 0) saveSavingsGoals();
    return amount;
  }

  // Fill a "Paid from" list. An expense being edited can reuse what it already took.
  function fillPotSelect(select, hint, amount, chosen, txId) {
    const payment = txId ? getPotPayment(txId) : null;
    const balance = (p) => roundCents(p.savedAmount + (payment && payment.pot === p ? payment.amount : 0));
    const pots = state.savingsGoals.filter(p => balance(p) > 0);
    const pot = pots.find(p => p.id === chosen);
    select.innerHTML = '<option value="">Left to spend</option>' + pots.map(p =>
      `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (${formatMoney(balance(p))})</option>`).join('');
    select.value = pot ? pot.id : '';
    const short = pot ? roundCents(amount - balance(pot)) : 0;
    hint.textContent = short > 0
      ? `${pot.name} covers ${formatMoney(balance(pot))}. The other ${formatMoney(short)} comes from left to spend.`
      : '';
    return pots.length > 0;
  }

  function renderPayFrom() {
    const amount = parseFloat(state.currentAmountStr) || 0;
    const hasPots = fillPotSelect(dom.payFromSelect, dom.payFromHint, amount, dom.payFromSelect.value);
    const show = hasPots && state.entryMode !== 'income';
    dom.payFromRow.classList.toggle('hidden', !show);
    if (!show) dom.payFromHint.textContent = '';
  }

  function renderEditPayFrom(chosen) {
    const hasPots = fillPotSelect(dom.editTxPotSelect, dom.editTxPotHint, parseFloat(dom.editTxAmount.value) || 0, chosen, dom.editTxId.value);
    dom.editTxPotGroup.classList.toggle('hidden', !hasPots || editTxType === 'income');
  }

  function getAmountsToMove() {
    const byAccount = {};
    state.savingsGoals.forEach(p => {
      const account = p.account || DEFAULT_POT_ACCOUNT;
      byAccount[account] = roundCents((byAccount[account] || 0) + p.savedAmount - (p.movedAmount || 0));
    });
    return Object.entries(byAccount)
      .filter(([, amount]) => Math.abs(amount) >= 0.01)
      .map(([account, amount]) => ({ account, amount }));
  }

  // ---- Month close: overspending carries forward, leftovers go to a pot ----
  function getMonthOverspend(monthKey) {
    const hasSpending = state.transactions.some(t => t.type !== 'income' && getTxDateKey(t).slice(0, 7) === monthKey);
    if (!hasSpending) return 0;
    const model = getMonthBudgetModel(monthKeyToDate(monthKey), { useExpectedFloor: true });
    return model.availableRaw < -0.004 ? roundCents(-model.availableRaw) : 0;
  }

  // Based on income actually received, never expected income
  function getMonthLeftover(monthKey) {
    const m = getMonthBudgetModel(monthKeyToDate(monthKey));
    if (m.receivedIncome <= 0) return 0;
    return Math.max(0, roundCents(
      m.receivedIncome - m.spent - m.savingsReserved - m.unpostedRecurringExpenses - m.carryover
    ));
  }

  // The current month follows edits to last month; earlier months keep their stored value
  function getCarryover(monthKey) {
    const close = state.monthClose;
    if (monthKey !== currentMonthKey()) return close.carryovers[monthKey] || 0;
    const prev = shiftMonthKey(monthKey, -1);
    const applies = !state.dismissedOverspends.includes(prev) &&
      (state.settings.autoRollOverspend !== false || close.carryAccepted.includes(prev));
    const amount = applies ? getMonthOverspend(prev) : 0;
    if ((close.carryovers[monthKey] || 0) !== amount) {
      close.carryovers[monthKey] = amount;
      saveMonthClose();
    }
    return amount;
  }

  function getPendingLeftover() {
    const monthKey = shiftMonthKey(currentMonthKey(), -1);
    if (state.monthClose.leftoverDone.includes(monthKey)) return null;
    const amount = getMonthLeftover(monthKey);
    return amount >= 1 ? { monthKey, amount } : null;
  }

  // Snapshot savings state and return a function that restores it
  function snapshotSavings() {
    const snap = JSON.stringify([state.savingsGoals, state.monthClose, state.dismissedOverspends]);
    return () => {
      [state.savingsGoals, state.monthClose, state.dismissedOverspends] = JSON.parse(snap);
      refreshSavings();
    };
  }

  function refreshSavings() {
    saveSavingsGoals();
    saveMonthClose();
    saveDismissedOverspends();
    renderGlanceBar();
    renderAnalytics();
  }

  function dismissCarryover() {
    const undo = snapshotSavings();
    const prev = shiftMonthKey(currentMonthKey(), -1);
    triggerHaptic(12);
    if (!state.dismissedOverspends.includes(prev)) state.dismissedOverspends.push(prev);
    refreshSavings();
    showToast('Not carried over', `${formatMonthName(prev)}'s overspending won't affect this month`, 'info', { label: 'Undo', onClick: undo });
  }

  function renderMonthCloseCard() {
    if (!dom.monthCloseCard) return;
    const prev = shiftMonthKey(currentMonthKey(), -1);
    const prevName = formatMonthName(prev);
    const card = dom.monthCloseCard;
    card.classList.add('hidden');
    card.innerHTML = '';

    const undecidedOverspend = state.settings.autoRollOverspend === false &&
      !state.dismissedOverspends.includes(prev) && !state.monthClose.carryAccepted.includes(prev);
    const over = undecidedOverspend ? getMonthOverspend(prev) : 0;
    if (over > 0) {
      card.innerHTML = `
        <h2>You went ${formatMoney(over)} over in ${prevName}</h2>
        <p>Take it off this month's left to spend?</p>
        <div class="btn-row">
          <button type="button" class="btn primary" data-close-action="carry">Take it off</button>
          <button type="button" class="btn quiet" data-close-action="nocarry">Don't</button>
        </div>`;
      card.classList.remove('hidden');
      return;
    }

    const leftover = getPendingLeftover();
    if (!leftover) return;
    const pots = state.savingsGoals;
    const options = pots.length > 0
      ? pots.map(p => `<option value="${escapeHtml(p.id)}" ${p.isDefault ? 'selected' : ''}>${escapeHtml(p.name)}</option>`).join('')
      : '<option value="new">Emergency fund (new pot)</option>';
    card.innerHTML = `
      <h2>You had ${formatMoney(leftover.amount)} left in ${prevName}</h2>
      <p>Put it in a pot. This won't change what you can spend this month.</p>
      <div class="form-row">
        <div class="field">
          <label for="leftoverAmountInput">Amount</label>
          <input type="number" id="leftoverAmountInput" min="0.01" max="${leftover.amount}" step="0.01" value="${leftover.amount.toFixed(2)}">
        </div>
        <div class="field">
          <label for="leftoverPotSelect">Pot</label>
          <select id="leftoverPotSelect">${options}</select>
        </div>
      </div>
      <div class="btn-row">
        <button type="button" class="btn primary" data-close-action="sweep">Put in pot</button>
        <button type="button" class="btn quiet" data-close-action="skip">Skip</button>
      </div>`;
    card.classList.remove('hidden');
  }

  function handleMonthCloseAction(action) {
    const prev = shiftMonthKey(currentMonthKey(), -1);
    const undo = snapshotSavings();
    const undoAction = { label: 'Undo', onClick: undo };

    if (action === 'nocarry') {
      dismissCarryover();
      return;
    }
    triggerHaptic(15);
    if (action === 'carry') {
      state.monthClose.carryAccepted.push(prev);
      refreshSavings();
      showToast('Carried over', `Taken off ${formatMonthName(currentMonthKey())}`, 'check', undoAction);
    } else if (action === 'skip') {
      state.monthClose.leftoverDone.push(prev);
      refreshSavings();
      showToast('Skipped', `${formatMonthName(prev)}'s unspent money wasn't put in a pot`, 'info', undoAction);
    } else if (action === 'sweep') {
      const leftover = getPendingLeftover();
      if (!leftover) return;
      const amount = parseFloat(document.getElementById('leftoverAmountInput').value);
      if (isNaN(amount) || amount <= 0 || amount > leftover.amount) {
        showToast('Check the amount', `Enter up to ${formatMoney(leftover.amount)}`, 'info');
        return;
      }
      let pot = state.savingsGoals.find(p => p.id === document.getElementById('leftoverPotSelect').value);
      if (!pot) {
        pot = createPot({ name: 'Emergency fund', isDefault: true, plannedMonth: currentMonthKey(), color: '#3B82F6', icon: 'activity' });
        state.savingsGoals.push(pot);
      }
      addPotEntry(pot, amount, 'leftover', prev);
      state.monthClose.leftoverDone.push(prev);
      refreshSavings();
      showToast('Put in pot', `${formatMoney(amount)} to ${pot.name}`, 'check', undoAction);
    }
  }

  function renderSavingsNotice() {
    if (!dom.savingsNotice) return;
    const leftover = getPendingLeftover();
    const toMove = getAmountsToMove().filter(m => m.amount > 0);
    let text = '';
    if (leftover) {
      text = `You had ${formatMoney(leftover.amount)} left in ${formatMonthName(leftover.monthKey)}. Choose a pot`;
    } else if (toMove.length > 0) {
      const total = toMove.reduce((s, m) => s + m.amount, 0);
      text = toMove.length === 1
        ? `Move ${formatMoney(total)} to ${toMove[0].account}`
        : `Move ${formatMoney(total)} to your accounts`;
    }
    dom.savingsNoticeText.textContent = text;
    dom.savingsNotice.classList.toggle('hidden', !text);
  }

  function describePotPlan(pot) {
    if (pot.completed) return 'Target reached';
    const now = currentMonthKey();
    if (pot.mode === 'monthly' && pot.monthlyContribution > 0) {
      return `${formatMoney(pot.monthlyContribution)} a month`;
    }
    if (pot.mode === 'date') {
      if (pot.targetMonth < now) return 'Target date passed';
      const entry = pot.entries.find(e => e.kind === 'plan' && e.month === now);
      const next = shiftMonthKey(now, 1);
      const amount = entry ? entry.amount : getPotPlanAmount(pot, next, pot.savedAmount);
      return `${formatMoney(amount)} a month until ${formatMonthLabel(pot.targetMonth)}`;
    }
    return 'Add whenever you like';
  }

  function renderSavingsGoals() {
    if (!dom.savingsGoalsList) return;
    const pots = state.savingsGoals;
    const moves = getAmountsToMove();
    const signed = (n) => `${n < 0 ? '-' : ''}${formatMoney(n)}`;

    dom.savingsSavedTotal.textContent = formatMoney(pots.reduce((s, p) => s + p.savedAmount, 0));
    dom.savingsThisMonth.textContent = signed(getSavingsReservedForMonth(currentMonthKey()));
    dom.savingsToMoveTotal.textContent = signed(moves.reduce((s, m) => s + m.amount, 0));
    dom.savingsSummaryGrid.classList.toggle('hidden', pots.length === 0);
    dom.savingsGoalsEmptyState.classList.toggle('hidden', pots.length > 0);

    dom.savingsMoveList.innerHTML = moves.map(m => `
      <div class="move-row">
        <span>${m.amount > 0
          ? `Move <strong>${formatMoney(m.amount)}</strong> to ${escapeHtml(m.account)}`
          : `Move <strong>${formatMoney(m.amount)}</strong> back from ${escapeHtml(m.account)}`}</span>
        <button type="button" class="btn primary" data-move-account="${escapeHtml(m.account)}">I moved it</button>
      </div>
    `).join('');

    dom.savingsGoalsList.innerHTML = pots.map(pot => {
      const target = pot.targetAmount || 0;
      const percent = target > 0 ? Math.min(100, Math.floor((pot.savedAmount / target) * 100)) : 0;
      return `
        <div class="card pot">
          <div class="row">
            <span class="bubble" style="--c: ${pot.color || '#10B981'}">${getIconSvg(pot.icon || 'dollar')}</span>
            <span class="row-text">
              <strong>${escapeHtml(pot.name)}</strong>
              <small>${escapeHtml(pot.account || DEFAULT_POT_ACCOUNT)}${pot.isDefault ? ' · gets unspent money' : ''}</small>
            </span>
            <span class="row-end"><strong>${formatMoney(pot.savedAmount)}</strong>${target > 0 ? `<small>of ${formatMoney(target)} goal</small>` : ''}</span>
          </div>
          ${target > 0 ? `<div class="meter" style="--c: ${pot.color || '#10B981'}"><div style="width: ${percent}%"></div></div>` : ''}
          <div class="pot-foot">
            <small>${describePotPlan(pot)}</small>
            <div>
              <button type="button" class="btn quiet" data-action="edit" data-goal-id="${escapeHtml(pot.id)}">Edit</button>
              <button type="button" class="btn soft" data-action="contribute" data-goal-id="${escapeHtml(pot.id)}">Add or take out</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ============================================================================
  // RECURRING SUMMARY (History > Recurring sub-tab)
  // ============================================================================
  function renderRecurringSummary() {
    let out = 0;
    let income = 0;
    (state.recurringRules || []).filter(r => r.active).forEach(r => {
      if (r.type === 'income') income += getMonthlyEquivalent(r);
      else out += getMonthlyEquivalent(r);
    });
    dom.recSummaryExpense.textContent = formatMoney(out);
    dom.recSummaryIncome.textContent = formatMoney(income);
    dom.recSummaryYear.textContent = formatMoney(out * 12);
    renderUpcomingBills();
  }

  // ============================================================================
  // HISTORY SUB-TAB SWITCHING
  // ============================================================================

  // ============================================================================
  // EDIT TRANSACTION MODAL
  // ============================================================================
  let editTxType = 'expense';
  let editTxMethod = 'Card';

  function openEditTransactionModal(txId) {
    const tx = state.transactions.find(t => t.id === txId);
    if (!tx) return;

    triggerHaptic(15);
    dom.editTxId.value = tx.id;
    dom.editTxAmount.value = tx.amount;
    dom.editTxNote.value = tx.note || '';
    dom.editTxDate.value = tx.date || '';

    // Set type
    editTxType = tx.type || 'expense';
    dom.editTxTypeChips.querySelectorAll('.method-chip').forEach(c => {
      c.classList.remove('active');
      if (c.getAttribute('data-edit-type') === editTxType) c.classList.add('active');
    });

    // Populate categories based on type
    populateEditCategories();
    dom.editTxCategory.value = tx.categoryId || '';

    // Set method
    editTxMethod = tx.method || 'Card';
    dom.editTxMethodChips.querySelectorAll('.method-chip').forEach(c => {
      c.classList.remove('active');
      if (c.getAttribute('data-edit-method') === editTxMethod) c.classList.add('active');
    });

    const payment = getPotPayment(tx.id);
    renderEditPayFrom(payment ? payment.pot.id : '');

    dom.editTxModal.classList.remove('hidden');
  }

  function populateEditCategories() {
    const isIncome = editTxType === 'income';
    const catList = isIncome ? state.incomeCategories : state.categories;
    dom.editTxCategory.innerHTML = catList.map(c =>
      `<option value="${c.id}">${escapeHtml(c.name)}</option>`
    ).join('');
  }

  function setupEditTransactionModal() {
    dom.transactionsFeed.addEventListener('click', (e) => {
      const row = e.target.closest('[data-tx-id]');
      if (row) openEditTransactionModal(row.dataset.txId);
    });
    dom.deleteTxBtn.addEventListener('click', () => {
      dom.editTxModal.classList.add('hidden');
      deleteTransaction(dom.editTxId.value);
    });

    // Type toggle
    if (dom.editTxTypeChips) {
      dom.editTxTypeChips.querySelectorAll('.method-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          triggerHaptic(12);
          dom.editTxTypeChips.querySelectorAll('.method-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          editTxType = chip.getAttribute('data-edit-type');
          populateEditCategories();
          renderEditPayFrom(dom.editTxPotSelect.value);
        });
      });
    }

    // Method toggle
    if (dom.editTxMethodChips) {
      dom.editTxMethodChips.querySelectorAll('.method-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          triggerHaptic(12);
          dom.editTxMethodChips.querySelectorAll('.method-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          editTxMethod = chip.getAttribute('data-edit-method');
        });
      });
    }

    dom.editTxPotSelect.addEventListener('change', () => renderEditPayFrom(dom.editTxPotSelect.value));
    dom.editTxAmount.addEventListener('input', () => renderEditPayFrom(dom.editTxPotSelect.value));

    // Save button
    if (dom.saveEditTxBtn) {
      dom.saveEditTxBtn.addEventListener('click', () => {
        saveEditedTransaction();
      });
    }
  }

  function saveEditedTransaction() {
    const txId = dom.editTxId.value;
    const tx = state.transactions.find(t => t.id === txId);
    if (!tx) return;

    const newAmount = parseFloat(dom.editTxAmount.value);
    if (isNaN(newAmount) || newAmount <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    triggerHaptic(20);

    const isIncome = editTxType === 'income';
    const catList = isIncome ? state.incomeCategories : state.categories;
    const categoryObj = catList.find(c => c.id === dom.editTxCategory.value) || catList[0];

    const payment = getPotPayment(tx.id);
    const potId = isIncome ? '' : dom.editTxPotSelect.value;
    const potChanged = potId !== (payment ? payment.pot.id : '') || (payment && newAmount !== tx.amount);

    // Update transaction
    tx.type = editTxType;
    tx.amount = parseFloat(newAmount.toFixed(2));
    tx.category = categoryObj.name;
    tx.categoryId = categoryObj.id;
    tx.note = dom.editTxNote.value.trim() || categoryObj.name;
    tx.method = editTxMethod;
    tx.date = dom.editTxDate.value || tx.date;
    tx.dateStr = tx.date;
    tx.synced = false;

    saveTransactions();
    if (potChanged) {
      setPotPayment(tx, potId);
    } else if (payment) {
      Object.assign(payment.entry, { date: tx.date, month: tx.date.slice(0, 7) });
      saveSavingsGoals();
    }

    // Sync: update in Google Sheets
    sendUpdateSync(tx);

    dom.editTxModal.classList.add('hidden');

    renderHistoryFeed();
    renderGlanceBar();
    renderAnalytics();

    showToast('Transaction Updated', `${state.settings.currency}${tx.amount.toFixed(2)} - ${categoryObj.name}`, 'check');
  }

  // ============================================================================
  // SAVINGS POT FORMS & ACTIONS
  // ============================================================================
  function setupSavingsGoalsManager() {
    if (!dom.savingsGoalModal) return;

    const TEMPLATES = {
      emergency: { name: 'Emergency fund', account: DEFAULT_POT_ACCOUNT, color: '#3B82F6', icon: 'activity' },
      roth: { name: 'Retirement', account: 'Roth IRA', color: '#8B5CF6', icon: 'star' },
      vacation: { name: 'Vacation', account: DEFAULT_POT_ACCOUNT, color: '#EC4899', icon: 'gift' },
      purchase: { name: 'Big purchase', account: DEFAULT_POT_ACCOUNT, color: '#F59E0B', icon: 'box' }
    };

    function setActiveColor(color) {
      state.newGoalColor = color;
      dom.goalColorPickerRow.querySelectorAll('.color-opt').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-color') === color);
      });
    }

    function setActiveIcon(icon) {
      state.newGoalIcon = icon;
      dom.goalIconPickerRow.querySelectorAll('.icon-opt').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-icon') === icon);
      });
    }

    const num = (input) => Math.max(0, roundCents(parseFloat(input.value) || 0));
    const editingPot = () => state.savingsGoals.find(g => g.id === dom.editingGoalId.value);

    // Read the plan fields as they would be saved
    function readPlan() {
      const mode = dom.goalModeSelect.value;
      return {
        mode,
        targetAmount: num(dom.goalTargetAmountInput),
        targetMonth: mode === 'date' ? dom.goalTargetMonthInput.value : 'all',
        monthlyContribution: mode === 'monthly' ? num(dom.goalMonthlyContributionInput) : 0
      };
    }

    function updateFormUi() {
      const plan = readPlan();
      const isNew = !editingPot();
      dom.goalMonthlyContributionGroup.classList.toggle('hidden', plan.mode !== 'monthly');
      dom.goalTargetMonthGroup.classList.toggle('hidden', plan.mode !== 'date');
      dom.goalTargetLabel.textContent = plan.mode === 'date' ? 'Target amount' : 'Target (optional)';
      dom.goalStartNowGroup.classList.toggle('hidden', !isNew || plan.mode === 'none');

      let hint = '';
      if (plan.mode === 'date' && plan.targetAmount > 0 && plan.targetMonth) {
        const now = currentMonthKey();
        const start = isNew && !dom.goalStartNowToggle.checked ? shiftMonthKey(now, 1) : now;
        const amount = getPotPlanAmount(plan, start, num(dom.goalSavedAmountInput));
        hint = plan.targetMonth < start
          ? 'Pick a later month'
          : `About ${formatMoney(amount)} a month until ${formatMonthLabel(plan.targetMonth)}`;
      } else if (plan.mode === 'monthly') {
        hint = 'Set aside at the start of each month, before you can spend it.';
      }
      dom.goalPlanHint.textContent = hint;
    }

    dom.goalColorPickerRow.addEventListener('click', (e) => {
      const btn = e.target.closest('.color-opt');
      if (btn) setActiveColor(btn.getAttribute('data-color'));
    });
    dom.goalIconPickerRow.addEventListener('click', (e) => {
      const btn = e.target.closest('.icon-opt');
      if (btn) setActiveIcon(btn.getAttribute('data-icon'));
    });
    dom.goalPresetChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-preset]');
      if (!chip) return;
      triggerHaptic(12);
      const t = TEMPLATES[chip.getAttribute('data-preset')];
      dom.goalNameInput.value = t.name;
      dom.goalAccountInput.value = t.account;
      setActiveColor(t.color);
      setActiveIcon(t.icon);
    });
    dom.savingsGoalModal.addEventListener('input', updateFormUi);
    dom.savingsGoalModal.addEventListener('change', updateFormUi);

    function openPotModal(pot = null) {
      triggerHaptic(15);
      const p = pot || createPot({ name: '', mode: 'monthly', isDefault: state.savingsGoals.length === 0 });
      dom.editingGoalId.value = pot ? pot.id : '';
      dom.savingsGoalModalTitle.textContent = pot ? 'Edit pot' : 'New pot';
      dom.goalPresetGroup.classList.toggle('hidden', !!pot);
      dom.deletePotBtn.classList.toggle('hidden', !pot);
      dom.goalNameInput.value = p.name;
      dom.goalAccountInput.value = p.account;
      dom.goalSavedLabel.textContent = pot ? 'In this pot' : 'Already saved';
      dom.goalSavedAmountInput.value = p.savedAmount || (pot ? 0 : '');
      dom.goalModeSelect.value = p.mode;
      dom.goalMonthlyContributionInput.value = p.monthlyContribution || '';
      dom.goalTargetAmountInput.value = p.targetAmount || '';
      dom.goalTargetMonthInput.value = p.targetMonth !== 'all' ? p.targetMonth : '';
      dom.goalStartNowToggle.checked = true;
      dom.goalDefaultToggle.checked = p.isDefault;
      setActiveColor(p.color);
      setActiveIcon(p.icon);
      updateFormUi();
      dom.savingsGoalModal.classList.remove('hidden');
      if (!pot) dom.goalNameInput.focus();
    }

    function savePot() {
      const plan = readPlan();
      const name = dom.goalNameInput.value.trim();
      const fail = (msg, input) => {
        showToast('Almost there', msg, 'info');
        input.focus();
      };
      const now = currentMonthKey();
      const existing = editingPot();
      const startNow = !!existing || dom.goalStartNowToggle.checked;

      if (!name) return fail('Give the pot a name', dom.goalNameInput);
      if (plan.mode === 'monthly' && plan.monthlyContribution <= 0) {
        return fail('Enter a monthly amount', dom.goalMonthlyContributionInput);
      }
      if (plan.mode === 'date') {
        if (plan.targetAmount <= 0) return fail('Enter a target amount', dom.goalTargetAmountInput);
        const planUnchanged = existing && existing.targetMonth === plan.targetMonth;
        const earliest = startNow ? now : shiftMonthKey(now, 1);
        if (!/^\d{4}-\d{2}$/.test(plan.targetMonth) || (!planUnchanged && plan.targetMonth < earliest)) {
          return fail('Pick a target month that has not passed', dom.goalTargetMonthInput);
        }
      }

      const undo = snapshotSavings();
      const balance = num(dom.goalSavedAmountInput);
      const fields = {
        name,
        account: dom.goalAccountInput.value.trim() || DEFAULT_POT_ACCOUNT,
        color: state.newGoalColor || '#10B981',
        icon: state.newGoalIcon || 'dollar'
      };

      let pot = existing;
      if (pot) {
        const planChanged = ['mode', 'targetAmount', 'targetMonth', 'monthlyContribution']
          .some(k => pot[k] !== plan[k]);
        // Typing a new balance corrects the record; it is not this month's money
        const previousMode = pot.mode;
        const correction = roundCents(balance - pot.savedAmount);
        Object.assign(pot, fields, plan);
        pot.savedAmount = balance;
        pot.movedAmount = roundCents((pot.movedAmount || 0) + correction);
        // A pot told to start next month stays untouched this month
        const waiting = previousMode !== 'none' && pot.plannedMonth === now &&
          !pot.entries.some(e => e.kind === 'plan' && e.month === now);
        if (planChanged && !waiting) applyPotPlan(pot, now);
        else updatePotCompleted(pot);
      } else {
        pot = createPot({ ...fields, ...plan, savedAmount: balance, movedAmount: balance });
        updatePotCompleted(pot);
        state.savingsGoals.push(pot);
        if (startNow) applyPotPlan(pot, now);
        else pot.plannedMonth = now;
      }

      if (dom.goalDefaultToggle.checked) setDefaultPot(pot);
      else pot.isDefault = false;
      ensureDefaultPot();

      triggerHaptic(15);
      dom.savingsGoalModal.classList.add('hidden');
      refreshSavings();
      showToast(existing ? 'Pot updated' : 'Pot created', name, 'check', { label: 'Undo', onClick: undo });
    }

    dom.openAddGoalBtn.addEventListener('click', () => openPotModal());
    dom.emptyAddGoalBtn.addEventListener('click', () => openPotModal());
    dom.saveSavingsGoalBtn.addEventListener('click', savePot);

    // Pot cards
    dom.savingsGoalsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const pot = state.savingsGoals.find(g => g.id === btn.getAttribute('data-goal-id'));
      if (!pot) return;
      const action = btn.getAttribute('data-action');
      if (action === 'contribute') openContributeModal(pot);
      else if (action === 'edit') openPotModal(pot);
    });

    dom.deletePotBtn.addEventListener('click', () => {
      const pot = editingPot();
      if (!pot) return;
      triggerHaptic(20);
      const undo = snapshotSavings();
      state.savingsGoals = state.savingsGoals.filter(p => p !== pot);
      ensureDefaultPot();
      dom.savingsGoalModal.classList.add('hidden');
      refreshSavings();
      showToast('Pot deleted', `${pot.name} is no longer tracked`, 'trash', { label: 'Undo', onClick: undo });
    });

    // "I moved it"
    dom.savingsMoveList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-move-account]');
      if (!btn) return;
      triggerHaptic(15);
      const undo = snapshotSavings();
      const account = btn.getAttribute('data-move-account');
      state.savingsGoals
        .filter(p => (p.account || DEFAULT_POT_ACCOUNT) === account)
        .forEach(p => { p.movedAmount = p.savedAmount; });
      refreshSavings();
      showToast('Marked as moved', `${account} is up to date`, 'check', { label: 'Undo', onClick: undo });
    });

    // Add or take out
    const ENTRY_LABELS = { plan: 'Monthly amount', add: 'Added', out: 'Taken out', leftover: 'Unspent money', spend: 'Paid' };

    function describePotEntry(entry) {
      const tx = entry.kind === 'spend' && state.transactions.find(t => t.id === entry.txId);
      return tx ? `Paid ${escapeHtml(tx.note || tx.category)}` : (ENTRY_LABELS[entry.kind] || 'Change');
    }

    function openContributeModal(pot) {
      triggerHaptic(15);
      state.contributingGoalId = pot.id;
      const left = roundCents(getMonthBudgetModel().remaining);
      dom.contributeGoalName.textContent = pot.name;
      dom.contributeCurrentSaved.textContent = formatMoney(pot.savedAmount);
      dom.contributeHint.textContent = `You have ${formatMoney(left)} left to spend this month. Adding lowers it, taking out raises it.`;
      dom.contributeAmountInput.value = '';
      dom.contributeSurplusChip.textContent = `All ${formatMoney(left)}`;
      dom.contributeSurplusChip.setAttribute('data-set', left);
      dom.contributeSurplusChip.classList.toggle('hidden', left <= 0);

      const recent = pot.entries.slice(-5).reverse();
      dom.potEntriesList.innerHTML = recent.map(en => `
        <div class="pot-entry">
          <span>${describePotEntry(en)}, ${formatDateFriendly(en.date)}</span>
          <span>${en.amount < 0 ? '-' : '+'}${formatMoney(en.amount)}</span>
        </div>`).join('');
      dom.potEntriesGroup.classList.toggle('hidden', recent.length === 0);

      dom.goalContributeModal.classList.remove('hidden');
      dom.contributeAmountInput.focus();
    }

    dom.goalContributeModal.querySelectorAll('.contribute-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        triggerHaptic(12);
        const current = parseFloat(dom.contributeAmountInput.value) || 0;
        const value = chip.hasAttribute('data-set')
          ? parseFloat(chip.getAttribute('data-set'))
          : current + parseFloat(chip.getAttribute('data-add'));
        dom.contributeAmountInput.value = value.toFixed(2);
      });
    });

    function changePotBalance(isAdd) {
      const pot = state.savingsGoals.find(g => g.id === state.contributingGoalId);
      if (!pot) return;
      const amount = num(dom.contributeAmountInput);
      if (amount <= 0 || (!isAdd && amount > pot.savedAmount)) {
        triggerHaptic(20);
        showToast('Check the amount', amount <= 0 ? 'Enter an amount above 0' : `This pot has ${formatMoney(pot.savedAmount)}`, 'info');
        dom.contributeAmountInput.focus();
        return;
      }
      triggerHaptic(15);
      const undo = snapshotSavings();
      addPotEntry(pot, isAdd ? amount : -amount, isAdd ? 'add' : 'out');
      dom.goalContributeModal.classList.add('hidden');
      refreshSavings();
      showToast(isAdd ? 'Added to pot' : 'Taken out', `${formatMoney(amount)} ${isAdd ? 'to' : 'from'} ${pot.name}`, 'check', { label: 'Undo', onClick: undo });
    }

    dom.submitGoalProgressBtn.addEventListener('click', () => changePotBalance(true));
    dom.subtractGoalProgressBtn.addEventListener('click', () => changePotBalance(false));

    // Month close and carry-over
    dom.monthCloseCard.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-close-action]');
      if (btn) handleMonthCloseAction(btn.getAttribute('data-close-action'));
    });
    dom.budgetWaterfall.addEventListener('click', (e) => {
      if (e.target.closest('[data-remove-carry]')) dismissCarryover();
    });

    // Reminder on the Speed Add screen
    dom.savingsNotice.addEventListener('click', () => {
      triggerHaptic(12);
      switchView('view-savings');
    });

  }

  // ============================================================================
  // SETTINGS & CATEGORY BUDGET LIMITS LIST
  // ============================================================================
  function describeBudget(cat, metrics) {
    const spent = metrics.categoryTotalsById[cat.id] || metrics.categoryTotals[cat.name] || 0;
    const held = metrics.reservedBreakdown.find(r => r.id === cat.id);
    if (held) return `${formatMoney(spent)} spent, ${formatMoney(held.leftover)} still set aside`;
    return `${formatMoney(spent)} spent this month`;
  }

  // Keeps the open sheet's figures live without rebuilding its inputs
  function renderBudgetSheetTotals(metrics) {
    dom.budgetsLeft.textContent = `${metrics.availableRaw < -0.004 ? '-' : ''}${formatMoney(metrics.availableRaw)}`;
    dom.budgetsBills.textContent = formatMoney(metrics.unpostedRecurringExpenses);
    dom.budgetsPots.textContent = `${metrics.savingsReserved < 0 ? '-' : ''}${formatMoney(metrics.savingsReserved)}`;
    dom.categoryLimitsEditorList.querySelectorAll('[data-budget-note]').forEach(el => {
      const cat = state.categories.find(c => c.id === el.dataset.budgetNote);
      if (cat) el.textContent = describeBudget(cat, metrics);
    });
  }

  function renderCategoryLimitsEditor() {
    dom.categoryLimitsEditorList.innerHTML = state.categories.map(cat => `
      <div class="budget-row">
        <div class="budget-line">
          <span class="bubble" style="--c: ${cat.color}">${getIconSvg(cat.icon || 'tag')}</span>
          <span class="row-text"><strong>${escapeHtml(cat.name)}</strong><small data-budget-note="${escapeHtml(cat.id)}"></small></span>
          <label class="amount"><span>${escapeHtml(state.settings.currency)}</span>
            <input type="number" data-budget-for="${escapeHtml(cat.id)}" value="${cat.budgetLimit || 0}" min="0" step="0.01" inputmode="decimal" aria-label="${escapeHtml(cat.name)} monthly budget">
          </label>
        </div>
        <label class="toggle-row"><span>Always set aside</span>
          <input type="checkbox" class="switch" data-hold-for="${escapeHtml(cat.id)}" ${isCategoryReserved(cat) ? 'checked' : ''} aria-label="Always set aside ${escapeHtml(cat.name)}">
        </label>
      </div>
    `).join('');
    renderBudgetSheetTotals(getMonthBudgetModel());
  }

  function setupBudgetSheet() {
    document.querySelectorAll('[data-open-budgets]').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerHaptic(14);
        renderCategoryLimitsEditor();
        dom.budgetsModal.classList.remove('hidden');
      });
    });
    dom.budgetsModal.addEventListener('click', (e) => {
      const link = e.target.closest('[data-goto]');
      if (!link) return;
      dom.budgetsModal.classList.add('hidden');
      switchView(link.dataset.goto);
    });

    const refresh = () => {
      renderGlanceBar();
      renderAnalytics();
      scheduleSettingsPushToSheets(30);
    };
    dom.categoryLimitsEditorList.addEventListener('input', (e) => {
      const cat = state.categories.find(c => c.id === e.target.dataset.budgetFor);
      if (!cat) return;
      cat.budgetLimit = Math.max(0, parseFloat(e.target.value) || 0);
      saveCategories();
      refresh();
    });
    dom.categoryLimitsEditorList.addEventListener('change', (e) => {
      const id = e.target.dataset.holdFor;
      if (!id) return;
      triggerHaptic(12);
      const held = state.categories.filter(isCategoryReserved).map(c => c.id).filter(c => c !== id);
      if (e.target.checked) held.push(id);
      state.settings.reservedCategoryIds = held;
      state.settings.reservedExact = true;
      saveSettings();
      refresh();
    });
  }

  function loadSettingsIntoDom() {
    if (dom.monthlyIncomeInput) {
      dom.monthlyIncomeInput.value = state.settings.expectedIncome;
    }
    if (dom.currencySelect) {
      dom.currencySelect.value = state.settings.currency;
    }
    if (dom.currencySymbol) {
      dom.currencySymbol.textContent = state.entryMode === 'income' ? '+' + state.settings.currency : state.settings.currency;
    }
    if (dom.hapticsToggle) {
      dom.hapticsToggle.checked = state.settings.haptics !== false;
    }
    if (dom.autoRollOverspendToggle) {
      dom.autoRollOverspendToggle.checked = state.settings.autoRollOverspend !== false;
    }
    if (dom.sheetsWebhookInput) {
      dom.sheetsWebhookInput.value = state.settings.sheetsUrl || '';
    }

    renderCategoryLimitsEditor();
    renderGlanceBar();
    updatePendingBadge();
    updateSyncStatusBadge(state.settings.sheetsUrl ? 'online' : 'local');
    updateSettingsSyncStatusUI(0);
  }

  function saveGeneralSettings(showNotification = true, syncDelaySeconds = 30) {
    if (showNotification) triggerHaptic(15);
    const incomeVal = parseFloat(dom.monthlyIncomeInput.value);
    if (!isNaN(incomeVal) && incomeVal >= 0) {
      state.settings.expectedIncome = incomeVal;
    }

    state.settings.currency = dom.currencySelect.value;
    state.settings.haptics = dom.hapticsToggle.checked;
    if (dom.autoRollOverspendToggle) {
      state.settings.autoRollOverspend = dom.autoRollOverspendToggle.checked;
    }
    dom.currencySymbol.textContent = state.entryMode === 'income' ? '+' + state.settings.currency : state.settings.currency;

    saveSettings();
    renderGlanceBar();
    renderAnalytics();
    renderHistoryFeed();
    renderCategoryLimitsEditor();

    if (syncDelaySeconds > 0) {
      scheduleSettingsPushToSheets(syncDelaySeconds);
    } else {
      flushPendingSettingsSync();
    }

    if (showNotification) {
      showToast('Settings saved', 'Your sheet will update too', 'settings');
    }
  }

  // Version of google-sheets-script.js this app expects. Bump both together.
  const SHEET_SCRIPT_VERSION = 'v6';
  const SHEET_URL_PATTERN = /^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/;
  const HOSTED_APP_URL = 'https://novelben.github.io/budgie/';

  // Ask the script to identify itself. Rejects if the link is not a working Budgie script.
  async function readSheetScript(url) {
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), 20000);
    try {
      const response = await fetch(url, { signal: abort.signal });
      const data = await response.json();
      if (!/budgie/i.test(data.service || '')) throw new Error('Not a Budgie script');
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  async function connectSheet(rawUrl) {
    const url = (rawUrl || '').trim();
    if (!SHEET_URL_PATTERN.test(url)) {
      showCallout('That isn\'t a web app link. It should start with https://script.google.com and end in /exec.', 'error');
      return false;
    }
    if (!navigator.onLine) {
      showCallout('You\'re offline. Try again when you have a connection.', 'error');
      return false;
    }
    showCallout('Checking the link…', 'success');
    let script;
    try {
      script = await readSheetScript(url);
    } catch (err) {
      showCallout('That link didn\'t answer. In Google, check that access is set to Anyone, then copy the link again.', 'error');
      return false;
    }
    state.settings.sheetsUrl = url;
    saveSettings();
    dom.sheetsWebhookInput.value = url;
    updateSyncStatusBadge('online');
    await pullSettingsFromSheets(false);
    flushPendingSettingsSync();
    dom.sheetsSetup.open = false;
    showCallout('Connected. New transactions will appear in your sheet.', 'success');
    paintSheetsCard(script.version);
    return true;
  }

  function paintSheetsCard(version) {
    const connected = !!state.settings.sheetsUrl;
    dom.sheetsConnected.classList.toggle('hidden', !connected);
    dom.sheetsIntro.classList.toggle('hidden', connected);
    dom.disconnectSheetBtn.classList.toggle('hidden', !connected);
    dom.sheetsSetupSummary.textContent = connected ? 'Update the script or change the link' : 'Set it up';
    if (!version) dom.sheetScriptStatus.textContent = 'Connected';
    else if (version === SHEET_SCRIPT_VERSION) dom.sheetScriptStatus.textContent = 'Connected. Your script is up to date.';
    else dom.sheetScriptStatus.textContent = 'Connected. A newer script is available below.';
  }

  async function refreshSheetsCard() {
    paintSheetsCard();
    const url = state.settings.sheetsUrl;
    if (!url || !navigator.onLine) return;
    try {
      const script = await readSheetScript(url);
      if (state.settings.sheetsUrl === url) paintSheetsCard(script.version || 'unknown');
    } catch (err) {
      if (state.settings.sheetsUrl === url) dom.sheetScriptStatus.textContent = 'Connected, but your sheet isn\'t answering right now.';
    }
  }

  async function shareSheetSetup() {
    const local = ['localhost', '127.0.0.1'].includes(location.hostname);
    const base = local ? HOSTED_APP_URL : location.origin + location.pathname;
    const link = `${base}#sheet=${encodeURIComponent(state.settings.sheetsUrl)}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Budgie setup link', url: link });
      } else {
        await navigator.clipboard.writeText(link);
      }
      showCallout('Open the link on your other device to connect it. Keep it private: anyone with it can write to your sheet.', 'success');
    } catch (err) {
      if (err.name !== 'AbortError') showCallout('Couldn\'t copy the setup link.', 'error');
    }
  }

  // A setup link from another device: always ask before sending data anywhere new
  async function acceptSetupLink() {
    const match = location.hash.match(/^#sheet=(.+)$/);
    if (!match) return;
    history.replaceState(null, '', location.pathname + location.search);
    let url = '';
    try { url = decodeURIComponent(match[1]); } catch (err) { return; }
    if (!SHEET_URL_PATTERN.test(url) || url === state.settings.sheetsUrl) return;
    const ok = window.confirm('Connect Budgie to the Google Sheet in this link? Your transactions will be sent there. Only continue if you made this link yourself.');
    if (!ok) return;
    switchView('view-settings');
    dom.sheetsCard.scrollIntoView({ block: 'nearest' });
    await connectSheet(url);
  }

  function setupSheets() {
    dom.saveSheetUrlBtn.addEventListener('click', () => {
      triggerHaptic(15);
      connectSheet(dom.sheetsWebhookInput.value);
    });
    dom.pasteSheetUrlBtn.addEventListener('click', async () => {
      triggerHaptic(15);
      try {
        const text = await navigator.clipboard.readText();
        dom.sheetsWebhookInput.value = text.trim();
        connectSheet(text);
      } catch (err) {
        showCallout('Budgie can\'t read your clipboard here. Paste the link into the box below.', 'error');
        dom.sheetsWebhookInput.focus();
      }
    });
    dom.syncPendingBtn.addEventListener('click', () => {
      triggerHaptic(15);
      flushPendingSettingsSync();
      processSyncQueue();
    });
    dom.shareSetupBtn.addEventListener('click', shareSheetSetup);
    dom.disconnectSheetBtn.addEventListener('click', () => {
      triggerHaptic(15);
      const previous = state.settings.sheetsUrl;
      const set = (url) => {
        state.settings.sheetsUrl = url;
        saveSettings();
        dom.sheetsWebhookInput.value = url;
        dom.sheetsStatusMsg.classList.add('hidden');
        updateSyncStatusBadge(url ? 'online' : 'local');
        refreshSheetsCard();
      };
      set('');
      showToast('Disconnected', 'Your sheet keeps everything already in it', 'cloud', { label: 'Undo', onClick: () => set(previous) });
    });
    window.addEventListener('hashchange', acceptSetupLink);
    acceptSetupLink();
  }

  function showCallout(msg, type) {
    dom.sheetsStatusMsg.textContent = msg;
    dom.sheetsStatusMsg.className = `callout ${type}`;
    dom.sheetsStatusMsg.classList.remove('hidden');
  }

  // ============================================================================
  // CUSTOM CATEGORY MODAL (EASILY ADD CATEGORIES LATER)
  // ============================================================================
  function openCategoryModal() {
    triggerHaptic(15);
    dom.categoryModal.classList.remove('hidden');
    dom.newCategoryName.focus();
  }

  function setupCategoryModal() {
    dom.openAddCategoryFromSettingsBtn.addEventListener('click', openCategoryModal);

    dom.iconPickerRow.querySelectorAll('.icon-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerHaptic(12);
        dom.iconPickerRow.querySelectorAll('.icon-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.newCategoryIcon = btn.getAttribute('data-icon');
      });
    });

    dom.colorPickerRow.querySelectorAll('.color-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerHaptic(12);
        dom.colorPickerRow.querySelectorAll('.color-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.newCategoryColor = btn.getAttribute('data-color');
      });
    });

    dom.saveCustomCategoryBtn.addEventListener('click', () => {
      const name = dom.newCategoryName.value.trim();
      if (!name) {
        showToast('Almost there', 'Give the category a name', 'info');
        dom.newCategoryName.focus();
        return;
      }

      const budgetLimit = Math.max(0, parseFloat(dom.newCategoryBudget.value) || 0);

      triggerHaptic(20);
      const newCat = {
        id: 'cat_' + Date.now(),
        name: name,
        icon: state.newCategoryIcon || 'tag',
        color: state.newCategoryColor || '#84CC16',
        budgetLimit: budgetLimit
      };

      state.categories.push(newCat);
      saveCategories();

      state.selectedCategoryId = newCat.id;
      renderCategoryGrid();
      renderCategoryFilterPills();
      renderCategoryLimitsEditor();

      dom.categoryModal.classList.add('hidden');
      dom.newCategoryName.value = '';

      showToast('Category Added', `${newCat.name}, ${formatMoney(budgetLimit)} a month`, 'tag');
    });
  }

  // ============================================================================
  // RECURRING BILLS & SUBSCRIPTIONS ENGINE
  // ============================================================================
  // Day of the month a rule is meant to fall on. Remembered separately from
  // nextDueDate so a bill due on the 31st returns to the 31st after February.
  function getRuleDueDay(rule) {
    return rule.dueDay || parseInt(String(rule.nextDueDate || '').slice(8, 10), 10) || null;
  }

  function advanceRule(rule) {
    rule.dueDay = getRuleDueDay(rule);
    rule.nextDueDate = getNextOccurrence(rule.nextDueDate, rule.frequency, rule.dueDay);
  }

  function getNextOccurrence(fromDateStr, frequency, targetDay = null) {
    if (!fromDateStr) fromDateStr = localDateStr();
    const parts = fromDateStr.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);

    if (frequency === 'weekly') {
      d.setDate(d.getDate() + 7);
    } else if (frequency === 'biweekly') {
      d.setDate(d.getDate() + 14);
    } else if (frequency === 'semimonthly') {
      const curDay = d.getDate();
      if (curDay < 15) {
        d.setDate(15);
      } else {
        d.setMonth(d.getMonth() + 1, 1);
      }
    } else {
      // Monthly and yearly: keep the intended day, clamped to shorter months
      const monthsAhead = frequency === 'yearly' ? 12 : 1;
      const day = Math.max(1, targetDay || parts[2]);
      const lastDay = new Date(parts[0], parts[1] - 1 + monthsAhead + 1, 0).getDate();
      return localDateStr(new Date(parts[0], parts[1] - 1 + monthsAhead, Math.min(day, lastDay)));
    }

    return localDateStr(d);
  }

  function formatFrequency(freq) {
    switch (freq) {
      case 'weekly': return 'Weekly';
      case 'biweekly': return 'Every 2 weeks';
      case 'semimonthly': return '1st and 15th';
      case 'yearly': return 'Yearly';
      case 'monthly':
      default: return 'Monthly';
    }
  }

  function formatDateFriendly(dateStr) {
    if (!dateStr) return 'N/A';
    const now = new Date();
    const todayStr = localDateStr(now);
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const tomorrowStr = localDateStr(tomorrow);
    if (dateStr === todayStr) return 'Today';
    if (dateStr === tomorrowStr) return 'Tomorrow';

    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString('default', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function checkAndProcessRecurring() {
    if (!state.recurringRules || state.recurringRules.length === 0) return 0;
    const todayStr = localDateStr();
    let postedCount = 0;

    state.recurringRules.forEach(rule => {
      if (!rule.active || !rule.autoPost) return;

      if (!rule.nextDueDate) {
        rule.nextDueDate = todayStr;
      }

      let safetyLimit = 0;
      while (rule.nextDueDate <= todayStr && safetyLimit < 52) {
        safetyLimit++;
        const tx = {
          id: 'tx_rec_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
          type: rule.type || 'expense',
          amount: parseFloat(rule.amount.toFixed(2)),
          category: rule.category,
          categoryId: rule.categoryId,
          note: `${rule.title} (Recurring)`,
          method: 'Auto',
          date: rule.nextDueDate,
          dateStr: rule.nextDueDate,
          timeStr: '00:00:00',
          createdAt: new Date().toISOString(),
          synced: false
        };

        state.transactions.unshift(tx);
        enqueueForSheetSync(tx);

        rule.lastPostedDate = rule.nextDueDate;
        advanceRule(rule);
        postedCount++;
      }
    });

    if (postedCount > 0) {
      saveTransactions();
      saveRecurringRules();
      renderGlanceBar();
      renderHistoryFeed();
      renderAnalytics();
      renderRecurringList();
      renderRecurringSummary();
      showToast('Recurring items added', `${postedCount} added to History`, 'bills');
    }

    return postedCount;
  }

  const SUBSCRIPTION_NAMES = /netflix|spotify|hulu|disney|youtube|prime|apple|icloud|google|hbo|\bmax\b|paramount|peacock|audible|patreon|chatgpt|claude|adobe|dropbox|xbox|playstation|nintendo|gym|fitness|subscription|membership/i;

  function getRuleGroup(rule) {
    if (rule.type === 'income') return 'income';
    // Items made before subscriptions existed are sorted by name until edited
    return rule.group || (SUBSCRIPTION_NAMES.test(rule.title) ? 'subscription' : 'bill');
  }

  function renderRecurringList() {
    const rules = [...(state.recurringRules || [])]
      .sort((a, b) => (a.nextDueDate || '9999').localeCompare(b.nextDueDate || '9999'));
    dom.recurringSummaryCard.classList.toggle('hidden', rules.length === 0);

    if (rules.length === 0) {
      dom.recurringList.innerHTML = `
        <div class="empty">
          <h2>Nothing recurring yet</h2>
          <p>Add your rent, subscriptions and paycheck. Budgie adds them to History for you and keeps the money out of what's left to spend.</p>
        </div>`;
      return;
    }

    const groups = [
      ['Subscriptions', rules.filter(r => r.active && getRuleGroup(r) === 'subscription')],
      ['Bills', rules.filter(r => r.active && getRuleGroup(r) === 'bill')],
      ['Income', rules.filter(r => r.active && getRuleGroup(r) === 'income')],
      ['Paused', rules.filter(r => !r.active)]
    ];
    dom.recurringList.innerHTML = groups.filter(([, items]) => items.length > 0).map(([name, items]) => `
      <div class="rule-group">
        <div class="title-row">
          <h2 class="section-title">${name}</h2>
          ${name === 'Paused' ? '' : `<span>${formatMoney(items.reduce((s, r) => s + getMonthlyEquivalent(r), 0))} a month</span>`}
        </div>
        <div class="card list">${items.map(renderRecurringRow).join('')}</div>
      </div>
    `).join('');
  }

  function renderRecurringRow(rule) {
    const isIncome = rule.type === 'income';
    const cat = [...state.categories, ...state.incomeCategories].find(c => c.id === rule.categoryId) || { icon: 'repeat', color: '#8B5CF6' };
    const when = rule.active ? `next ${formatDateFriendly(rule.nextDueDate)}` : 'paused';
    return `
      <button type="button" class="row ${rule.active ? '' : 'is-paused'}" data-rule-id="${escapeHtml(rule.id)}">
        <span class="bubble" style="--c: ${cat.color}">${getIconSvg(cat.icon || 'repeat')}</span>
        <span class="row-text"><strong>${escapeHtml(rule.title)}</strong><small>${formatFrequency(rule.frequency)}, ${when}</small></span>
        <span class="row-end">
          <strong class="${isIncome ? 'pos' : ''}">${isIncome ? '+' : ''}${formatMoney(rule.amount)}</strong>
          ${rule.frequency === 'monthly' ? '' : `<small>${formatMoney(getMonthlyEquivalent(rule))} a month</small>`}
        </span>
      </button>`;
  }

  function skipNextOccurrence(ruleId) {
    const rule = state.recurringRules.find(r => r.id === ruleId);
    if (!rule || !rule.nextDueDate) return;
    const before = { nextDueDate: rule.nextDueDate, dueDay: rule.dueDay };
    const save = () => {
      saveRecurringRules();
      pushSettingsToSheets();
      refreshAfterRecurringChange();
    };
    advanceRule(rule);
    save();
    showToast('Skipped', `${rule.title}, next ${formatDateFriendly(rule.nextDueDate)}`, 'check', {
      label: 'Undo',
      onClick: () => {
        Object.assign(rule, before);
        save();
      }
    });
  }

  function postRecurringRuleNow(ruleId) {
    const rule = state.recurringRules.find(r => r.id === ruleId);
    if (!rule) return;

    const todayStr = localDateStr();
    const now = new Date();

    const tx = {
      id: 'tx_rec_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
      type: rule.type || 'expense',
      amount: parseFloat(rule.amount.toFixed(2)),
      category: rule.category,
      categoryId: rule.categoryId,
      note: `${rule.title} (Recurring)`,
      method: 'Auto',
      date: todayStr,
      dateStr: todayStr,
      timeStr: now.toTimeString().split(' ')[0],
      createdAt: now.toISOString(),
      synced: false
    };

    state.transactions.unshift(tx);
    saveTransactions();
    enqueueForSheetSync(tx);

    rule.lastPostedDate = todayStr;
    // Advance from the scheduled date, so paying early or late keeps the due day
    if (!rule.nextDueDate) rule.nextDueDate = todayStr;
    advanceRule(rule);
    saveRecurringRules();

    renderGlanceBar();
    renderHistoryFeed();
    renderAnalytics();
    renderRecurringList();
    renderRecurringSummary();

    showToast('Added to History', `${rule.title} (${state.settings.currency}${rule.amount.toFixed(2)})`, 'bills');
  }

  function refreshAfterRecurringChange() {
    renderRecurringList();
    renderRecurringSummary();
    renderGlanceBar();
    renderAnalytics();
  }

  function toggleRecurringRuleActive(ruleId) {
    const rule = state.recurringRules.find(r => r.id === ruleId);
    if (!rule) return;

    rule.active = !rule.active;
    if (rule.active && rule.nextDueDate) {
      // Skip dates missed while paused, so resuming does not back-fill payments
      const todayStr = localDateStr();
      while (rule.nextDueDate < todayStr) advanceRule(rule);
    }
    saveRecurringRules();
    pushSettingsToSheets();
    refreshAfterRecurringChange();

    showToast(
      rule.active ? 'Resumed' : 'Paused',
      rule.active ? `${rule.title}, next ${formatDateFriendly(rule.nextDueDate)}` : rule.title,
      'info'
    );
  }

  function deleteRecurringRule(ruleId) {
    const idx = state.recurringRules.findIndex(r => r.id === ruleId);
    if (idx === -1) return;

    const removed = state.recurringRules.splice(idx, 1)[0];
    saveRecurringRules();
    pushSettingsToSheets();
    refreshAfterRecurringChange();

    showToast('Removed', `Removed ${removed.title}`, 'trash', {
      label: 'Undo',
      onClick: () => {
        state.recurringRules.splice(idx, 0, removed);
        saveRecurringRules();
        pushSettingsToSheets();
        refreshAfterRecurringChange();
      }
    });
  }

  function setupRecurringManager() {
    const populateCategories = () => {
      if (!dom.newRecurCategory || !dom.newRecurType) return;
      const isIncome = dom.newRecurType.value === 'income';
      const catList = isIncome ? state.incomeCategories : state.categories;

      dom.newRecurCategory.innerHTML = catList.map(c => 
        `<option value="${c.id}">${escapeHtml(c.name)}</option>`
      ).join('');
    };

    const openModal = (ruleToEdit = null) => {
      triggerHaptic(15);
      populateCategories();

      if (ruleToEdit) {
        dom.recurringModalTitle.textContent = 'Edit recurring';
        dom.editingRecurId.value = ruleToEdit.id;
        dom.newRecurTitle.value = ruleToEdit.title;
        dom.newRecurAmount.value = ruleToEdit.amount;
        dom.newRecurType.value = { income: 'income', subscription: 'subscription', bill: 'expense' }[getRuleGroup(ruleToEdit)];
        populateCategories();
        dom.newRecurCategory.value = ruleToEdit.categoryId || '';
        dom.newRecurFrequency.value = ruleToEdit.frequency || 'monthly';
        dom.newRecurNextDate.value = ruleToEdit.nextDueDate || localDateStr();
        dom.newRecurAutoPost.checked = ruleToEdit.autoPost !== false;
      } else {
        dom.recurringModalTitle.textContent = 'New recurring';
        dom.editingRecurId.value = '';
        dom.newRecurTitle.value = '';
        dom.newRecurAmount.value = '';
        dom.newRecurType.value = 'subscription';
        populateCategories();
        dom.newRecurFrequency.value = 'monthly';
        dom.newRecurNextDate.value = localDateStr();
        dom.newRecurAutoPost.checked = true;
      }

      dom.recurQuickActions.classList.toggle('hidden', !ruleToEdit);
      dom.recurToggleLabel.textContent = ruleToEdit && !ruleToEdit.active ? 'Resume' : 'Pause';
      dom.recurringModal.classList.remove('hidden');
      if (!ruleToEdit) dom.newRecurTitle.focus();
    };

    dom.recurringList.addEventListener('click', (e) => {
      const row = e.target.closest('[data-rule-id]');
      const rule = row && state.recurringRules.find(r => r.id === row.dataset.ruleId);
      if (rule) openModal(rule);
    });

    dom.recurQuickActions.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rule-action]');
      if (!btn) return;
      triggerHaptic(15);
      const id = dom.editingRecurId.value;
      dom.recurringModal.classList.add('hidden');
      ({
        post: postRecurringRuleNow,
        skip: skipNextOccurrence,
        toggle: toggleRecurringRuleActive,
        delete: deleteRecurringRule
      })[btn.dataset.ruleAction](id);
    });

    if (dom.openAddRecurringBtn) {
      dom.openAddRecurringBtn.addEventListener('click', () => openModal());
    }

    if (dom.newRecurType) {
      dom.newRecurType.addEventListener('change', populateCategories);
    }

    if (dom.saveRecurringRuleBtn) {
      dom.saveRecurringRuleBtn.addEventListener('click', () => {
        const title = dom.newRecurTitle.value.trim();
        const amount = parseFloat(dom.newRecurAmount.value);
        if (!title) {
          showToast('Almost there', 'Give it a name', 'info');
          dom.newRecurTitle.focus();
          return;
        }
        if (isNaN(amount) || amount <= 0) {
          showToast('Almost there', 'Enter an amount above 0', 'info');
          dom.newRecurAmount.focus();
          return;
        }

        const type = dom.newRecurType.value === 'income' ? 'income' : 'expense';
        const group = { income: 'income', subscription: 'subscription', expense: 'bill' }[dom.newRecurType.value];
        const catList = type === 'income' ? state.incomeCategories : state.categories;
        const categoryObj = catList.find(c => c.id === dom.newRecurCategory.value) || catList[0];
        const freq = dom.newRecurFrequency.value;
        const nextDate = dom.newRecurNextDate.value || localDateStr();
        const autoPost = dom.newRecurAutoPost.checked;

        triggerHaptic(20);

        const editId = dom.editingRecurId.value;
        if (editId) {
          const rule = state.recurringRules.find(r => r.id === editId);
          if (rule) {
            rule.title = title;
            rule.amount = parseFloat(amount.toFixed(2));
            rule.type = type;
            rule.group = group;
            if (!rule.dueDay || rule.nextDueDate !== nextDate || rule.frequency !== freq) {
              rule.dueDay = parseInt(nextDate.slice(8, 10), 10);
            }
            rule.category = categoryObj.name;
            rule.categoryId = categoryObj.id;
            rule.frequency = freq;
            rule.nextDueDate = nextDate;
            rule.autoPost = autoPost;
          }
        } else {
          const newRule = {
            id: 'rec_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
            title: title,
            amount: parseFloat(amount.toFixed(2)),
            type: type,
            group: group,
            category: categoryObj.name,
            categoryId: categoryObj.id,
            frequency: freq,
            nextDueDate: nextDate,
            dueDay: parseInt(nextDate.slice(8, 10), 10),
            autoPost: autoPost,
            active: true,
            lastPostedDate: null
          };
          state.recurringRules.push(newRule);
        }

        saveRecurringRules();
        pushSettingsToSheets();
        refreshAfterRecurringChange();
        checkAndProcessRecurring();

        dom.recurringModal.classList.add('hidden');
        showToast('Saved', `${title} (${state.settings.currency}${amount.toFixed(2)} ${formatFrequency(freq)})`, 'bills');
      });
    }

    // Handle Speed Add Recurring toggle and frequency change
    if (dom.expenseIsRecurringToggle) {
      dom.expenseIsRecurringToggle.addEventListener('change', () => {
        triggerHaptic(12);
        if (dom.expenseIsRecurringToggle.checked) {
          dom.recurOptionsRow.classList.remove('hidden');
        } else {
          dom.recurOptionsRow.classList.add('hidden');
        }
      });
    }

    if (dom.recurFrequencySelect) {
      dom.recurFrequencySelect.addEventListener('change', () => {
        if (dom.recurDayGroup) {
          if (dom.recurFrequencySelect.value === 'monthly') {
            dom.recurDayGroup.style.display = 'block';
          } else {
            dom.recurDayGroup.style.display = 'none';
          }
        }
      });
    }
  }

  // ============================================================================
  // CSV & JSON EXPORT / RESTORE
  // ============================================================================
  function exportToCsv() {
    triggerHaptic(15);
    if (state.transactions.length === 0) {
      showToast('Nothing to export', 'Add a transaction first', 'info');
      return;
    }

    const headers = ['Type', 'Date', 'Time', 'Amount', 'Category', 'Note', 'Method', 'ID', 'CreatedAt'];
    const rows = state.transactions.map(tx => [
      `"${tx.type || 'expense'}"`,
      `"${tx.date || ''}"`,
      `"${tx.timeStr || ''}"`,
      tx.amount,
      `"${(tx.category || '').replace(/"/g, '""')}"`,
      `"${(tx.note || '').replace(/"/g, '""')}"`,
      `"${(tx.method || '').replace(/"/g, '""')}"`,
      `"${tx.id}"`,
      `"${tx.createdAt || ''}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `budgie_expenses_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Export Complete', 'Spreadsheet downloaded', 'download');
  }

  function exportToJson() {
    triggerHaptic(15);
    const backupData = {
      version: 3,
      exportedAt: new Date().toISOString(),
      settings: state.settings,
      categories: state.categories,
      recurringRules: state.recurringRules,
      transactions: state.transactions,
      savingsGoals: state.savingsGoals || [],
      dismissedOverspends: state.dismissedOverspends,
      monthClose: state.monthClose
    };

    const jsonString = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `budgie_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Export Complete', 'Backup downloaded', 'download');
  }

  function restoreFromJson(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (Array.isArray(imported.transactions)) {
          state.transactions = imported.transactions;
          saveTransactions();
        }
        if (Array.isArray(imported.recurringRules)) {
          state.recurringRules = imported.recurringRules;
          saveRecurringRules();
        }
        if (Array.isArray(imported.dismissedOverspends)) {
          state.dismissedOverspends = imported.dismissedOverspends;
        }
        if (imported.monthClose) loadMonthClose(imported.monthClose);
        if (Array.isArray(imported.savingsGoals)) {
          state.savingsGoals = imported.savingsGoals;
          migrateSavingsGoals();
          ensureMonthlyPlans();
          saveDismissedOverspends();
          saveSavingsGoals();
        }
        if (Array.isArray(imported.categories)) {
          state.categories = imported.categories.map(c => {
            delete c.emoji;
            if (!c.icon) c.icon = 'tag';
            if (typeof c.budgetLimit === 'undefined') c.budgetLimit = 200;
            return c;
          });
          saveCategories();
        }
        if (imported.settings) {
          state.settings = { ...DEFAULT_SETTINGS, ...imported.settings };
          saveSettings();
        }

        renderCategoryGrid();
        renderCategoryFilterPills();
        renderGlanceBar();
        renderHistoryFeed();
        renderAnalytics();
        renderRecurringList();
        renderRecurringSummary();
        loadSettingsIntoDom();
        applyTheme();
        refreshSheetsCard();

        showToast('Backup restored', `Imported ${state.transactions.length} transactions`, 'check');
      } catch (err) {
        alert('That file isn\'t a Budgie backup.');
      }
    };
    reader.readAsText(file);
  }

  // ============================================================================
  // PWA & SERVICE WORKER SETUP
  // ============================================================================
  function setupPwa() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then((reg) => {
          console.log('Budgie ServiceWorker registered:', reg.scope);
        }).catch((err) => {
          console.warn('Budgie ServiceWorker registration error:', err);
        });
      });
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      dom.installPwaBtn.classList.remove('hidden');
    });

    dom.installPwaBtn.addEventListener('click', () => {
      triggerHaptic(15);
      if (state.deferredInstallPrompt) {
        state.deferredInstallPrompt.prompt();
        state.deferredInstallPrompt.userChoice.then((choiceResult) => {
          if (choiceResult.outcome === 'accepted') {
            dom.installPwaBtn.classList.add('hidden');
          }
          state.deferredInstallPrompt = null;
        });
      }
    });

    window.addEventListener('appinstalled', () => {
      dom.installPwaBtn.classList.add('hidden');
      showToast('Budgie Installed', 'Ready on your home screen', 'check');
    });
  }

  // ============================================================================
  // NAVIGATION (BOTTOM DOCK)
  // ============================================================================
  function setupNavigation() {
    dom.dockTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        triggerHaptic(14);
        const targetId = tab.getAttribute('data-target');
        switchView(targetId);
      });
    });

    dom.settingsBtn.addEventListener('click', () => {
      triggerHaptic(14);
      switchView('view-settings');
    });

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('action') === 'history') {
      switchView('view-history');
    }
  }

  function switchView(viewId) {
    state.activeView = viewId;
    ensureMonthlyPlans();
    updateTopMonthHeader();

    dom.dockTabs.forEach(tab => {
      if (tab.getAttribute('data-target') === viewId) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    dom.appViews.forEach(view => {
      if (view.id === viewId) {
        view.classList.add('active-view');
      } else {
        view.classList.remove('active-view');
      }
    });

    dom.settingsBtn.classList.toggle('active', viewId === 'view-settings');

    if (viewId === 'view-history') {
      renderHistoryFeed();
    } else if (viewId === 'view-recurring') {
      renderRecurringList();
      renderRecurringSummary();
    } else if (viewId === 'view-analytics' || viewId === 'view-savings') {
      renderAnalytics();
    } else if (viewId === 'view-settings') {
      refreshSheetsCard();
    } else if (viewId === 'view-add') {
      renderGlanceBar();
    }
    checkAndProcessRecurring();

    // Flush any pending settings sync when switching tabs
    flushPendingSettingsSync();

    // Reset view scroll position to top
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.scrollTop = 0;
    }
  }

  // ============================================================================
  // EVENT LISTENERS BINDING
  // ============================================================================
  function attachEventListeners() {
    // Mode Switch (Expense vs Income)
    dom.modeExpenseBtn.addEventListener('click', () => setEntryMode('expense'));
    dom.modeIncomeBtn.addEventListener('click', () => setEntryMode('income'));

    // Numpad input
    dom.numpad.querySelectorAll('.key-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        handleNumpadInput(key);
      });
    });

    // Preset chips
    renderPresetsRow([5, 10, 20, 50]);

    dom.submitExpenseBtn.addEventListener('click', saveCurrentExpense);
    dom.payFromSelect.addEventListener('change', renderPayFrom);

    dom.methodChips.querySelectorAll('.method-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        triggerHaptic(12);
        dom.methodChips.querySelectorAll('.method-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.selectedMethod = chip.getAttribute('data-method');
      });
    });

    dom.historySearchInput.addEventListener('input', (e) => {
      state.historySearchQuery = e.target.value;
      if (state.historySearchQuery) {
        dom.clearSearchBtn.classList.remove('hidden');
      } else {
        dom.clearSearchBtn.classList.add('hidden');
      }
      renderHistoryFeed();
    });

    dom.clearSearchBtn.addEventListener('click', () => {
      dom.historySearchInput.value = '';
      state.historySearchQuery = '';
      dom.clearSearchBtn.classList.add('hidden');
      renderHistoryFeed();
    });

    // Auto-save settings locally after 300ms, debounce Google Sheets sync by 30 seconds
    let autoSaveTimer = null;
    const triggerAutoSave = () => {
      clearTimeout(autoSaveTimer);
      autoSaveTimer = setTimeout(() => {
        saveGeneralSettings(false, 30);
      }, 300);
    };

    if (dom.monthlyIncomeInput) {
      dom.monthlyIncomeInput.addEventListener('input', triggerAutoSave);
    }
    dom.currencySelect.addEventListener('change', () => saveGeneralSettings(false, 30));
    dom.hapticsToggle.addEventListener('change', () => saveGeneralSettings(false, 30));
    if (dom.autoRollOverspendToggle) {
      dom.autoRollOverspendToggle.addEventListener('change', () => saveGeneralSettings(false, 30));
    }

    window.addEventListener('beforeunload', () => {
      flushPendingSettingsSync();
    });
    dom.exportCsvBtn.addEventListener('click', exportToCsv);
    dom.exportJsonBtn.addEventListener('click', exportToJson);
    dom.importJsonInput.addEventListener('change', restoreFromJson);

    function clearAllTransactionsAction() {
      state.transactions.forEach(tx => setPotPayment(tx, null));
      state.transactions = [];
      saveTransactions();
      sendClearAllSync();
      renderCategoryGrid();
      renderCategoryFilterPills();
      renderGlanceBar();
      renderHistoryFeed();
      renderAnalytics();
      renderCategoryLimitsEditor();
      showToast('All cleared', 'Every transaction was deleted', 'check');
    }

    // Two taps to clear, so it can't happen by accident
    let resetTimer = null;
    const setResetConfirming = (on) => {
      clearTimeout(resetTimer);
      dom.resetDataBtn.dataset.confirming = on ? '1' : '';
      dom.resetDataBtn.textContent = on ? 'Tap again to delete every transaction' : 'Clear all transactions';
      if (on) resetTimer = setTimeout(() => setResetConfirming(false), 4500);
    };
    dom.resetDataBtn.addEventListener('click', () => {
      triggerHaptic(20);
      const confirmed = dom.resetDataBtn.dataset.confirming === '1';
      setResetConfirming(!confirmed);
      if (confirmed) clearAllTransactionsAction();
    });

    if (dom.forceUpdateBtn) {
      dom.forceUpdateBtn.addEventListener('click', async () => {
        triggerHaptic(25);
        showToast('Updating Budgie', 'Loading the latest version', 'refresh');
        try {
          if ('serviceWorker' in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            for (let reg of regs) {
              await reg.unregister();
            }
          }
          if ('caches' in window) {
            const keys = await caches.keys();
            for (let k of keys) {
              await caches.delete(k);
            }
          }
        } catch (err) {
          console.warn('Error clearing caches:', err);
        }
        setTimeout(() => {
          window.location.reload(true);
        }, 500);
      });
    }

    dom.copyAppsScriptBtn.addEventListener('click', async () => {
      triggerHaptic(15);
      try {
        const response = await fetch('./google-sheets-script.js');
        const scriptCode = await response.text();
        await navigator.clipboard.writeText(scriptCode);
        showToast('Copied to Clipboard', 'Paste into Extensions > Apps Script in Sheets', 'check');
      } catch (err) {
        showToast('Couldn\'t copy the script', 'Check your connection and try again', 'info');
      }
    });

    dom.syncStatusBadge.addEventListener('click', () => {
      switchView('view-settings');
    });

    window.addEventListener('online', () => {
      showToast('Back online', 'Sending your changes to Google Sheets', 'cloud');
      processSyncQueue();
    });

    window.addEventListener('offline', () => {
      updateSyncStatusBadge('offline');
    });

    window.addEventListener('keydown', (e) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        return;
      }

      if (state.activeView === 'view-add' && !document.querySelector('.modal-backdrop:not(.hidden)')) {
        if (/^[0-9]$/.test(e.key) || e.key === '.') {
          handleNumpadInput(e.key);
        } else if (e.key === 'Backspace') {
          handleNumpadInput('backspace');
        } else if (e.key === 'Enter') {
          saveCurrentExpense();
        }
      }
    });
  }

  // ============================================================================
  // HELPER FUNCTIONS
  // ============================================================================
  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ============================================================================
  // INITIALIZATION ENTRY POINT
  // ============================================================================
  function init() {
    cacheDomElements();
    hydrateStaticUi();
    loadData();
    setupTheme();
    setupModals();
    ensureMonthlyPlans();

    dom.expenseDateInput.value = localDateStr();

    updateTopMonthHeader();
    renderCategoryGrid();
    renderCategoryFilterPills();
    renderGlanceBar();
    renderHistoryFeed();
    renderAnalytics();
    loadSettingsIntoDom();

    attachEventListeners();
    setupCategoryModal();
    setupBudgetSheet();
    setupRecurringManager();
    setupHistoryPeriodNav();
    setupInsightsPeriodNav();
    setupEditTransactionModal();
    setupSavingsGoalsManager();
    renderRecurringList();
    renderRecurringSummary();
    checkAndProcessRecurring();
    setupVoiceRecognition();
    setupNavigation();
    setupSheets();
    refreshSheetsCard();
    setupPwa();

    if (state.syncQueue.length > 0 && navigator.onLine && state.settings.sheetsUrl) {
      processSyncQueue();
    }

    if (state.settings.sheetsUrl && navigator.onLine) {
      pullSettingsFromSheets(false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.__budgie = { state, dom, renderAnalytics, getMonthBudgetModel };

})();
