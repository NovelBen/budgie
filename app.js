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
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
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

  function getAnalyticsMonthBounds() {
    const now = new Date();
    const newest = new Date(now.getFullYear(), now.getMonth(), 1);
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
    if (Array.isArray(stored) && stored.length > 0) {
      return stored.slice();
    }
    return DEFAULT_RESERVED_CATEGORY_IDS.slice();
  }

  function isCategoryReserved(cat) {
    if (!cat) return false;
    const ids = getReservedCategoryIds();
    if (ids.includes(cat.id)) return true;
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
    newCategoryColor: '#84CC16',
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
    dom.currentMonthYear = document.getElementById('currentMonthYear');
    dom.syncStatusBadge = document.getElementById('syncStatusBadge');
    dom.syncStatusText = document.getElementById('syncStatusText');
    dom.installPwaBtn = document.getElementById('installPwaBtn');
    
    // View 1: Add
    dom.modeExpenseBtn = document.getElementById('modeExpenseBtn');
    dom.modeIncomeBtn = document.getElementById('modeIncomeBtn');
    dom.amountDisplay = document.getElementById('amountDisplay');
    dom.amountDisplayContainer = dom.amountDisplay.parentElement;
    dom.currencySymbol = document.getElementById('currencySymbol');
    dom.glanceRemaining = document.getElementById('glanceRemaining');
    dom.glanceFill = document.getElementById('glanceFill');
    dom.glanceDailyAmount = document.getElementById('glanceDailyAmount');
    dom.voiceAddBtn = document.getElementById('voiceAddBtn');
    dom.voiceStatusHint = document.getElementById('voiceStatusHint');
    dom.quickPresetsRow = document.getElementById('quickPresetsRow');
    dom.clearAmountBtn = document.getElementById('clearAmountBtn');
    dom.categoryGrid = document.getElementById('categoryGrid');
    dom.manageCategoriesBtn = document.getElementById('manageCategoriesBtn');
    dom.expenseNoteInput = document.getElementById('expenseNoteInput');
    dom.expenseDateInput = document.getElementById('expenseDateInput');
    dom.methodChips = document.getElementById('methodChips');
    dom.numpad = document.getElementById('numpad');
    dom.submitExpenseBtn = document.getElementById('submitExpenseBtn');
    dom.submitBtnText = document.getElementById('submitBtnText');

    // View 2: History
    dom.historyCount = document.getElementById('historyCount');
    dom.historyTotalSpent = document.getElementById('historyTotalSpent');
    dom.historyTotalIncome = document.getElementById('historyTotalIncome');
    dom.historyTotalNet = document.getElementById('historyTotalNet');
    dom.historyPeriodBar = document.getElementById('historyPeriodBar');
    dom.historyPrevMonthBtn = document.getElementById('historyPrevMonthBtn');
    dom.historyNextMonthBtn = document.getElementById('historyNextMonthBtn');
    dom.historyPeriodLabelBtn = document.getElementById('historyPeriodLabelBtn');
    dom.historyAllTimeBtn = document.getElementById('historyAllTimeBtn');
    dom.historyEmptyTitle = document.getElementById('historyEmptyTitle');
    dom.historyEmptyDesc = document.getElementById('historyEmptyDesc');
    dom.toastActionBtn = document.getElementById('toastActionBtn');
    dom.historySearchInput = document.getElementById('historySearchInput');
    dom.clearSearchBtn = document.getElementById('clearSearchBtn');
    dom.categoryFilterPills = document.getElementById('categoryFilterPills');
    dom.transactionsFeed = document.getElementById('transactionsFeed');
    dom.historyEmptyState = document.getElementById('historyEmptyState');

    // View 3: Analytics
    dom.analyticsTotalIncome = document.getElementById('analyticsTotalIncome');
    dom.analyticsTotalExpense = document.getElementById('analyticsTotalExpense');
    dom.analyticsNetBalance = document.getElementById('analyticsNetBalance');
    dom.analyticsSpent = document.getElementById('analyticsSpent');
    dom.analyticsBudgetLimit = document.getElementById('analyticsBudgetLimit');
    dom.budgetPercentageBadge = document.getElementById('budgetPercentageBadge');
    dom.analyticsBudgetBar = document.getElementById('analyticsBudgetBar');
    dom.analyticsRemaining = document.getElementById('analyticsRemaining');
    dom.analyticsDailyPace = document.getElementById('analyticsDailyPace');
    dom.analyticsDaysLeft = document.getElementById('analyticsDaysLeft');
    dom.categoryBudgetMeters = document.getElementById('categoryBudgetMeters');
    dom.editBudgetsLinkBtn = document.getElementById('editBudgetsLinkBtn');
    dom.categoryDonutChart = document.getElementById('categoryDonutChart');
    dom.donutTotalAmount = document.getElementById('donutTotalAmount');
    dom.categoryBarsList = document.getElementById('categoryBarsList');
    dom.methodBreakdownRow = document.getElementById('methodBreakdownRow');

    // View 4: Settings
    dom.sheetsWebhookInput = document.getElementById('sheetsWebhookInput');
    dom.saveSheetUrlBtn = document.getElementById('saveSheetUrlBtn');
    dom.testSheetConnBtn = document.getElementById('testSheetConnBtn');
    dom.syncPendingBtn = document.getElementById('syncPendingBtn');
    dom.pendingCountBadge = document.getElementById('pendingCountBadge');
    dom.sheetsStatusMsg = document.getElementById('sheetsStatusMsg');
    dom.copyAppsScriptBtn = document.getElementById('copyAppsScriptBtn');
    dom.monthlyIncomeInput = document.getElementById('monthlyIncomeInput');
    dom.monthlyBudgetInput = document.getElementById('monthlyBudgetInput');
    dom.currencySelect = document.getElementById('currencySelect');
    dom.hapticsToggle = document.getElementById('hapticsToggle');
    dom.savePreferencesBtn = document.getElementById('savePreferencesBtn');
    dom.pushSettingsNowBtn = document.getElementById('pushSettingsNowBtn');
    dom.settingsSyncStatusText = document.getElementById('settingsSyncStatusText');
    dom.openAddCategoryFromSettingsBtn = document.getElementById('openAddCategoryFromSettingsBtn');
    dom.categoryLimitsEditorList = document.getElementById('categoryLimitsEditorList');
    dom.exportCsvBtn = document.getElementById('exportCsvBtn');
    dom.exportJsonBtn = document.getElementById('exportJsonBtn');
    dom.importJsonInput = document.getElementById('importJsonInput');
    dom.resetDataBtn = document.getElementById('resetDataBtn');
    dom.forceUpdateBtn = document.getElementById('forceUpdateBtn');

    // Navigation & Modals
    dom.dockTabs = document.querySelectorAll('.dock-tab');
    dom.appViews = document.querySelectorAll('.app-view');
    dom.toast = document.getElementById('toastNotification');
    dom.toastTitle = document.getElementById('toastTitle');
    dom.toastDesc = document.getElementById('toastDesc');
    dom.toastIcon = document.getElementById('toastIcon');

    // Category Modal
    dom.categoryModal = document.getElementById('categoryModal');
    dom.closeCategoryModalBtn = document.getElementById('closeCategoryModalBtn');
    dom.newCategoryName = document.getElementById('newCategoryName');
    dom.newCategoryBudget = document.getElementById('newCategoryBudget');
    dom.iconPickerRow = document.getElementById('iconPickerRow');
    dom.colorPickerRow = document.getElementById('colorPickerRow');
    dom.saveCustomCategoryBtn = document.getElementById('saveCustomCategoryBtn');

    // Recurring Bill Elements
    dom.expenseIsRecurringToggle = document.getElementById('expenseIsRecurringToggle');
    dom.recurOptionsRow = document.getElementById('recurOptionsRow');
    dom.recurFrequencySelect = document.getElementById('recurFrequencySelect');
    dom.recurDayInput = document.getElementById('recurDayInput');
    dom.recurDayGroup = document.getElementById('recurDayGroup');
    dom.recurringList = document.getElementById('recurringList');
    dom.openAddRecurringBtn = document.getElementById('openAddRecurringBtn');
    dom.recurringModal = document.getElementById('recurringModal');
    dom.recurringModalTitle = document.getElementById('recurringModalTitle');
    dom.closeRecurringModalBtn = document.getElementById('closeRecurringModalBtn');
    dom.newRecurTitle = document.getElementById('newRecurTitle');
    dom.newRecurAmount = document.getElementById('newRecurAmount');
    dom.newRecurType = document.getElementById('newRecurType');
    dom.newRecurCategory = document.getElementById('newRecurCategory');
    dom.newRecurFrequency = document.getElementById('newRecurFrequency');
    dom.newRecurNextDate = document.getElementById('newRecurNextDate');
    dom.recurFrequencyHint = document.getElementById('recurFrequencyHint');
    dom.newRecurAutoPost = document.getElementById('newRecurAutoPost');
    dom.editingRecurId = document.getElementById('editingRecurId');
    dom.saveRecurringRuleBtn = document.getElementById('saveRecurringRuleBtn');
    dom.analyticsRecurringTotal = document.getElementById('analyticsRecurringTotal');

    // History Sub-Tabs
    dom.subtabTransactions = document.getElementById('subtabTransactions');
    dom.subtabRecurring = document.getElementById('subtabRecurring');
    dom.historySubviewTransactions = document.getElementById('historySubviewTransactions');
    dom.historySubviewRecurring = document.getElementById('historySubviewRecurring');
    dom.recSummaryExpense = document.getElementById('recSummaryExpense');
    dom.recSummaryIncome = document.getElementById('recSummaryIncome');
    dom.recSummaryNet = document.getElementById('recSummaryNet');

    // Upcoming Bills & After-Bills Budget
    dom.upcomingBillsList = document.getElementById('upcomingBillsList');
    dom.upcomingBillsCount = document.getElementById('upcomingBillsCount');
    dom.analyticsAfterBills = document.getElementById('analyticsAfterBills');
    dom.analyticsTrueDailyPace = document.getElementById('analyticsTrueDailyPace');
    dom.analyticsIncomeHint = document.getElementById('analyticsIncomeHint');
    dom.analyticsCashflowCaption = document.getElementById('analyticsCashflowCaption');
    dom.analyticsIncomeLabel = document.getElementById('analyticsIncomeLabel');
    dom.analyticsBillsHeldRow = document.getElementById('analyticsBillsHeldRow');
    dom.analyticsSpendableCaption = document.getElementById('analyticsSpendableCaption');
    dom.analyticsDailyPaceLabel = document.getElementById('analyticsDailyPaceLabel');
    dom.analyticsDaysLeftLabel = document.getElementById('analyticsDaysLeftLabel');
    dom.analyticsDailyHint = document.getElementById('analyticsDailyHint');
    dom.analyticsPrevMonthBtn = document.getElementById('analyticsPrevMonthBtn');
    dom.analyticsNextMonthBtn = document.getElementById('analyticsNextMonthBtn');
    dom.analyticsPeriodLabelBtn = document.getElementById('analyticsPeriodLabelBtn');
    dom.analyticsAllTimeBtn = document.getElementById('analyticsAllTimeBtn');
    dom.viewAnalytics = document.getElementById('view-analytics');
    dom.budgetWaterfall = document.getElementById('budgetWaterfall');
    dom.paycheckIncomeHint = document.getElementById('paycheckIncomeHint');
    dom.derivedBudgetDisplay = document.getElementById('derivedBudgetDisplay');
    dom.goalMonthlyContributionGroup = document.getElementById('goalMonthlyContributionGroup');
    dom.goalMonthlyContributionInput = document.getElementById('goalMonthlyContributionInput');

    // Savings pots
    dom.monthCloseCard = document.getElementById('monthCloseCard');
    dom.savingsNotice = document.getElementById('savingsNotice');
    dom.savingsNoticeText = document.getElementById('savingsNoticeText');
    dom.savingsGoalsCard = document.getElementById('savingsGoalsCard');
    dom.openAddGoalBtn = document.getElementById('openAddGoalBtn');
    dom.emptyAddGoalBtn = document.getElementById('emptyAddGoalBtn');
    dom.savingsSummaryGrid = document.getElementById('savingsSummaryGrid');
    dom.savingsSavedTotal = document.getElementById('savingsSavedTotal');
    dom.savingsThisMonth = document.getElementById('savingsThisMonth');
    dom.savingsToMoveTotal = document.getElementById('savingsToMoveTotal');
    dom.savingsMoveList = document.getElementById('savingsMoveList');
    dom.savingsGoalsList = document.getElementById('savingsGoalsList');
    dom.savingsGoalsEmptyState = document.getElementById('savingsGoalsEmptyState');

    // Settings Toggle
    dom.autoRollOverspendToggle = document.getElementById('autoRollOverspendToggle');

    // Savings pot form
    dom.savingsGoalModal = document.getElementById('savingsGoalModal');
    dom.savingsGoalModalTitle = document.getElementById('savingsGoalModalTitle');
    dom.closeSavingsGoalModalBtn = document.getElementById('closeSavingsGoalModalBtn');
    dom.goalPresetGroup = document.getElementById('goalPresetGroup');
    dom.goalPresetChips = document.getElementById('goalPresetChips');
    dom.goalNameInput = document.getElementById('goalNameInput');
    dom.goalAccountInput = document.getElementById('goalAccountInput');
    dom.goalSavedLabel = document.getElementById('goalSavedLabel');
    dom.goalSavedAmountInput = document.getElementById('goalSavedAmountInput');
    dom.goalModeSelect = document.getElementById('goalModeSelect');
    dom.goalTargetLabel = document.getElementById('goalTargetLabel');
    dom.goalTargetAmountInput = document.getElementById('goalTargetAmountInput');
    dom.goalTargetMonthGroup = document.getElementById('goalTargetMonthGroup');
    dom.goalTargetMonthInput = document.getElementById('goalTargetMonthInput');
    dom.goalPlanHint = document.getElementById('goalPlanHint');
    dom.goalStartNowGroup = document.getElementById('goalStartNowGroup');
    dom.goalStartNowToggle = document.getElementById('goalStartNowToggle');
    dom.goalDefaultToggle = document.getElementById('goalDefaultToggle');
    dom.goalColorPickerRow = document.getElementById('goalColorPickerRow');
    dom.goalIconPickerRow = document.getElementById('goalIconPickerRow');
    dom.editingGoalId = document.getElementById('editingGoalId');
    dom.saveSavingsGoalBtn = document.getElementById('saveSavingsGoalBtn');

    // Add or take out
    dom.goalContributeModal = document.getElementById('goalContributeModal');
    dom.closeContributeModalBtn = document.getElementById('closeContributeModalBtn');
    dom.contributeGoalName = document.getElementById('contributeGoalName');
    dom.contributeCurrentSaved = document.getElementById('contributeCurrentSaved');
    dom.contributeHint = document.getElementById('contributeHint');
    dom.contributeAmountInput = document.getElementById('contributeAmountInput');
    dom.contributeSurplusChip = document.getElementById('contributeSurplusChip');
    dom.potEntriesGroup = document.getElementById('potEntriesGroup');
    dom.potEntriesList = document.getElementById('potEntriesList');
    dom.submitGoalProgressBtn = document.getElementById('submitGoalProgressBtn');
    dom.subtractGoalProgressBtn = document.getElementById('subtractGoalProgressBtn');

    // Edit Transaction Modal
    dom.editTxModal = document.getElementById('editTxModal');
    dom.closeEditTxModalBtn = document.getElementById('closeEditTxModalBtn');
    dom.editTxId = document.getElementById('editTxId');
    dom.editTxAmount = document.getElementById('editTxAmount');
    dom.editTxCategory = document.getElementById('editTxCategory');
    dom.editTxNote = document.getElementById('editTxNote');
    dom.editTxDate = document.getElementById('editTxDate');
    dom.editTxTypeChips = document.getElementById('editTxTypeChips');
    dom.editTxMethodChips = document.getElementById('editTxMethodChips');
    dom.saveEditTxBtn = document.getElementById('saveEditTxBtn');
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
  }

  function renderPresetsRow(presetValues) {
    let html = '';
    presetValues.forEach(val => {
      html += `<button type="button" class="preset-chip" data-add="${val}">+${val}</button>`;
    });
    html += `<button type="button" class="preset-chip clear-chip" id="clearAmountBtn">Clear</button>`;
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

    dom.amountDisplay.classList.remove('pulse-anim');
    void dom.amountDisplay.offsetWidth;
    dom.amountDisplay.classList.add('pulse-anim');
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
        <div class="cat-icon" style="color: ${cat.color};">${getIconSvg(cat.icon || 'tag')}</div>
        <span class="cat-name">${escapeHtml(cat.name)}</span>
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

    const actionText = isIncome ? 'Income Logged' : 'Expense Logged';
    const prefix = isIncome ? '+' : '-';
    showToast(
      actionText, 
      `${prefix}${state.settings.currency}${newTx.amount.toFixed(2)} (${categoryObj.name})`, 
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
      showToast('Voice Detected', `Heard: "${text}"`, 'mic');
    } else {
      showToast('Voice Entry', `Heard: "${text}" (Amount not recognized)`, 'info');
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
    if (!dom.settingsSyncStatusText) return;
    if (!state.settings.sheetsUrl) {
      dom.settingsSyncStatusText.innerHTML = 'Saved on device (Google Sheets sync not linked).';
      dom.settingsSyncStatusText.style.color = 'var(--text-muted)';
      return;
    }

    if (remainingSeconds > 0) {
      dom.settingsSyncStatusText.innerHTML = `Saved locally. Syncing to Google Sheet in <strong style="color:var(--primary-light);">${remainingSeconds}s</strong>... <button type="button" id="syncNowInlineBtn" style="background:none; border:none; color:var(--primary-light); text-decoration:underline; cursor:pointer; font-size:0.75rem; padding:0; margin-left:4px;">Sync Now</button>`;
      const inlineBtn = document.getElementById('syncNowInlineBtn');
      if (inlineBtn) {
        inlineBtn.onclick = (e) => {
          e.preventDefault();
          flushPendingSettingsSync();
        };
      }
    } else {
      dom.settingsSyncStatusText.innerHTML = `✓ Auto-saved on device &amp; synced to Google Sheet (Settings tab)`;
      dom.settingsSyncStatusText.style.color = 'var(--text-secondary)';
    }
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
          renderGlanceBar();
          renderAnalytics();
          renderHistoryFeed();
          renderCategoryLimitsEditor();
          showToast('Preferences Synced', 'Budget & income loaded from Google Sheet', 'cloud');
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
      showToast('Google Sheets Synced', 'Changes updated to your sheet', 'cloud');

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
      dom.syncStatusText.textContent = 'Local';
    }
  }

  function updatePendingBadge() {
    if (dom.pendingCountBadge) {
      dom.pendingCountBadge.textContent = state.syncQueue.length;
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
    let reservedSpent = 0;
    const categoryTotals = {};
    const categoryTotalsById = {};
    const methodTotals = {};
    const reservedSpentById = {};

    (state.transactions || []).forEach(tx => {
      const txDate = parseLocalDate(tx.date || tx.createdAt);
      if (txDate.getFullYear() !== year || txDate.getMonth() !== month) return;

      if (tx.type === 'income') {
        receivedIncome += tx.amount;
        return;
      }

      totalMonthSpent += tx.amount;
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
      }
    });

    const uncommitted = getUncommittedRecurringForMonth(year, month);
    const scheduledIncome = uncommitted.totalIncome;
    const unpostedRecurringExpenses = uncommitted.totalExpense;
    const expectedIncome = parseFloat(state.settings.expectedIncome) || 0;
    const projectedIncome = (isCurrentMonth || (opts && opts.useExpectedFloor))
      ? Math.max(receivedIncome + scheduledIncome, expectedIncome)
      : (receivedIncome + scheduledIncome);

    const savingsReserved = getSavingsReservedForMonth(monthKey);
    const carryover = getCarryover(monthKey);
    const isPastMonth = monthKey < currentMonthKey();

    const reservedBreakdown = [];
    let leftoverReserved = 0;
    (state.categories || []).forEach(cat => {
      if (!isCategoryReserved(cat)) return;
      const spent = (categoryTotalsById[cat.id] || categoryTotals[cat.name] || 0);
      const unpostedInCat = uncommitted.expenseByCategoryId[cat.id] || 0;
      const limit = cat.budgetLimit || 0;
      // Once a month is over, unspent gas and bill money is no longer held back
      const leftover = isPastMonth ? 0 : Math.max(0, limit - spent - unpostedInCat);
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

  function getMonthSpendMetrics() {
    return getMonthBudgetModel(new Date());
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

  function renderGlanceBar() {
    renderSavingsNotice();
    const metrics = getMonthBudgetModel();
    const sym = state.settings.currency;

    if (dom.glanceRemaining) {
      dom.glanceRemaining.textContent = `${sym}${metrics.remaining.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    if (dom.glanceFill) {
      dom.glanceFill.style.width = `${Math.min(100, metrics.percentSpent)}%`;
      if (metrics.percentSpent > 90 || metrics.availableRaw < 0) {
        dom.glanceFill.style.background = 'linear-gradient(90deg, #F43F5E, #E11D48)';
        if (dom.glanceRemaining) dom.glanceRemaining.style.color = '#F43F5E';
      } else if (metrics.percentSpent > 75) {
        dom.glanceFill.style.background = 'linear-gradient(90deg, #F59E0B, #D97706)';
        if (dom.glanceRemaining) dom.glanceRemaining.style.color = '#F59E0B';
      } else {
        dom.glanceFill.style.background = 'linear-gradient(90deg, #10B981, #34D399)';
        if (dom.glanceRemaining) dom.glanceRemaining.style.color = '#34D399';
      }
    }

    if (dom.glanceDailyAmount) {
      dom.glanceDailyAmount.textContent = `${sym}${metrics.dailySafeSpend.toFixed(2)}/day`;
    }

    if (dom.derivedBudgetDisplay) {
      dom.derivedBudgetDisplay.textContent = `${sym}${metrics.budget.toFixed(2)}`;
    }
    if (dom.paycheckIncomeHint) {
      const pay = metrics.paycheckEquivalent;
      if (pay > 0) {
        dom.paycheckIncomeHint.textContent = `Your paychecks average ${sym}${pay.toFixed(2)}/mo over a year. This month uses its actual paydays, or expected income if that is higher.`;
      } else {
        dom.paycheckIncomeHint.textContent = 'Add a paycheck under History → Bills & Paychecks so income is scheduled even before it posts.';
      }
    }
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
    dom.subtabTransactions.click();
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
    dom.historyTotalNet.style.color = totals.net < 0 ? 'var(--accent-rose)' : 'var(--primary-light)';

    if (filtered.length === 0) {
      dom.transactionsFeed.innerHTML = '';
      if (state.transactions.length === 0) {
        dom.historyEmptyTitle.textContent = 'No transactions yet';
        dom.historyEmptyDesc.textContent = 'Tap the Speed Add tab to log your first expense in 2 seconds.';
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
          <div class="history-month-header">
            <span class="history-month-name">${formatMonthLabel(dateMonthKey)}</span>
            <span class="history-month-totals">${formatMoney(m.spent)} spent${m.income > 0 ? ` · ${formatMoney(m.income)} in` : ''}</span>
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
      const dayTotalText = `${sign}${state.settings.currency}${Math.abs(dayNet).toFixed(2)}`;

      html += `
        <div class="history-date-group">
          <div class="group-header">
            <span>${dateTitle}</span>
            <span class="group-total">${dayTotalText}</span>
          </div>
      `;

      txs.forEach(tx => {
        const isIncome = tx.type === 'income';
        const allCats = [...state.categories, ...state.incomeCategories];
        const catObj = allCats.find(c => c.id === tx.categoryId || c.name === tx.category) || {
          icon: isIncome ? 'dollar' : 'tag',
          color: isIncome ? '#10B981' : '#8B5CF6'
        };

        const timeStr = tx.createdAt ? new Date(tx.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
        const amountPrefix = isIncome ? '+' : '-';
        const amountClass = isIncome ? 'tx-amount income' : 'tx-amount';

        html += `
          <div class="tx-card" data-tx-id="${tx.id}">
            <div class="tx-left">
              <div class="tx-icon-bubble" style="border-color: ${catObj.color}33; color: ${catObj.color}; background: ${catObj.color}15;">
                ${getIconSvg(catObj.icon || (isIncome ? 'dollar' : 'tag'))}
              </div>
              <div class="tx-details">
                <span class="tx-category-name">${escapeHtml(tx.category)}</span>
                <span class="tx-note">${escapeHtml(tx.note || tx.category)}</span>
                <div class="tx-meta">
                  <span>${timeStr}</span>
                  <span class="method-tag">${escapeHtml(tx.method || 'Card')}</span>
                </div>
              </div>
            </div>
            <div class="tx-right">
              <span class="${amountClass}">${amountPrefix}${state.settings.currency}${tx.amount.toFixed(2)}</span>
              <div class="tx-actions">
                <button type="button" class="tx-edit-btn" data-edit-id="${tx.id}" title="Edit entry" aria-label="Edit entry">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                </button>
                <button type="button" class="tx-delete-btn" data-delete-id="${tx.id}" title="Delete entry" aria-label="Delete entry">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>
            </div>
          </div>
        `;
      });

      html += `</div>`;
    });

    dom.transactionsFeed.innerHTML = html;

    // Edit button handlers
    dom.transactionsFeed.querySelectorAll('.tx-edit-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const txId = btn.getAttribute('data-edit-id');
        openEditTransactionModal(txId);
      });
    });

    // Delete button handlers (two-tap confirmation)
    dom.transactionsFeed.querySelectorAll('.tx-delete-btn').forEach(btn => {
      let confirmTimer = null;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const txId = btn.getAttribute('data-delete-id');
        const txCard = btn.closest('.tx-card');

        if (btn.classList.contains('confirming')) {
          // Second tap — actually delete
          clearTimeout(confirmTimer);
          btn.classList.remove('confirming');
          if (txCard) txCard.classList.remove('confirm-delete');
          deleteTransaction(txId);
        } else {
          // First tap — enter confirmation state
          triggerHaptic(12);
          btn.classList.add('confirming');
          btn.innerHTML = 'Delete?';
          if (txCard) txCard.classList.add('confirm-delete');

          confirmTimer = setTimeout(() => {
            btn.classList.remove('confirming');
            btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
            if (txCard) txCard.classList.remove('confirm-delete');
          }, 3500);
        }
      });
    });
  }

  function deleteTransaction(id) {
    triggerHaptic(20);
    const txIndex = state.transactions.findIndex(t => t.id === id);
    if (txIndex === -1) return;

    const removed = state.transactions.splice(txIndex, 1)[0];
    saveTransactions();

    sendDeleteSync(removed.id);

    showToast('Deleted', `Removed ${removed.type === 'income' ? 'income' : 'expense'} of ${state.settings.currency}${removed.amount.toFixed(2)}`, 'trash');

    renderHistoryFeed();
    renderGlanceBar();
    renderAnalytics();
  }

  function renderCategoryFilterPills() {
    let html = `<button type="button" class="filter-pill ${state.historyCategoryFilter === 'all' ? 'active' : ''}" data-filter="all">All</button>`;

    state.categories.forEach(cat => {
      const active = state.historyCategoryFilter === cat.id ? 'active' : '';
      html += `
        <button type="button" class="filter-pill ${active}" data-filter="${cat.id}">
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
    const isAllTime = !!(metrics && metrics.isAllTime);
    const monthKey = getSelectedAnalyticsMonthKey();
    const bounds = getAnalyticsMonthBounds();
    const selectedDate = monthKeyToDate(monthKey);
    const isCurrent = monthKey === currentMonthKey();

    if (dom.viewAnalytics) {
      dom.viewAnalytics.classList.toggle('insights-all-time', isAllTime);
    }
    if (dom.analyticsPeriodLabelBtn) {
      if (isAllTime) {
        dom.analyticsPeriodLabelBtn.textContent = formatMonthLabel(monthKey);
      } else if (isCurrent) {
        dom.analyticsPeriodLabelBtn.textContent = 'This Month';
      } else {
        dom.analyticsPeriodLabelBtn.textContent = formatMonthLabel(monthKey);
      }
    }
    if (dom.analyticsAllTimeBtn) {
      dom.analyticsAllTimeBtn.classList.toggle('active', isAllTime);
    }
    if (dom.analyticsPrevMonthBtn) {
      const atOldest = selectedDate <= bounds.oldest;
      dom.analyticsPrevMonthBtn.disabled = atOldest && !isAllTime;
    }
    if (dom.analyticsNextMonthBtn) {
      const atNewest = selectedDate >= bounds.newest;
      dom.analyticsNextMonthBtn.disabled = atNewest && !isAllTime;
    }

    if (dom.analyticsCashflowCaption) {
      if (isAllTime) {
        dom.analyticsCashflowCaption.textContent = 'All-time cash flow';
      } else if (isCurrent) {
        dom.analyticsCashflowCaption.textContent = "This month's cash flow";
      } else {
        dom.analyticsCashflowCaption.textContent = `${formatMonthLabel(monthKey)} cash flow`;
      }
    }
    if (dom.analyticsIncomeLabel) {
      dom.analyticsIncomeLabel.textContent = isAllTime ? 'Total Income' : (isCurrent ? 'Projected Income' : 'Income');
    }
    if (dom.analyticsSpendableCaption) {
      dom.analyticsSpendableCaption.textContent = isCurrent
        ? 'Spendable this month'
        : `Spendable in ${formatMonthLabel(monthKey)}`;
    }
    if (dom.analyticsDailyPaceLabel) {
      dom.analyticsDailyPaceLabel.textContent = isCurrent ? 'Daily available' : 'Avg / day';
    }
    if (dom.analyticsDaysLeftLabel) {
      dom.analyticsDaysLeftLabel.textContent = isCurrent ? 'Days left' : 'Days in month';
    }
    if (dom.analyticsDailyHint) {
      dom.analyticsDailyHint.classList.toggle('hidden', !isCurrent);
    }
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
    if (!state.analyticsMonthKey) {
      state.analyticsMonthKey = currentMonthKey();
    }

    const isAllTime = state.analyticsTimeframe === 'all';
    const monthKey = getSelectedAnalyticsMonthKey();
    const refDate = monthKeyToDate(monthKey);
    const metrics = isAllTime ? getAllTimeBudgetModel() : getMonthBudgetModel(refDate);
    const sym = state.settings.currency;

    updateInsightsPeriodChrome(metrics);

    if (dom.analyticsTotalIncome) {
      dom.analyticsTotalIncome.textContent = `+${sym}${metrics.projectedIncome.toFixed(2)}`;
    }
    if (dom.analyticsIncomeHint) {
      if (isAllTime) {
        dom.analyticsIncomeHint.textContent = 'All logged income and spending';
      } else if (metrics.isCurrentMonth) {
        const extra = metrics.scheduledIncome > 0
          ? ` · ${sym}${metrics.scheduledIncome.toFixed(2)} still scheduled`
          : '';
        dom.analyticsIncomeHint.textContent = `Received ${sym}${metrics.receivedIncome.toFixed(2)} of ${sym}${Math.max(metrics.expectedIncome, metrics.projectedIncome).toFixed(2)} expected${extra}`;
      } else {
        const extra = metrics.scheduledIncome > 0
          ? ` · ${sym}${metrics.scheduledIncome.toFixed(2)} still scheduled`
          : '';
        dom.analyticsIncomeHint.textContent = `Received ${sym}${metrics.receivedIncome.toFixed(2)}${extra}`;
      }
    }
    if (dom.analyticsTotalExpense) {
      dom.analyticsTotalExpense.textContent = `-${sym}${metrics.spent.toFixed(2)}`;
    }
    const netSign = metrics.netBalance >= 0 ? '+' : '-';
    if (dom.analyticsNetBalance) {
      dom.analyticsNetBalance.textContent = `${netSign}${sym}${Math.abs(metrics.netBalance).toFixed(2)}`;
      dom.analyticsNetBalance.style.color = metrics.netBalance >= 0 ? 'var(--primary-light)' : 'var(--accent-rose)';
    }

    if (dom.analyticsRecurringTotal) {
      dom.analyticsRecurringTotal.textContent = `${sym}${metrics.billsReserved.toFixed(2)} held`;
    }

    if (dom.analyticsSpent) {
      dom.analyticsSpent.textContent = `${sym}${metrics.funSpent.toFixed(2)}`;
    }
    if (dom.analyticsBudgetLimit) {
      dom.analyticsBudgetLimit.textContent = `of ${sym}${metrics.budget.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} spendable`;
    }
    if (dom.budgetPercentageBadge) {
      dom.budgetPercentageBadge.textContent = `${Math.round(metrics.percentSpent)}%`;
    }

    if (dom.analyticsBudgetBar) {
      dom.analyticsBudgetBar.style.width = `${Math.min(100, metrics.percentSpent)}%`;
    }
    const overDaily = metrics.availableRaw < 0 || metrics.percentSpent > 90;
    if (overDaily) {
      if (dom.analyticsBudgetBar) dom.analyticsBudgetBar.style.background = 'linear-gradient(90deg, #F43F5E, #E11D48)';
      if (dom.budgetPercentageBadge) {
        dom.budgetPercentageBadge.style.color = '#F43F5E';
        dom.budgetPercentageBadge.style.borderColor = 'rgba(244, 63, 94, 0.4)';
      }
    } else if (metrics.percentSpent > 75) {
      if (dom.analyticsBudgetBar) dom.analyticsBudgetBar.style.background = 'linear-gradient(90deg, #F59E0B, #D97706)';
      if (dom.budgetPercentageBadge) {
        dom.budgetPercentageBadge.style.color = '#F59E0B';
        dom.budgetPercentageBadge.style.borderColor = 'rgba(245, 158, 11, 0.4)';
      }
    } else {
      if (dom.analyticsBudgetBar) dom.analyticsBudgetBar.style.background = 'linear-gradient(90deg, #10B981, #34D399)';
      if (dom.budgetPercentageBadge) {
        dom.budgetPercentageBadge.style.color = '#34D399';
        dom.budgetPercentageBadge.style.borderColor = 'rgba(16, 185, 129, 0.4)';
      }
    }

    if (dom.analyticsRemaining) {
      dom.analyticsRemaining.textContent = `${sym}${metrics.remaining.toFixed(2)}`;
    }
    if (dom.analyticsDailyPace) {
      dom.analyticsDailyPace.textContent = `${sym}${metrics.dailySafeSpend.toFixed(2)} / day`;
    }
    if (dom.analyticsDaysLeft) {
      if (metrics.isCurrentMonth) {
        dom.analyticsDaysLeft.textContent = metrics.daysLeft;
      } else {
        dom.analyticsDaysLeft.textContent = metrics.daysInMonth || '—';
      }
    }

    renderBudgetWaterfall(metrics);

    renderCategoryBudgetMeters(metrics.categoryTotals, metrics.categoryTotalsById);

    renderDonutChart(metrics.categoryTotals, metrics.spent);
    renderCategoryBars(metrics.categoryTotals, metrics.spent, isAllTime);
    renderPaymentBreakdown(metrics.methodTotals);

    if (!isAllTime) {
      renderUpcomingBills(refDate.getFullYear(), refDate.getMonth());
    }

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
      rows.push({ label: 'Bills (upcoming)', value: -metrics.unpostedRecurringExpenses, tone: 'hold' });
    }
    (metrics.reservedBreakdown || []).forEach(item => {
      if (item.leftover > 0.004) {
        rows.push({ label: `${item.name} leftover`, value: -item.leftover, tone: 'hold' });
      }
    });
    if (metrics.reservedSpent > 0.004) {
      rows.push({ label: 'Gas & bills spent', value: -metrics.reservedSpent, tone: 'hold' });
    }
    if (metrics.funSpent > 0.004) {
      rows.push({ label: 'Fun spent', value: -metrics.funSpent, tone: 'spend' });
    }
    rows.push({ label: 'Left to spend', value: metrics.availableRaw, tone: 'left' });

    dom.budgetWaterfall.innerHTML = rows.map(row => {
      const prefix = row.value < 0 ? '−' : '';
      return `
        <div class="waterfall-row ${row.tone}">
          <span class="waterfall-label">${escapeHtml(row.label)}${row.canRemove ? ' <button type="button" class="text-link-btn" data-remove-carry>Remove</button>' : ''}</span>
          <span class="waterfall-val">${prefix}${sym}${Math.abs(row.value).toFixed(2)}</span>
        </div>
      `;
    }).join('');
  }

  function renderCategoryBudgetMeters(categoryTotals, categoryTotalsById = {}) {
    let html = '';
    const sym = state.settings.currency;

    state.categories.forEach(cat => {
      const spent = categoryTotalsById[cat.id] || categoryTotals[cat.name] || 0;
      const limit = cat.budgetLimit || 200;
      const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0;
      const fillWidth = Math.min(100, percent);
      const reserved = isCategoryReserved(cat);

      let statusClass = 'safe';
      let statusText = `${sym}${(limit - spent).toFixed(2)} left`;
      let barBg = cat.color;

      if (spent > limit) {
        statusClass = 'over';
        statusText = `+${sym}${(spent - limit).toFixed(2)} over limit`;
        barBg = '#F43F5E';
      } else if (percent >= 80) {
        statusClass = 'warn';
        statusText = `${sym}${(limit - spent).toFixed(2)} left (${percent}%)`;
        barBg = '#F59E0B';
      }

      html += `
        <div class="cat-budget-meter">
          <div class="cat-budget-header">
            <div class="cat-budget-left">
              <div class="cat-budget-icon" style="color: ${cat.color}; background: ${cat.color}18;">
                ${getIconSvg(cat.icon || 'tag')}
              </div>
              <span class="cat-budget-name">${escapeHtml(cat.name)}${reserved ? '<span class="reserved-badge">Held from daily</span>' : ''}</span>
            </div>
            <div class="cat-budget-numbers">
              <span class="cat-budget-spent">${sym}${spent.toFixed(2)}</span>
              <span class="cat-budget-limit">/ ${sym}${limit}</span>
            </div>
          </div>
          <div class="cat-budget-track">
            <div class="cat-budget-fill" style="width: ${fillWidth}%; background: ${barBg};"></div>
          </div>
          <div class="cat-budget-footer">
            <span class="cat-budget-percent">${percent}% spent</span>
            <span class="cat-budget-remaining ${statusClass}">${statusText}</span>
          </div>
        </div>
      `;
    });

    if (dom.categoryBudgetMeters) {
      dom.categoryBudgetMeters.innerHTML = html;
    }
  }

  function renderDonutChart(categoryTotals, totalSpent) {
    dom.donutTotalAmount.textContent = `${state.settings.currency}${Math.round(totalSpent)}`;

    const entries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    if (entries.length === 0 || totalSpent === 0) {
      dom.categoryDonutChart.innerHTML = `
        <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="24"></circle>
      `;
      return;
    }

    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    let accumulatedAngle = 0;
    let svgContent = '';

    entries.forEach(([catName, amount]) => {
      const percentage = amount / totalSpent;
      const strokeDash = percentage * circumference;
      const rotation = (accumulatedAngle * 360) - 90;

      const catObj = state.categories.find(c => c.name === catName) || { color: '#6366F1' };

      svgContent += `
        <circle cx="100" cy="100" r="${radius}" fill="none"
          stroke="${catObj.color}" stroke-width="24"
          stroke-dasharray="${strokeDash} ${circumference}"
          transform="rotate(${rotation} 100 100)"
          stroke-linecap="round"
          style="transition: stroke-dasharray 600ms ease;"
        ></circle>
      `;

      accumulatedAngle += percentage;
    });

    dom.categoryDonutChart.innerHTML = svgContent;
  }

  function renderCategoryBars(categoryTotals, totalSpent, isAllTime = false) {
    const entries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    if (entries.length === 0) {
      const emptyMsg = isAllTime
        ? 'No expenses recorded yet.'
        : 'No expenses recorded this month yet.';
      dom.categoryBarsList.innerHTML = `<div style="color: var(--text-muted); font-size: 0.82rem; text-align: center;">${emptyMsg}</div>`;
      return;
    }

    let html = '';
    entries.forEach(([catName, amount]) => {
      const catObj = state.categories.find(c => c.name === catName) || { icon: 'tag', color: '#10B981' };
      const percent = totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0;

      html += `
        <button type="button" class="cat-bar-item" data-cat-name="${escapeHtml(catName)}" title="See these transactions">
          <div class="cat-bar-header">
            <span class="cat-bar-label">
              <span style="color: ${catObj.color}; display: flex; align-items: center;">${getIconSvg(catObj.icon || 'tag')}</span>
              <span>${escapeHtml(catName)}</span>
            </span>
            <span class="cat-bar-amount">${state.settings.currency}${amount.toFixed(2)} (${percent}%)</span>
          </div>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" style="width: ${percent}%; background: ${catObj.color};"></div>
          </div>
        </button>
      `;
    });

    dom.categoryBarsList.innerHTML = html;
    dom.categoryBarsList.querySelectorAll('.cat-bar-item').forEach(btn => {
      btn.addEventListener('click', () => showCategoryInHistory(btn.getAttribute('data-cat-name')));
    });
  }

  function renderPaymentBreakdown(methodTotals) {
    const entries = Object.entries(methodTotals);
    if (entries.length === 0) {
      dom.methodBreakdownRow.innerHTML = '<div style="color: var(--text-muted); font-size: 0.8rem;">No payment data yet.</div>';
      return;
    }

    let html = '';
    entries.forEach(([method, amount]) => {
      html += `
        <div class="method-stat-card">
          <span class="method-name">${escapeHtml(method)}</span>
          <span class="method-val">${state.settings.currency}${amount.toFixed(2)}</span>
        </div>
      `;
    });

    dom.methodBreakdownRow.innerHTML = html;
  }

  function renderUpcomingBills(year, monthIndex) {
    if (!dom.upcomingBillsList) return;

    const now = new Date();
    const y = typeof year === 'number' ? year : now.getFullYear();
    const m = typeof monthIndex === 'number' ? monthIndex : now.getMonth();
    const upcoming = getUncommittedRecurringForMonth(y, m);
    const sym = state.settings.currency;
    const todayStr = localDateStr();
    const isCurrent = y === now.getFullYear() && m === now.getMonth();

    if (dom.upcomingBillsCount) {
      if (isCurrent) {
        dom.upcomingBillsCount.textContent = `${upcoming.items.length} this month`;
      } else {
        const shortLabel = new Date(y, m, 1).toLocaleString('default', { month: 'short' });
        dom.upcomingBillsCount.textContent = `${upcoming.items.length} in ${shortLabel}`;
      }
    }

    if (upcoming.items.length === 0) {
      dom.upcomingBillsList.innerHTML = '<div class="upcoming-bills-empty">No upcoming bills this month. Add paychecks or bills in History \u003e Bills &amp; Paychecks.</div>';
      return;
    }

    let html = '';
    upcoming.items.forEach(item => {
      const isIncome = item.type === 'income';
      const prefix = isIncome ? '+' : '-';
      const amountClass = isIncome ? 'upcoming-bill-amount income' : 'upcoming-bill-amount expense';
      const isPastDue = item.date < todayStr && !item.posted;
      let itemClass = 'upcoming-bill-item';
      if (item.posted) itemClass += ' posted';
      else if (isPastDue && isCurrent) itemClass += ' past-due';

      const dateObj = parseLocalDate(item.date);
      const dateLabel = dateObj.toLocaleDateString('default', { month: 'short', day: 'numeric' });

      html += `
        <div class="${itemClass}">
          <div class="upcoming-bill-left">
            <span class="upcoming-bill-date">${dateLabel}</span>
            <span class="upcoming-bill-name">${escapeHtml(item.title)}${item.posted ? ' \u2713' : ''}</span>
          </div>
          <span class="${amountClass}">${prefix}${sym}${item.amount.toFixed(2)}</span>
        </div>
      `;
    });

    dom.upcomingBillsList.innerHTML = html;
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
      kind // 'plan' | 'add' | 'out' | 'leftover'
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
    const amount = getPotPlanAmount(pot, monthKey, pot.savedAmount);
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
    if (!isAnalyticsLiveMonth()) return;

    const undecidedOverspend = state.settings.autoRollOverspend === false &&
      !state.dismissedOverspends.includes(prev) && !state.monthClose.carryAccepted.includes(prev);
    const over = undecidedOverspend ? getMonthOverspend(prev) : 0;
    if (over > 0) {
      card.innerHTML = `
        <h3 class="card-subtitle">You went ${formatMoney(over)} over in ${prevName}</h3>
        <p class="month-close-desc">Take it off this month's left to spend?</p>
        <div class="month-close-actions">
          <button type="button" class="action-btn primary-btn" data-close-action="carry">Take it off</button>
          <button type="button" class="action-btn outline-btn" data-close-action="nocarry">Don't</button>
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
      <h3 class="card-subtitle">You had ${formatMoney(leftover.amount)} left in ${prevName}</h3>
      <p class="month-close-desc">Put it in a pot. This won't change what you can spend this month.</p>
      <div class="form-row">
        <div class="form-group flex-1">
          <label for="leftoverAmountInput" class="form-label">Amount</label>
          <input type="number" id="leftoverAmountInput" class="form-input" min="0.01" max="${leftover.amount}" step="0.01" value="${leftover.amount.toFixed(2)}">
        </div>
        <div class="form-group flex-1">
          <label for="leftoverPotSelect" class="form-label">Pot</label>
          <select id="leftoverPotSelect" class="form-input select-input">${options}</select>
        </div>
      </div>
      <div class="month-close-actions">
        <button type="button" class="action-btn primary-btn" data-close-action="sweep">Put in pot</button>
        <button type="button" class="action-btn outline-btn" data-close-action="skip">Skip</button>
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
      showToast('Skipped', `${formatMonthName(prev)}'s leftover wasn't put in a pot`, 'info', undoAction);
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
        <button type="button" class="action-btn primary-btn" data-move-account="${escapeHtml(m.account)}">I moved it</button>
      </div>
    `).join('');

    dom.savingsGoalsList.innerHTML = pots.map(pot => {
      const color = pot.color || '#10B981';
      const target = pot.targetAmount || 0;
      const percent = target > 0 ? Math.min(100, Math.floor((pot.savedAmount / target) * 100)) : 0;
      return `
        <div class="goal-item-card ${pot.completed ? 'completed' : ''}">
          <div class="goal-header">
            <div class="goal-left">
              <div class="goal-icon-box" style="background: ${color}20; color: ${color};">${getIconSvg(pot.icon || 'dollar')}</div>
              <div class="goal-title-col">
                <span class="goal-name">${escapeHtml(pot.name)}</span>
                <span class="goal-month-tag">${escapeHtml(pot.account || DEFAULT_POT_ACCOUNT)}${pot.isDefault ? ' · gets leftovers' : ''}</span>
              </div>
            </div>
            <div class="goal-right-metrics">
              <span class="goal-amount-main">${formatMoney(pot.savedAmount)}</span>
              ${target > 0 ? `<span class="goal-amount-sub">of ${formatMoney(target)}</span>` : ''}
            </div>
          </div>
          ${target > 0 ? `<div class="goal-track"><div class="goal-bar-fill" style="width: ${percent}%; background: ${color};"></div></div>` : ''}
          <div class="goal-meta-row">
            <span class="goal-remaining-txt ${pot.completed ? 'complete' : ''}">${describePotPlan(pot)}</span>
          </div>
          <div class="pot-actions">
            <button type="button" class="rec-btn-small" data-action="contribute" data-goal-id="${escapeHtml(pot.id)}">Add or take out</button>
            <button type="button" class="rec-btn-small" data-action="edit" data-goal-id="${escapeHtml(pot.id)}">Edit</button>
            <button type="button" class="rec-btn-small" data-action="delete" data-goal-id="${escapeHtml(pot.id)}">Delete</button>
          </div>
        </div>
      `;
    }).join('');
  }

  // ============================================================================
  // RECURRING SUMMARY (History > Recurring sub-tab)
  // ============================================================================
  function renderRecurringSummary() {
    const sym = state.settings.currency;
    let monthlyExpense = 0;
    let monthlyIncome = 0;

    (state.recurringRules || []).forEach(r => {
      if (!r.active) return;
      const monthlyEquiv = getMonthlyEquivalent(r);

      if (r.type === 'income') {
        monthlyIncome += monthlyEquiv;
      } else {
        monthlyExpense += monthlyEquiv;
      }
    });

    const net = monthlyIncome - monthlyExpense;

    if (dom.recSummaryExpense) {
      dom.recSummaryExpense.textContent = `-${sym}${monthlyExpense.toFixed(2)}`;
    }
    if (dom.recSummaryIncome) {
      dom.recSummaryIncome.textContent = `+${sym}${monthlyIncome.toFixed(2)}`;
    }
    if (dom.recSummaryNet) {
      const sign = net >= 0 ? '+' : '-';
      dom.recSummaryNet.textContent = `${sign}${sym}${Math.abs(net).toFixed(2)}`;
      dom.recSummaryNet.style.color = net >= 0 ? 'var(--primary-light)' : 'var(--accent-rose)';
    }
  }

  // ============================================================================
  // HISTORY SUB-TAB SWITCHING
  // ============================================================================
  function setupHistorySubTabs() {
    const tabs = [dom.subtabTransactions, dom.subtabRecurring];
    const views = {
      transactions: dom.historySubviewTransactions,
      recurring: dom.historySubviewRecurring
    };

    tabs.forEach(tab => {
      if (!tab) return;
      tab.addEventListener('click', () => {
        triggerHaptic(14);
        const target = tab.getAttribute('data-subtab');

        tabs.forEach(t => {
          if (t) {
            t.classList.remove('active');
            t.setAttribute('aria-selected', 'false');
          }
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        Object.values(views).forEach(v => {
          if (v) v.classList.remove('active-subview');
        });
        if (views[target]) {
          views[target].classList.add('active-subview');
        }

        if (target === 'recurring') {
          renderRecurringList();
          renderRecurringSummary();
        }
      });
    });
  }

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

    dom.editTxModal.classList.remove('hidden');
    dom.editTxAmount.focus();
  }

  function populateEditCategories() {
    const isIncome = editTxType === 'income';
    const catList = isIncome ? state.incomeCategories : state.categories;
    dom.editTxCategory.innerHTML = catList.map(c =>
      `<option value="${c.id}">${escapeHtml(c.name)}</option>`
    ).join('');
  }

  function setupEditTransactionModal() {
    if (dom.closeEditTxModalBtn) {
      dom.closeEditTxModalBtn.addEventListener('click', () => {
        dom.editTxModal.classList.add('hidden');
      });
    }

    // Type toggle
    if (dom.editTxTypeChips) {
      dom.editTxTypeChips.querySelectorAll('.method-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          triggerHaptic(12);
          dom.editTxTypeChips.querySelectorAll('.method-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          editTxType = chip.getAttribute('data-edit-type');
          populateEditCategories();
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
      dom.goalTargetLabel.textContent = plan.mode === 'date' ? 'Target amount' : 'Target amount (optional)';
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
      dom.goalNameInput.value = p.name;
      dom.goalAccountInput.value = p.account;
      dom.goalSavedLabel.textContent = pot ? 'In this pot now' : 'Already in that account for this';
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
      else if (action === 'delete') {
        triggerHaptic(20);
        const undo = snapshotSavings();
        state.savingsGoals = state.savingsGoals.filter(p => p !== pot);
        ensureDefaultPot();
        refreshSavings();
        showToast('Pot deleted', `${pot.name} is no longer tracked`, 'trash', { label: 'Undo', onClick: undo });
      }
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
    const ENTRY_LABELS = { plan: 'Monthly amount', add: 'Added', out: 'Taken out', leftover: 'Leftover' };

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
          <span>${ENTRY_LABELS[en.kind] || 'Change'}, ${formatDateFriendly(en.date)}</span>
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
      state.analyticsTimeframe = 'month';
      state.analyticsMonthKey = currentMonthKey();
      switchView('view-analytics');
      const target = dom.monthCloseCard.classList.contains('hidden') ? dom.savingsGoalsCard : dom.monthCloseCard;
      target.scrollIntoView({ block: 'start' });
    });

    dom.closeSavingsGoalModalBtn.addEventListener('click', () => dom.savingsGoalModal.classList.add('hidden'));
    dom.closeContributeModalBtn.addEventListener('click', () => dom.goalContributeModal.classList.add('hidden'));
    [dom.savingsGoalModal, dom.goalContributeModal].forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    });
  }

  // ============================================================================
  // SETTINGS & CATEGORY BUDGET LIMITS LIST
  // ============================================================================
  function renderCategoryLimitsEditor() {
    let html = '';
    const sym = state.settings.currency;

    state.categories.forEach(cat => {
      const reserved = isCategoryReserved(cat);
      html += `
        <div class="category-limit-row" data-category-id="${cat.id}">
          <div class="cat-limit-info">
            <div class="cat-limit-icon" style="color: ${cat.color}; background: ${cat.color}18;">
              ${getIconSvg(cat.icon || 'tag')}
            </div>
            <div class="cat-limit-text">
              <span class="cat-limit-name">${escapeHtml(cat.name)}</span>
              <label class="hold-daily-toggle">
                <input type="checkbox" class="hold-daily-checkbox" data-category-id="${cat.id}" ${reserved ? 'checked' : ''}>
                Hold from daily
              </label>
            </div>
          </div>
          <div class="cat-limit-input-wrap">
            <span class="cat-limit-symbol">${sym}</span>
            <input type="number" class="cat-limit-input" data-category-id="${cat.id}" value="${cat.budgetLimit || 0}" min="0" step="25">
          </div>
        </div>
      `;
    });

    dom.categoryLimitsEditorList.innerHTML = html;

    dom.categoryLimitsEditorList.querySelectorAll('.cat-limit-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const catId = input.getAttribute('data-category-id');
        const newLimit = parseFloat(e.target.value) || 0;
        const targetCat = state.categories.find(c => c.id === catId);
        if (targetCat) {
          triggerHaptic(14);
          targetCat.budgetLimit = newLimit;
          saveCategories();
          renderCategoryBudgetMeters(getMonthSpendMetrics().categoryTotals, getMonthSpendMetrics().categoryTotalsById);
          scheduleSettingsPushToSheets(30);
          showToast('Limit Updated', `${targetCat.name} limit set to ${sym}${newLimit}`, 'check');
        }
      });
    });

    dom.categoryLimitsEditorList.querySelectorAll('.hold-daily-checkbox').forEach(box => {
      box.addEventListener('change', () => {
        const catId = box.getAttribute('data-category-id');
        const ids = getReservedCategoryIds();
        if (box.checked && !ids.includes(catId)) ids.push(catId);
        if (!box.checked) {
          const idx = ids.indexOf(catId);
          if (idx >= 0) ids.splice(idx, 1);
        }
        state.settings.reservedCategoryIds = ids;
        saveSettings();
        triggerHaptic(12);
        renderGlanceBar();
        renderAnalytics();
        scheduleSettingsPushToSheets(30);
        const cat = state.categories.find(c => c.id === catId);
        showToast(box.checked ? 'Held from daily' : 'Counts as daily', cat ? cat.name : 'Category', 'check');
      });
    });
  }

  function loadSettingsIntoDom() {
    if (dom.monthlyIncomeInput) {
      dom.monthlyIncomeInput.value = state.settings.expectedIncome || 3500;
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
      showToast('Settings Saved', 'Preferences saved locally & syncing to sheet', 'settings');
    }
  }

  function saveGoogleSheetsUrl() {
    triggerHaptic(15);
    const url = dom.sheetsWebhookInput.value.trim();
    state.settings.sheetsUrl = url;
    saveSettings();

    if (url) {
      showCallout('Google Sheets Webhook saved! Testing connection...', 'success');
      testGoogleSheetsConnection();
    } else {
      showCallout('Webhook removed. Operating in 100% local mode.', 'success');
      updateSyncStatusBadge('local');
    }
  }

  async function testGoogleSheetsConnection() {
    triggerHaptic(15);
    const url = state.settings.sheetsUrl;
    if (!url) {
      showCallout('Please enter a Google Apps Script Web App URL first.', 'error');
      return;
    }

    showCallout('Testing connection to Google Sheets...', 'success');

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'ping',
          timestamp: new Date().toISOString()
        })
      });

      // Immediately push settings to create the "Settings" tab in their sheet!
      flushPendingSettingsSync();
      showCallout('Connection successful! Google Sheet linked & "Settings" tab created.', 'success');
      updateSyncStatusBadge('online');
    } catch (err) {
      showCallout('Connection failed: ' + err.message, 'error');
      updateSyncStatusBadge('error');
    }
  }

  function showCallout(msg, type) {
    dom.sheetsStatusMsg.textContent = msg;
    dom.sheetsStatusMsg.className = `status-callout ${type}`;
    dom.sheetsStatusMsg.classList.remove('hidden');
  }

  // ============================================================================
  // CUSTOM CATEGORY MODAL (EASILY ADD CATEGORIES LATER)
  // ============================================================================
  function setupCategoryModal() {
    const openModal = () => {
      triggerHaptic(15);
      dom.categoryModal.classList.remove('hidden');
      dom.newCategoryName.focus();
    };

    dom.manageCategoriesBtn.addEventListener('click', openModal);
    if (dom.openAddCategoryFromSettingsBtn) {
      dom.openAddCategoryFromSettingsBtn.addEventListener('click', openModal);
    }
    if (dom.editBudgetsLinkBtn) {
      dom.editBudgetsLinkBtn.addEventListener('click', () => {
        triggerHaptic(14);
        switchView('view-settings');
        const targetEl = document.getElementById('categoryBudgetsSettingsCard');
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      });
    }

    dom.closeCategoryModalBtn.addEventListener('click', () => {
      dom.categoryModal.classList.add('hidden');
    });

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
      if (!name) return;

      const budgetLimit = parseFloat(dom.newCategoryBudget.value) || 200;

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
      renderCategoryBudgetMeters(getMonthSpendMetrics().categoryTotals, getMonthSpendMetrics().categoryTotalsById);
      renderCategoryLimitsEditor();

      dom.categoryModal.classList.add('hidden');
      dom.newCategoryName.value = '';

      showToast('Category Added', `Added ${newCat.name} ($${budgetLimit}/mo limit)`, 'tag');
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
      case 'biweekly': return 'Every 2 Weeks';
      case 'semimonthly': return 'Twice a Month (1st & 15th)';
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
      showToast('Recurring Logged', `${postedCount} scheduled bill(s) recorded`, 'bills');
    }

    return postedCount;
  }

  function renderRecurringList() {
    if (!dom.recurringList) return;

    if (!state.recurringRules || state.recurringRules.length === 0) {
      dom.recurringList.innerHTML = `
        <div class="recurring-empty-state" style="text-align: center; padding: 18px 10px; color: var(--text-muted); font-size: 0.85rem;">
          <p style="margin-bottom: 4px; font-weight: 500;">No bills or paychecks scheduled yet.</p>
          <span style="font-size: 0.76rem; color: var(--text-secondary);">Tap "+ Add" to schedule rent, Netflix, gym, or salary.</span>
        </div>
      `;
      return;
    }

    // Sort recurring rules chronologically by nextDueDate (active first, then closest upcoming)
    const sortedRules = [...state.recurringRules].sort((a, b) => {
      const dateA = a.nextDueDate || '9999-12-31';
      const dateB = b.nextDueDate || '9999-12-31';
      if (!!a.active !== !!b.active) return a.active ? -1 : 1;
      return dateA.localeCompare(dateB);
    });

    let html = '';
    sortedRules.forEach(rule => {
      const isIncome = rule.type === 'income';
      const amountPrefix = isIncome ? '+' : '-';
      const amountClass = isIncome ? 'recurring-amount income' : 'recurring-amount';
      const cardClass = rule.active ? 'recurring-card' : 'recurring-card paused';
      const pauseLabel = rule.active ? 'Pause' : 'Resume';

      html += `
        <div class="${cardClass}" data-rule-id="${rule.id}">
          <div class="recurring-header">
            <div class="recurring-title-row">
              <span class="recurring-title">${escapeHtml(rule.title)}</span>
              <span class="badge-freq">${escapeHtml(formatFrequency(rule.frequency))}</span>
            </div>
            <span class="${amountClass}">${amountPrefix}${state.settings.currency}${rule.amount.toFixed(2)}</span>
          </div>
          <div class="recurring-footer">
            <span class="recurring-due-label">
              ${rule.active ? `Next: <strong>${formatDateFriendly(rule.nextDueDate)}</strong>` : 'Paused'}
              ${rule.active && rule.autoPost ? '<span style="font-size: 0.7rem; color: var(--primary-light); margin-left: 4px;">• Auto-logs</span>' : ''}
            </span>
            <div class="recurring-actions">
              <button type="button" class="rec-btn-small edit-rule-btn" data-edit-rule-id="${rule.id}">
                Edit
              </button>
              <button type="button" class="rec-btn-small post-now-btn" data-post-id="${rule.id}" title="Post transaction right now">
                Post Now
              </button>
              <button type="button" class="rec-btn-small toggle-active-btn" data-toggle-id="${rule.id}">
                ${pauseLabel}
              </button>
              <button type="button" class="rec-btn-small delete-rule-btn" data-del-id="${rule.id}" title="Delete">
                Delete
              </button>
            </div>
          </div>
        </div>
      `;
    });

    dom.recurringList.innerHTML = html;

    // Attach recurring item action listeners
    dom.recurringList.querySelectorAll('.recurring-card').forEach(card => {
      card.addEventListener('click', (e) => {
        // Tapping anywhere on the card edits it; the other buttons keep their own action
        const btn = e.target.closest('button');
        if (btn && !btn.classList.contains('edit-rule-btn')) return;
        const rule = state.recurringRules.find(r => r.id === card.getAttribute('data-rule-id'));
        if (rule) openRecurringEditor(rule);
      });
    });

    dom.recurringList.querySelectorAll('.post-now-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerHaptic(18);
        const ruleId = btn.getAttribute('data-post-id');
        postRecurringRuleNow(ruleId);
      });
    });

    dom.recurringList.querySelectorAll('.toggle-active-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerHaptic(14);
        const ruleId = btn.getAttribute('data-toggle-id');
        toggleRecurringRuleActive(ruleId);
      });
    });

    dom.recurringList.querySelectorAll('.delete-rule-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerHaptic(20);
        const ruleId = btn.getAttribute('data-del-id');
        deleteRecurringRule(ruleId);
      });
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

    showToast('Bill Logged', `Recorded ${rule.title} (${state.settings.currency}${rule.amount.toFixed(2)})`, 'bills');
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

  let openRecurringEditor = () => {};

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
        dom.recurringModalTitle.textContent = 'Edit Bill / Paycheck';
        dom.editingRecurId.value = ruleToEdit.id;
        dom.newRecurTitle.value = ruleToEdit.title;
        dom.newRecurAmount.value = ruleToEdit.amount;
        dom.newRecurType.value = ruleToEdit.type || 'expense';
        populateCategories();
        dom.newRecurCategory.value = ruleToEdit.categoryId || '';
        dom.newRecurFrequency.value = ruleToEdit.frequency || 'monthly';
        dom.newRecurNextDate.value = ruleToEdit.nextDueDate || localDateStr();
        dom.newRecurAutoPost.checked = ruleToEdit.autoPost !== false;
        updateFrequencyHint();
      } else {
        dom.recurringModalTitle.textContent = 'New Bill / Paycheck';
        dom.editingRecurId.value = '';
        dom.newRecurTitle.value = '';
        dom.newRecurAmount.value = '';
        dom.newRecurType.value = 'expense';
        populateCategories();
        dom.newRecurFrequency.value = 'monthly';
        dom.newRecurNextDate.value = localDateStr();
        dom.newRecurAutoPost.checked = true;
        updateFrequencyHint();
      }

      dom.recurringModal.classList.remove('hidden');
      dom.newRecurTitle.focus();
    };

    openRecurringEditor = openModal;

    function updateFrequencyHint() {
      if (!dom.recurFrequencyHint) return;
      const freq = dom.newRecurFrequency ? dom.newRecurFrequency.value : 'monthly';
      if (freq === 'biweekly') {
        dom.recurFrequencyHint.innerHTML = '<strong style="color:var(--primary-light);">⚡ Every 2 Weeks:</strong> Recurs every 14 days from your start date (perfect for bi-weekly paychecks &amp; alternating weeks).';
      } else if (freq === 'semimonthly') {
        dom.recurFrequencyHint.innerHTML = '<strong style="color:var(--accent-cyan);">📅 Twice a Month:</strong> Automatically recurs on the 1st and 15th of each month (24 times/year).';
      } else if (freq === 'weekly') {
        dom.recurFrequencyHint.innerHTML = '<strong style="color:var(--text-secondary);">📆 Weekly:</strong> Recurs every 7 days from your start date.';
      } else if (freq === 'yearly') {
        dom.recurFrequencyHint.innerHTML = '<strong style="color:var(--text-secondary);">🎂 Yearly:</strong> Recurs once per year on the same date.';
      } else {
        dom.recurFrequencyHint.innerHTML = '<strong style="color:var(--text-muted);">🗓️ Monthly:</strong> Recurs once per month on this day.';
      }
    }

    if (dom.newRecurFrequency) {
      dom.newRecurFrequency.addEventListener('change', updateFrequencyHint);
    }

    if (dom.openAddRecurringBtn) {
      dom.openAddRecurringBtn.addEventListener('click', () => openModal());
    }

    if (dom.closeRecurringModalBtn) {
      dom.closeRecurringModalBtn.addEventListener('click', () => {
        dom.recurringModal.classList.add('hidden');
      });
    }

    if (dom.newRecurType) {
      dom.newRecurType.addEventListener('change', populateCategories);
    }

    if (dom.saveRecurringRuleBtn) {
      dom.saveRecurringRuleBtn.addEventListener('click', () => {
        const title = dom.newRecurTitle.value.trim();
        const amount = parseFloat(dom.newRecurAmount.value);
        if (!title) {
          alert('Please enter a bill or income name.');
          return;
        }
        if (isNaN(amount) || amount <= 0) {
          alert('Please enter a valid amount greater than 0.');
          return;
        }

        const type = dom.newRecurType.value;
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
      showToast('Export CSV', 'No transactions to export yet', 'info');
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

    showToast('Export Complete', 'Downloaded CSV file', 'download');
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

    showToast('Export Complete', 'Downloaded JSON backup', 'download');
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

        showToast('Restore Successful', `Imported ${state.transactions.length} transactions`, 'check');
      } catch (err) {
        alert('Invalid JSON backup file: ' + err.message);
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

    if (viewId === 'view-history') {
      renderHistoryFeed();
      renderRecurringList();
      renderRecurringSummary();
    } else if (viewId === 'view-analytics') {
      renderAnalytics();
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

    dom.savePreferencesBtn.addEventListener('click', () => saveGeneralSettings(true, 0));

    if (dom.pushSettingsNowBtn) {
      dom.pushSettingsNowBtn.addEventListener('click', () => {
        triggerHaptic(15);
        flushPendingSettingsSync();
        showCallout('Syncing budget preferences to Google Sheet...', 'success');
        showToast('Settings Synced', 'Budget & preferences pushed to Google Sheet', 'cloud');
      });
    }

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
    dom.saveSheetUrlBtn.addEventListener('click', saveGoogleSheetsUrl);
    dom.testSheetConnBtn.addEventListener('click', testGoogleSheetsConnection);
    dom.syncPendingBtn.addEventListener('click', () => {
      triggerHaptic(15);
      processSyncQueue();
    });

    dom.exportCsvBtn.addEventListener('click', exportToCsv);
    dom.exportJsonBtn.addEventListener('click', exportToJson);
    dom.importJsonInput.addEventListener('change', restoreFromJson);

    function clearAllTransactionsAction() {
      state.transactions = [];
      saveTransactions();
      sendClearAllSync();
      renderCategoryGrid();
      renderCategoryFilterPills();
      renderGlanceBar();
      renderHistoryFeed();
      renderAnalytics();
      renderCategoryLimitsEditor();
      showToast('All Cleared', 'Transactions cleared. Ready for real expenses!', 'check');
    }

    let resetConfirmTimeout = null;
    let isResetConfirming = false;

    if (dom.resetDataBtn) {
      dom.resetDataBtn.addEventListener('click', () => {
        triggerHaptic(20);
        if (!isResetConfirming) {
          isResetConfirming = true;
          dom.resetDataBtn.style.background = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
          dom.resetDataBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            Tap Again to Confirm Clear
          `;
          resetConfirmTimeout = setTimeout(() => {
            isResetConfirming = false;
            dom.resetDataBtn.style.background = '';
            dom.resetDataBtn.innerHTML = `
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
              Clear All Transactions (Start Fresh)
            `;
          }, 4500);
        } else {
          clearTimeout(resetConfirmTimeout);
          isResetConfirming = false;
          dom.resetDataBtn.style.background = '';
          dom.resetDataBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            Clear All Transactions (Start Fresh)
          `;
          clearAllTransactionsAction();
        }
      });
    }

    if (dom.forceUpdateBtn) {
      dom.forceUpdateBtn.addEventListener('click', async () => {
        triggerHaptic(25);
        showToast('Updating Budgie...', 'Clearing cache and reloading latest version...', 'refresh');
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
        showToast('Copy Note', 'See google-sheets-script.js in repository', 'info');
      }
    });

    dom.syncStatusBadge.addEventListener('click', () => {
      switchView('view-settings');
    });

    window.addEventListener('online', () => {
      showToast('Back Online', 'Flushing offline sync queue...', 'cloud');
      processSyncQueue();
    });

    window.addEventListener('offline', () => {
      updateSyncStatusBadge('offline');
    });

    window.addEventListener('keydown', (e) => {
      if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        return;
      }

      if (state.activeView === 'view-add') {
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
    loadData();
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
    setupRecurringManager();
    setupHistorySubTabs();
    setupHistoryPeriodNav();
    setupInsightsPeriodNav();
    setupEditTransactionModal();
    setupSavingsGoalsManager();
    renderRecurringList();
    renderRecurringSummary();
    checkAndProcessRecurring();
    setupVoiceRecognition();
    setupNavigation();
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

  window.__budgie = { state, dom, renderAnalytics, getMonthSpendMetrics, getMonthBudgetModel };

})();
