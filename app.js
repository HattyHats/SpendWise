(() => {
  "use strict";

  const CURRENT_KEY = "spendwise_current_v1";
  const SAVES_KEY = "spendwise_saves_v1";
  const LEGACY_KEY = "savings_and_spending_demo_v1";
  const THEME_KEY = "ss_theme";
  const MAX_AMOUNT_CENTS = 1_000_000_000;

  /* ---------------- Crisp Inline SVG Icons ---------------- */
  const ICON_PATHS = {
    wallet:
      '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    "piggy-bank":
      '<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>',
    "minus-circle":
      '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
    "plus-circle":
      '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    utensils:
      '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    receipt:
      '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    sparkles:
      '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    "shopping-bag":
      '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    fuel:
      '<line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/>',
    tag:
      '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    briefcase:
      '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    gift:
      '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    "rotate-ccw":
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    shield:
      '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    plane:
      '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    bike:
      '<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
    home:
      '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    car:
      '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    heart:
      '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    graduation:
      '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    download:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    upload:
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    "folder-clock":
      '<circle cx="16" cy="16" r="6"/><path d="M7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2"/><path d="M16 14v2l1 1"/>',
    "folder-open":
      '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
    "monitor-down":
      '<path d="M12 13V7"/><path d="m15 10-3 3-3-3"/><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sun:
      '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    pencil:
      '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    trash:
      '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    "check-circle":
      '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    alert:
      '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    save:
      '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>',
    share:
      '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>',
    smartphone:
      '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  };

  function svgIcon(name, size = 20, cls = "") {
    const path = ICON_PATHS[name] || ICON_PATHS.tag;
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${
      cls ? ` class="${cls}"` : ""
    }>${path}</svg>`;
  }

  /* ---------------- Categories & Icons ---------------- */
  const EXPENSE_CATEGORIES = [
    { name: "Food", icon: "utensils", cls: "cat-food" },
    { name: "Bills", icon: "receipt", cls: "cat-bills" },
    { name: "Fun", icon: "sparkles", cls: "cat-fun" },
    { name: "Shopping", icon: "shopping-bag", cls: "cat-shopping" },
    { name: "Gas", icon: "fuel", cls: "cat-gas" },
    { name: "Other", icon: "tag", cls: "cat-other" },
  ];

  const INCOME_CATEGORIES = [
    { name: "Paycheck", icon: "briefcase", cls: "cat-income" },
    { name: "Gift", icon: "gift", cls: "cat-gift" },
    { name: "Side Job", icon: "wallet", cls: "cat-income" },
    { name: "Refund", icon: "rotate-ccw", cls: "cat-gas" },
    { name: "Other", icon: "plus-circle", cls: "cat-other" },
  ];

  const GOAL_ICONS = [
    { key: "shield", label: "Emergency" },
    { key: "plane", label: "Trip" },
    { key: "bike", label: "Bike" },
    { key: "home", label: "Home" },
    { key: "car", label: "Car" },
    { key: "gift", label: "Gift" },
    { key: "heart", label: "Health" },
    { key: "graduation", label: "School" },
    { key: "piggy-bank", label: "General" },
    { key: "sparkles", label: "Wish" },
  ];

  function getCategoryMeta(category, type) {
    if (type === "save" || category === "Savings") {
      return { name: "Savings", icon: "piggy-bank", cls: "cat-save" };
    }
    const list = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    const lower = String(category || "").toLowerCase();
    return (
      list.find((c) => c.name.toLowerCase() === lower) ||
      [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].find(
        (c) => c.name.toLowerCase() === lower
      ) || { name: "Other", icon: "tag", cls: "cat-other" }
    );
  }

  /* ---------------- Escaping & Pure Integer Cents Math ---------------- */
  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
  }

  function parseDollarsToCents(raw) {
    const cleaned = String(raw || "")
      .trim()
      .replace(/[$,\s]/g, "");
    if (!cleaned || cleaned === ".") return null;
    if (!/^\d*(\.\d{0,2})?$/.test(cleaned)) return null;

    const parts = cleaned.split(".");
    const whole = parseInt(parts[0] || "0", 10);
    const cents = parseInt(((parts[1] || "") + "00").slice(0, 2), 10);
    if (!Number.isSafeInteger(whole) || !Number.isSafeInteger(cents)) return null;

    const total = whole * 100 + cents;
    if (total <= 0 || total > MAX_AMOUNT_CENTS) return null;
    return total;
  }

  function centsToInputString(cents) {
    const abs = Math.abs(Math.trunc(cents));
    const d = Math.floor(abs / 100);
    const r = abs % 100;
    return r === 0 ? String(d) : `${d}.${String(r).padStart(2, "0")}`;
  }

  function formatCents(cents, opts) {
    const safe = Math.trunc(cents);
    const neg = safe < 0;
    const abs = Math.abs(safe);
    const d = Math.floor(abs / 100);
    const r = abs % 100;
    const suffix = opts && opts.hideZeroCents && r === 0 ? "" : `.${String(r).padStart(2, "0")}`;
    const sign = neg ? "-" : opts && opts.showPlus && safe > 0 ? "+" : "";
    return `${sign}$${d.toLocaleString("en-US")}${suffix}`;
  }

  function recalculateGoals(goals, transactions) {
    const totals = new Map();
    for (const tx of transactions) {
      if (tx.type === "save" && tx.goalId) {
        totals.set(tx.goalId, (totals.get(tx.goalId) || 0) + Math.trunc(tx.amountCents));
      }
    }
    return goals.map((g) => ({ ...g, currentCents: totals.get(g.id) || 0 }));
  }

  function computeBalances(transactions, goals) {
    let income = 0;
    let spent = 0;
    let saved = 0;
    let linkedSaved = 0;
    const goalIds = new Set(goals.map((g) => g.id));

    for (const tx of transactions) {
      const amt = Math.trunc(tx.amountCents);
      if (tx.type === "income") income += amt;
      else if (tx.type === "expense") spent += amt;
      else if (tx.type === "save") {
        saved += amt;
        if (tx.goalId && goalIds.has(tx.goalId)) linkedSaved += amt;
      }
    }

    return {
      safeToSpendCents: income - spent - saved,
      totalSavedCents: saved,
      generalSavingsCents: Math.max(0, saved - linkedSaved),
      jarsTotalCents: linkedSaved,
    };
  }

  function goalPct(current, target) {
    if (target <= 0) return 0;
    return Math.min(100, Math.round((Math.max(0, current) / target) * 100));
  }

  /* ---------------- Sample Data ---------------- */
  function hoursAgo(h) {
    return new Date(Date.now() - h * 3600 * 1000).toISOString();
  }

  function createSampleData() {
    const emergencyId = "sample-goal-emergency";
    const vacationId = "sample-goal-vacation";
    const bikeId = "sample-goal-bike";

    const goals = [
      {
        id: emergencyId,
        name: "Emergency Fund",
        targetCents: 100000,
        currentCents: 25000,
        icon: "shield",
        isSample: true,
        createdAt: hoursAgo(96),
      },
      {
        id: vacationId,
        name: "Vacation",
        targetCents: 50000,
        currentCents: 12000,
        icon: "plane",
        isSample: true,
        createdAt: hoursAgo(72),
      },
      {
        id: bikeId,
        name: "New Bike",
        targetCents: 30000,
        currentCents: 6500,
        icon: "bike",
        isSample: true,
        createdAt: hoursAgo(48),
      },
    ];

    const transactions = [
      {
        id: "sample-tx-1",
        type: "expense",
        amountCents: 1450,
        category: "Food",
        note: "Lunch & coffee",
        goalId: null,
        isSample: true,
        createdAt: hoursAgo(0.5),
      },
      {
        id: "sample-tx-2",
        type: "save",
        amountCents: 2000,
        category: "Savings",
        note: "Added to Vacation",
        goalId: vacationId,
        isSample: true,
        createdAt: hoursAgo(2),
      },
      {
        id: "sample-tx-3",
        type: "expense",
        amountCents: 3825,
        category: "Gas",
        note: "Filled up the tank",
        goalId: null,
        isSample: true,
        createdAt: hoursAgo(4),
      },
      {
        id: "sample-tx-4",
        type: "expense",
        amountCents: 6480,
        category: "Food",
        note: "Weekly groceries",
        goalId: null,
        isSample: true,
        createdAt: hoursAgo(26),
      },
      {
        id: "sample-tx-5",
        type: "save",
        amountCents: 6500,
        category: "Savings",
        note: "Added to New Bike",
        goalId: bikeId,
        isSample: true,
        createdAt: hoursAgo(30),
      },
      {
        id: "sample-tx-6",
        type: "save",
        amountCents: 10000,
        category: "Savings",
        note: "Added to Vacation",
        goalId: vacationId,
        isSample: true,
        createdAt: hoursAgo(52),
      },
      {
        id: "sample-tx-7",
        type: "expense",
        amountCents: 8500,
        category: "Bills",
        note: "Internet & phone",
        goalId: null,
        isSample: true,
        createdAt: hoursAgo(74),
      },
      {
        id: "sample-tx-8",
        type: "save",
        amountCents: 25000,
        category: "Savings",
        note: "Added to Emergency Fund",
        goalId: emergencyId,
        isSample: true,
        createdAt: hoursAgo(76),
      },
      {
        id: "sample-tx-9",
        type: "income",
        amountCents: 145000,
        category: "Paycheck",
        note: "Bi-weekly paycheck",
        goalId: null,
        isSample: true,
        createdAt: hoursAgo(96),
      },
    ];

    return { transactions, goals };
  }

  /* ---------------- Browser Storage (Present & Saved Snapshots) ---------------- */
  function snapshotFingerprint(snap) {
    const t = snap.transactions
      .map(
        (x) =>
          `${x.id}|${x.type}|${x.amountCents}|${x.category}|${x.note || ""}|${
            x.goalId || ""
          }`
      )
      .sort()
      .join(";");
    const g = snap.goals
      .map((x) => `${x.id}|${x.name}|${x.targetCents}|${x.icon}`)
      .sort()
      .join(";");
    return `${t}##${g}`;
  }

  function defaultSaveName() {
    return new Date().toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function makeSaveRecord(name, snap, isAutoBackup) {
    const cleanGoals = recalculateGoals(snap.goals, snap.transactions);
    const cleanSnap = {
      transactions: snap.transactions.map((t) => ({ ...t })),
      goals: cleanGoals.map((g) => ({ ...g })),
    };
    const b = computeBalances(cleanSnap.transactions, cleanSnap.goals);
    return {
      id: makeId(),
      name: String(name || "").trim().slice(0, 60) || defaultSaveName(),
      savedAt: new Date().toISOString(),
      isAutoBackup: Boolean(isAutoBackup),
      safeToSpendCents: b.safeToSpendCents,
      totalSavedCents: b.totalSavedCents,
      transactionCount: cleanSnap.transactions.length,
      goalCount: cleanSnap.goals.length,
      snapshot: cleanSnap,
    };
  }

  function loadCurrent() {
    try {
      let raw = localStorage.getItem(CURRENT_KEY);
      if (!raw) {
        const legacy = localStorage.getItem(LEGACY_KEY);
        if (legacy) {
          raw = legacy;
          localStorage.setItem(CURRENT_KEY, legacy);
        }
      }
      if (!raw) {
        const seeded = createSampleData();
        saveCurrent(seeded);
        return seeded;
      }
      const parsed = JSON.parse(raw);
      if (
        !parsed ||
        !Array.isArray(parsed.transactions) ||
        !Array.isArray(parsed.goals)
      ) {
        const seeded = createSampleData();
        saveCurrent(seeded);
        return seeded;
      }
      return {
        transactions: parsed.transactions,
        goals: recalculateGoals(parsed.goals, parsed.transactions),
      };
    } catch {
      return createSampleData();
    }
  }

  function saveCurrent(snap) {
    try {
      localStorage.setItem(CURRENT_KEY, JSON.stringify(snap));
    } catch {}
  }

  function loadSaves() {
    try {
      const raw = localStorage.getItem(SAVES_KEY);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr
        .filter((r) => r && typeof r.id === "string" && r.snapshot)
        .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));
    } catch {
      return [];
    }
  }

  function persistSaves(list) {
    try {
      localStorage.setItem(SAVES_KEY, JSON.stringify(list));
    } catch {}
  }

  /* ---------------- CSV & JSON Backup Export ---------------- */
  function escapeCsvCell(val) {
    const s = String(val ?? "");
    const safe = /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    const goalMap = new Map(state.goals.map((g) => [g.id, g.name]));
    const headers = [
      "Date",
      "Type",
      "Category",
      "Savings Jar",
      "Amount (USD)",
      "Amount (Cents)",
      "Note",
    ];
    const rows = [headers.map(escapeCsvCell).join(",")];
    const sorted = [...state.transactions].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    for (const tx of sorted) {
      const typeLabel =
        tx.type === "expense"
          ? "Spent"
          : tx.type === "income"
            ? "Added"
            : "Saved";
      const signed = tx.type === "expense" ? -tx.amountCents : tx.amountCents;
      const jar = tx.goalId
        ? goalMap.get(tx.goalId) || "General Savings"
        : tx.type === "save"
          ? "General Savings"
          : "";
      const dateStr = new Date(tx.createdAt)
        .toISOString()
        .slice(0, 19)
        .replace("T", " ");
      rows.push(
        [
          dateStr,
          typeLabel,
          tx.category,
          jar,
          formatCents(signed),
          String(signed),
          tx.note || "",
        ]
          .map(escapeCsvCell)
          .join(",")
      );
    }

    const today = new Date().toISOString().slice(0, 10);
    downloadFile(
      rows.join("\r\n") + "\r\n",
      `spendwise-${today}.csv`,
      "text/csv;charset=utf-8;"
    );
    showToast("Downloaded SpendWise CSV file");
  }

  function exportJsonBackup() {
    const payload = JSON.stringify(
      {
        app: "SpendWise",
        version: 1,
        exportedAt: new Date().toISOString(),
        current: { transactions: state.transactions, goals: state.goals },
        saves: state.saves,
      },
      null,
      2
    );
    const today = new Date().toISOString().slice(0, 10);
    downloadFile(
      payload,
      `spendwise-backup-${today}.json`,
      "application/json;charset=utf-8;"
    );
    showToast("Downloaded SpendWise backup file");
  }

  /* ---------------- App State ---------------- */
  const initialData = loadCurrent();
  const state = {
    transactions: initialData.transactions,
    goals: initialData.goals,
    saves: loadSaves(),
    filter: "all",
    isDark: document.documentElement.classList.contains("dark"),
    pulseBalance: false,
    // PWA install
    deferredPrompt: null,
    isInstalled: false,
    isIosSafari: false,
    // Active modal
    modal: null, // null | { kind: 'tx' | 'goal' | 'saveload' | 'install', ... }
    // Toast
    toast: null,
    toastTimer: null,
  };

  /* ---------------- State Mutations & Undo ---------------- */
  function commitDashboard(nextTxs, nextGoals, shouldPulse = true) {
    state.transactions = nextTxs;
    state.goals = recalculateGoals(nextGoals, nextTxs);
    state.pulseBalance = shouldPulse;
    saveCurrent({ transactions: state.transactions, goals: state.goals });
    render();
    state.pulseBalance = false;
  }

  function showToast(message, onUndo, durationMs = 8500) {
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toast = { message, onUndo };
    renderToast();
    state.toastTimer = setTimeout(() => {
      state.toast = null;
      renderToast();
    }, durationMs);
  }

  function dismissToast() {
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = null;
    state.toast = null;
    renderToast();
  }

  function maybeAutoBackup(label) {
    if (state.transactions.length === 0 && state.goals.length === 0) return;
    const snap = { transactions: state.transactions, goals: state.goals };
    const fp = snapshotFingerprint(snap);
    if (state.saves.some((s) => snapshotFingerprint(s.snapshot) === fp)) return;
    const rec = makeSaveRecord(label, snap, true);
    state.saves = [rec, ...state.saves].slice(0, 50);
    persistSaves(state.saves);
  }

  /* ---------------- Date Formatting ---------------- */
  function dayGroupLabel(iso) {
    const d = new Date(iso);
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const diff = Math.round((todayStart - targetStart) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    return d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }

  function formatTime(iso) {
    return new Date(iso).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function formatSavedDate(iso) {
    return new Date(iso).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  /* ---------------- Render Main Screen ---------------- */
  const appRoot = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastRoot = document.getElementById("toast-root");

  function render() {
    const balances = computeBalances(state.transactions, state.goals);
    const hasSample =
      state.transactions.some((t) => t.isSample) ||
      state.goals.some((g) => g.isSample);
    const fundedCount = state.goals.filter((g) => g.currentCents > 0).length;
    const isNeg = balances.safeToSpendCents < 0;

    const savedSubtitle =
      balances.totalSavedCents === 0
        ? "Ready for your first deposit"
        : fundedCount > 0 && balances.generalSavingsCents > 0
          ? `In ${fundedCount} ${fundedCount === 1 ? "jar" : "jars"} & General Savings`
          : fundedCount === 1
            ? "Growing in 1 savings jar"
            : fundedCount > 1
              ? `Growing across ${fundedCount} jars`
              : "Set aside in General Savings";

    const popCls = state.pulseBalance ? " pop" : "";

    appRoot.innerHTML = `
      <header class="header">
        <div class="brand">
          <img src="./icons/logo-96.png" alt="SpendWise logo" width="48" height="48" class="brand-logo" />
          <div>
            <h1 class="brand-title">Spend<span class="brand-accent">Wise</span></h1>
            <p class="brand-sub">Saved in your browser · No sign-in</p>
          </div>
        </div>

        <div class="header-controls">
          ${
            !state.isInstalled
              ? `<button type="button" class="hdr-btn hdr-btn-grow hdr-btn-install" data-action="install" title="${
                  state.deferredPrompt
                    ? "Install SpendWise as a Chrome App"
                    : "How to install SpendWise as an app"
                }">
                  ${svgIcon("monitor-down", 16)}
                  <span>Install</span>
                </button>`
              : ""
          }
          <button type="button" class="hdr-btn hdr-btn-grow hdr-btn-saveload" data-action="open-saveload">
            ${svgIcon("folder-clock", 16)}
            <span>Save &amp; Load</span>
            ${
              state.saves.length > 0
                ? `<span class="count-badge tabular">${state.saves.length}</span>`
                : ""
            }
          </button>
          <button type="button" class="hdr-btn hdr-btn-icon hdr-btn-csv" data-action="export-csv" ${
            state.transactions.length === 0 ? "disabled" : ""
          } aria-label="Export all activity as CSV" title="Download all data as CSV">
            ${svgIcon("download", 16)}
            <span class="hdr-csv-label">CSV</span>
          </button>
          <button type="button" class="hdr-btn hdr-btn-icon hdr-btn-theme" data-action="toggle-theme" aria-label="${
            state.isDark ? "Switch to light mode" : "Switch to dark mode"
          }" title="${
      state.isDark ? "Switch to light mode" : "Switch to dark mode"
    }">
            ${svgIcon(state.isDark ? "sun" : "moon", 19)}
          </button>
        </div>
      </header>

      ${
        hasSample
          ? `<div class="sample-banner">
              <div class="sample-banner-text">
                ${svgIcon("sparkles", 16, "sample-banner-icon")}
                <span>Using sample numbers to explore — ready to start fresh?</span>
              </div>
              <button type="button" class="sample-clear-btn" data-action="clear-sample">
                ${svgIcon("trash", 14)}
                <span>Clear Sample Data</span>
              </button>
            </div>`
          : ""
      }

      <main class="main-stack">
        <!-- Hero Balance Card -->
        <section class="hero-card" aria-label="Account balances">
          <div class="hero-grid">
            <div class="hero-panel hero-spend">
              <div class="hero-label">
                ${svgIcon("wallet", 16)}
                <span>Safe to Spend</span>
              </div>
              <div class="hero-amount tabular${isNeg ? " hero-amount-negative" : ""}${popCls}">
                ${formatCents(balances.safeToSpendCents)}
              </div>
              <p class="hero-caption${isNeg ? " hero-caption-negative" : ""}">
                ${
                  isNeg
                    ? "Spent past your balance — add money when ready"
                    : "Available for everyday spending"
                }
              </p>
            </div>

            <div class="hero-panel hero-saved">
              <div class="hero-label">
                ${svgIcon("piggy-bank", 16)}
                <span>Total Saved</span>
              </div>
              <div class="hero-amount-saved tabular${popCls}">
                ${formatCents(balances.totalSavedCents)}
              </div>
              <p class="hero-caption">${escHtml(savedSubtitle)}</p>
            </div>
          </div>
        </section>

        <!-- Primary Action Bar -->
        <section class="action-bar" aria-label="Quick money actions">
          <button type="button" class="action-btn action-btn-spend" data-action="open-tx" data-mode="expense">
            ${svgIcon("minus-circle", 28)}
            <span class="action-btn-title">− Spent</span>
            <span class="action-btn-sub">I Spent Money</span>
          </button>
          <button type="button" class="action-btn action-btn-add" data-action="open-tx" data-mode="income">
            ${svgIcon("plus-circle", 28)}
            <span class="action-btn-title">+ Added</span>
            <span class="action-btn-sub">I Got Paid</span>
          </button>
          <button type="button" class="action-btn action-btn-save" data-action="open-tx" data-mode="save">
            ${svgIcon("piggy-bank", 28)}
            <span class="action-btn-title">Save Money</span>
            <span class="action-btn-sub">Put in Savings</span>
          </button>
        </section>

        <!-- Savings Jars -->
        ${renderSavingsSection(balances.generalSavingsCents)}

        <!-- Recent Activity Feed -->
        ${renderActivitySection()}
      </main>
    `;
  }

  function renderSavingsSection(generalSavingsCents) {
    let body = "";
    if (state.goals.length === 0) {
      body = `
        <div class="empty-card">
          <div class="empty-icon">${svgIcon("piggy-bank", 24)}</div>
          <p class="empty-title">No savings jars yet</p>
          <p class="empty-desc">Create a jar for something special like an Emergency Fund, Vacation, or New Bike.</p>
          <button type="button" class="empty-cta" data-action="new-goal">
            ${svgIcon("plus", 16)}
            <span>Create Your First Jar</span>
          </button>
        </div>
      `;
    } else {
      const cards = state.goals
        .map((g) => {
          const pct = goalPct(g.currentCents, g.targetCents);
          const reached = g.currentCents >= g.targetCents && g.targetCents > 0;
          return `
            <div class="jar-card">
              <div>
                <div class="jar-top">
                  <div class="jar-info">
                    <div class="jar-icon-wrap${reached ? " jar-icon-reached" : ""}">
                      ${svgIcon(g.icon, 24)}
                    </div>
                    <div style="min-width:0">
                      <div class="jar-name-row">
                        <h3 class="jar-name">${escHtml(g.name)}</h3>
                        ${
                          reached
                            ? `<span class="reached-badge">${svgIcon("check-circle", 13)} Goal Reached!</span>`
                            : ""
                        }
                      </div>
                      <p class="jar-numbers tabular">
                        <span class="jar-current">${formatCents(g.currentCents)}</span>
                        <span class="jar-target"> of ${formatCents(g.targetCents, { hideZeroCents: true })}</span>
                      </p>
                    </div>
                  </div>
                  <div class="icon-actions">
                    <button type="button" class="icon-btn" data-action="edit-goal" data-id="${escHtml(g.id)}" aria-label="Edit ${escHtml(g.name)} jar" title="Edit jar">
                      ${svgIcon("pencil", 16)}
                    </button>
                    <button type="button" class="icon-btn icon-btn-danger" data-action="delete-goal" data-id="${escHtml(g.id)}" aria-label="Delete ${escHtml(g.name)} jar" title="Delete jar">
                      ${svgIcon("trash", 16)}
                    </button>
                  </div>
                </div>

                <div class="progress-row">
                  <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escHtml(g.name)} savings progress">
                    <div class="progress-fill${reached ? " progress-fill-reached" : ""}" style="width:${pct}%"></div>
                  </div>
                  <span class="progress-pct tabular">${pct}%</span>
                </div>
              </div>

              <div class="quick-add-row">
                <button type="button" class="quick-pill tabular" data-action="quick-save" data-id="${escHtml(g.id)}" data-cents="500">+$5</button>
                <button type="button" class="quick-pill tabular" data-action="quick-save" data-id="${escHtml(g.id)}" data-cents="1000">+$10</button>
                <button type="button" class="quick-pill tabular" data-action="quick-save" data-id="${escHtml(g.id)}" data-cents="2000">+$20</button>
                <button type="button" class="quick-pill quick-pill-custom" data-action="custom-save" data-id="${escHtml(g.id)}">Custom</button>
              </div>
            </div>
          `;
        })
        .join("");

      body = `<div class="jars-grid${
        state.goals.length > 1 ? " jars-grid-multi" : ""
      }">${cards}</div>`;
    }

    const generalRow =
      generalSavingsCents > 0
        ? `<div class="general-savings-bar">
            <div class="general-savings-left">
              ${svgIcon("piggy-bank", 20)}
              <span>General Savings Bucket</span>
            </div>
            <span class="general-savings-amt tabular">${formatCents(generalSavingsCents)}</span>
          </div>`
        : "";

    return `
      <section aria-label="Savings jars">
        <div class="section-head">
          <div>
            <h2 class="section-title">Savings Jars</h2>
            <p class="section-sub">Tap an amount to drop money right into a jar</p>
          </div>
          <button type="button" class="new-jar-btn" data-action="new-goal">
            ${svgIcon("plus", 16)}
            <span>New Jar</span>
          </button>
        </div>
        ${body}
        ${generalRow}
      </section>
    `;
  }

  function renderActivitySection() {
    const filters = [
      { value: "all", label: "All" },
      { value: "expense", label: "Spent" },
      { value: "income", label: "Added" },
      { value: "save", label: "Saved" },
    ];

    const goalMap = new Map(state.goals.map((g) => [g.id, g.name]));
    const filtered = state.transactions
      .filter((tx) => state.filter === "all" || tx.type === state.filter)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const groups = [];
    for (const tx of filtered) {
      const label = dayGroupLabel(tx.createdAt);
      const last = groups[groups.length - 1];
      if (last && last.label === label) last.items.push(tx);
      else groups.push({ label, items: [tx] });
    }

    let listHtml = "";
    if (groups.length === 0) {
      const emptyTitle =
        state.filter === "all"
          ? "No activity yet"
          : `No ${
              state.filter === "expense"
                ? "spending"
                : state.filter === "income"
                  ? "added money"
                  : "savings"
            } yet`;
      listHtml = `
        <div class="empty-card">
          <div class="empty-icon empty-icon-neutral">${svgIcon("receipt", 24)}</div>
          <p class="empty-title">${emptyTitle}</p>
          <p class="empty-desc">Tap one of the big buttons above to log your first entry in seconds.</p>
        </div>
      `;
    } else {
      listHtml = groups
        .map((group) => {
          const rows = group.items
            .map((tx) => {
              const meta = getCategoryMeta(tx.category, tx.type);
              const goalName = tx.goalId ? goalMap.get(tx.goalId) : null;
              const title =
                tx.type === "save"
                  ? goalName
                    ? `Saved to ${goalName}`
                    : "Saved to General Savings"
                  : tx.category;
              const amtDisp =
                tx.type === "expense"
                  ? `-${formatCents(tx.amountCents)}`
                  : tx.type === "income"
                    ? `+${formatCents(tx.amountCents)}`
                    : formatCents(tx.amountCents);
              const amtCls =
                tx.type === "expense"
                  ? "amt-expense"
                  : tx.type === "income"
                    ? "amt-income"
                    : "amt-save";

              const redundantNote =
                tx.note &&
                tx.type === "save" &&
                goalName &&
                (tx.note.toLowerCase() === `added to ${goalName.toLowerCase()}` ||
                  tx.note.toLowerCase() === goalName.toLowerCase());
              const noteText = tx.note && !redundantNote ? tx.note : null;

              return `
                <li class="tx-row">
                  <div class="tx-left">
                    <div class="tx-cat-icon ${meta.cls}">
                      ${svgIcon(meta.icon, 20)}
                    </div>
                    <div class="tx-meta">
                      <p class="tx-title">${escHtml(title)}</p>
                      <p class="tx-sub">
                        ${
                          noteText
                            ? `<span>${escHtml(noteText)}</span> · `
                            : ""
                        }<span>${formatTime(tx.createdAt)}</span>
                      </p>
                    </div>
                  </div>
                  <div class="tx-right">
                    <div class="tx-amt-wrap">
                      <p class="tx-amt tabular ${amtCls}">${amtDisp}</p>
                      ${tx.type === "save" ? `<span class="saved-tag">Saved</span>` : ""}
                    </div>
                    <div class="icon-actions">
                      <button type="button" class="icon-btn" data-action="edit-tx" data-id="${escHtml(tx.id)}" aria-label="Edit ${escHtml(title)}" title="Edit">
                        ${svgIcon("pencil", 16)}
                      </button>
                      <button type="button" class="icon-btn icon-btn-danger" data-action="delete-tx" data-id="${escHtml(tx.id)}" aria-label="Delete ${escHtml(title)}" title="Delete">
                        ${svgIcon("trash", 16)}
                      </button>
                    </div>
                  </div>
                </li>
              `;
            })
            .join("");

          return `
            <div class="day-group">
              <h3 class="day-label">${escHtml(group.label)}</h3>
              <ul class="tx-list">${rows}</ul>
            </div>
          `;
        })
        .join("");
    }

    return `
      <section aria-label="Recent activity">
        <div class="section-head">
          <h2 class="section-title">Recent Activity</h2>
          <div class="filter-tabs" role="tablist" aria-label="Filter activity">
            ${filters
              .map(
                (f) => `<button type="button" role="tab" aria-selected="${
                  state.filter === f.value
                }" class="filter-tab${
                  state.filter === f.value ? " active" : ""
                }" data-action="set-filter" data-filter="${f.value}">${f.label}</button>`
              )
              .join("")}
          </div>
        </div>
        ${listHtml}
      </section>
    `;
  }

  /* ---------------- Render Modals ---------------- */
  function openModal(modal) {
    state.modal = modal;
    renderModal();
    if (modal && modal.kind === "tx") {
      setTimeout(() => document.getElementById("tx-amount")?.focus(), 40);
    } else if (modal && modal.kind === "goal") {
      setTimeout(() => document.getElementById("goal-name")?.focus(), 40);
    }
  }

  function closeModal() {
    state.modal = null;
    modalRoot.innerHTML = "";
  }

  function renderModal() {
    const m = state.modal;
    if (!m) {
      modalRoot.innerHTML = "";
      return;
    }

    if (m.kind === "tx") renderTxModal(m);
    else if (m.kind === "goal") renderGoalModal(m);
    else if (m.kind === "saveload") renderSaveLoadModal(m);
    else if (m.kind === "install") renderInstallModal();
  }

  function renderTxModal(m) {
    const type = m.type;
    const isEdit = Boolean(m.editingId);
    const parsedCents = parseDollarsToCents(m.amountText);
    const balances = computeBalances(state.transactions, state.goals);
    const willDip =
      !isEdit &&
      (type === "expense" || type === "save") &&
      parsedCents !== null &&
      balances.safeToSpendCents - parsedCents < 0;

    const heading = isEdit
      ? type === "expense"
        ? "Edit Expense"
        : type === "income"
          ? "Edit Added Money"
          : "Edit Savings Move"
      : type === "expense"
        ? "I Spent Money"
        : type === "income"
          ? "I Got Paid"
          : "Put in Savings";

    const chips =
      type === "expense"
        ? [5, 10, 20, 50]
        : type === "income"
          ? [20, 50, 100, 500]
          : [5, 10, 20, 50, 100];

    const selectedGoal = state.goals.find((g) => g.id === m.goalId);
    const amtLabel = parsedCents ? formatCents(parsedCents) : "";
    const submitLabel = isEdit
      ? amtLabel
        ? `Save Changes (${amtLabel})`
        : "Save Changes"
      : type === "expense"
        ? amtLabel
          ? `Log ${amtLabel} for ${m.category || "Expense"}`
          : "Log Expense"
        : type === "income"
          ? amtLabel
            ? `Add ${amtLabel} to Safe to Spend`
            : "Add Money"
          : amtLabel
            ? `Save ${amtLabel} to ${selectedGoal ? selectedGoal.name : "General Savings"}`
            : `Save to ${selectedGoal ? selectedGoal.name : "General Savings"}`;

    let secondInputHtml = "";
    if (type === "expense" || type === "income") {
      const list = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
      const selCls = type === "expense" ? "selected-expense" : "selected-income";
      secondInputHtml = `
        <div>
          <span class="field-label">${
            type === "expense" ? "2. What was it for?" : "2. Where did it come from?"
          }</span>
          <div class="cat-grid">
            ${list
              .map(
                (c) => `<button type="button" class="cat-tile${
                  m.category === c.name ? " " + selCls : ""
                }" data-tx-cat="${escHtml(c.name)}" aria-pressed="${
                  m.category === c.name
                }">
                  <span class="cat-tile-icon ${c.cls}">${svgIcon(c.icon, 18)}</span>
                  <span>${escHtml(c.name)}</span>
                </button>`
              )
              .join("")}
          </div>
        </div>
      `;
    } else {
      secondInputHtml = `
        <div>
          <span class="field-label">2. Which savings jar?</span>
          <div class="goal-pick-grid">
            ${state.goals
              .map(
                (g) => `<button type="button" class="goal-pick-btn${
                  m.goalId === g.id ? " selected" : ""
                }" data-tx-goal="${escHtml(g.id)}" aria-pressed="${
                  m.goalId === g.id
                }">
                  <span class="cat-tile-icon cat-save" style="flex-shrink:0">${svgIcon(
                    g.icon,
                    18
                  )}</span>
                  <span style="min-width:0">
                    <span class="goal-pick-name">${escHtml(g.name)}</span>
                    <span class="goal-pick-sub tabular">${formatCents(
                      g.currentCents
                    )} saved</span>
                  </span>
                </button>`
              )
              .join("")}
            <button type="button" class="goal-pick-btn${
              m.goalId === null ? " selected" : ""
            }" data-tx-goal="" aria-pressed="${m.goalId === null}">
              <span class="cat-tile-icon cat-save" style="flex-shrink:0">${svgIcon(
                "piggy-bank",
                18
              )}</span>
              <span style="min-width:0">
                <span class="goal-pick-name">General Savings</span>
                <span class="goal-pick-sub">No specific jar</span>
              </span>
            </button>
          </div>
        </div>
      `;
    }

    const notePlaceholder =
      type === "expense"
        ? "e.g. Trader Joe's, coffee with Sam..."
        : type === "income"
          ? "e.g. Friday paycheck, birthday gift..."
          : "e.g. Monthly savings transfer...";

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop="true" role="dialog" aria-modal="true" aria-labelledby="tx-modal-title">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 id="tx-modal-title" class="modal-title">${escHtml(heading)}</h2>
            <button type="button" class="modal-close" data-action="close-modal" aria-label="Close">
              ${svgIcon("x", 20)}
            </button>
          </div>

          <form id="tx-form" class="form-stack">
            <div>
              <label for="tx-amount" class="field-label">1. How much?</label>
              <div class="amount-box">
                <span class="amount-dollar" aria-hidden="true">$</span>
                <input id="tx-amount" class="amount-input tabular" type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${escHtml(
                  m.amountText
                )}" />
              </div>
              <div class="chips-row">
                ${chips
                  .map(
                    (amt) =>
                      `<button type="button" class="chip-btn tabular" data-tx-chip="${amt}">$${amt}</button>`
                  )
                  .join("")}
              </div>
              ${m.error ? `<p class="error-note">${escHtml(m.error)}</p>` : ""}
            </div>

            ${secondInputHtml}

            <div>
              <label for="tx-note" class="field-label">Note <span style="font-weight:400">(optional)</span></label>
              <input id="tx-note" class="text-input" type="text" maxlength="120" value="${escHtml(
                m.note
              )}" placeholder="${notePlaceholder}" />
            </div>

            ${
              willDip
                ? `<p class="warning-note">Heads up: This is more than your current Safe to Spend (${formatCents(
                    balances.safeToSpendCents
                  )}), so it will show a negative balance until you add income.</p>`
                : ""
            }

            <button type="submit" id="tx-submit-btn" class="submit-btn submit-${type}">
              ${escHtml(submitLabel)}
            </button>
          </form>
        </div>
      </div>
    `;
  }

  function renderGoalModal(m) {
    const isEdit = Boolean(m.editingId);
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop="true" role="dialog" aria-modal="true" aria-labelledby="goal-modal-title">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 id="goal-modal-title" class="modal-title">${
              isEdit ? "Edit Savings Jar" : "New Savings Jar"
            }</h2>
            <button type="button" class="modal-close" data-action="close-modal" aria-label="Close">
              ${svgIcon("x", 20)}
            </button>
          </div>

          <form id="goal-form" class="form-stack">
            <div>
              <label for="goal-name" class="field-label">What are you saving for?</label>
              <input id="goal-name" class="text-input" type="text" maxlength="45" value="${escHtml(
                m.name
              )}" placeholder="e.g. Emergency Fund, Vacation, New Bike" />
            </div>

            <div>
              <label for="goal-target" class="field-label">Goal Amount</label>
              <div class="amount-box">
                <span class="amount-dollar" aria-hidden="true">$</span>
                <input id="goal-target" class="amount-input tabular" type="text" inputmode="decimal" value="${escHtml(
                  m.targetText
                )}" placeholder="500" />
              </div>
              <div class="chips-row">
                ${[100, 300, 500, 1000]
                  .map(
                    (amt) =>
                      `<button type="button" class="chip-btn tabular" data-goal-chip="${amt}">$${amt.toLocaleString()}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div>
              <span class="field-label">Pick an icon</span>
              <div class="icon-pick-grid">
                ${GOAL_ICONS.map(
                  (ic) => `<button type="button" class="icon-pick-tile${
                    m.icon === ic.key ? " selected" : ""
                  }" data-goal-icon="${ic.key}" aria-pressed="${
                    m.icon === ic.key
                  }">
                    ${svgIcon(ic.key, 19)}
                    <span>${ic.label}</span>
                  </button>`
                ).join("")}
              </div>
            </div>

            ${m.error ? `<p class="error-note">${escHtml(m.error)}</p>` : ""}

            <button type="submit" class="submit-btn submit-save">
              ${isEdit ? "Save Jar Changes" : "Create Savings Jar"}
            </button>
          </form>
        </div>
      </div>
    `;
  }

  function renderSaveLoadModal(m) {
    const b = computeBalances(state.transactions, state.goals);
    const isEmpty = state.transactions.length === 0 && state.goals.length === 0;

    const savesHtml =
      state.saves.length === 0
        ? `<div class="empty-card" style="padding:20px 16px;margin-top:8px">
            <p class="empty-title" style="margin-top:0">No saved snapshots yet</p>
            <p class="empty-desc">Your present screen is always auto-saved. Tap <strong>Save Now</strong> above whenever you want a checkpoint you can return to later.</p>
          </div>`
        : `<ul class="saves-list">
            ${state.saves
              .map(
                (item) => `<li class="save-item">
                  <div style="min-width:0">
                    <p class="save-item-name">
                      ${escHtml(item.name)}
                      ${
                        item.isAutoBackup
                          ? `<span class="auto-pill">Auto-backup</span>`
                          : ""
                      }
                    </p>
                    <p class="save-item-date">${formatSavedDate(item.savedAt)}</p>
                    <p class="save-item-stats tabular">
                      Spend: ${formatCents(item.safeToSpendCents)} ·
                      <span style="color:var(--emerald-text)">Saved: ${formatCents(
                        item.totalSavedCents
                      )}</span> ·
                      ${item.transactionCount} ${
                        item.transactionCount === 1 ? "entry" : "entries"
                      }, ${item.goalCount} ${item.goalCount === 1 ? "jar" : "jars"}
                    </p>
                  </div>
                  <div class="save-item-actions">
                    <button type="button" class="load-btn" data-action="load-save" data-id="${escHtml(
                      item.id
                    )}">
                      ${svgIcon("folder-open", 15)}
                      <span>Load</span>
                    </button>
                    <button type="button" class="icon-btn icon-btn-danger" style="border:1px solid var(--border);background:var(--surface)" data-action="delete-save" data-id="${escHtml(
                      item.id
                    )}" aria-label="Erase saved snapshot ${escHtml(
                  item.name
                )}" title="Erase this save">
                      ${svgIcon("trash", 15)}
                    </button>
                  </div>
                </li>`
              )
              .join("")}
          </ul>`;

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop="true" role="dialog" aria-modal="true" aria-labelledby="saveload-modal-title">
        <div class="modal-sheet">
          <div class="modal-header">
            <div class="modal-title-group">
              <div class="jar-icon-wrap" style="width:40px;height:40px;border-radius:14px">
                ${svgIcon("folder-clock", 20)}
              </div>
              <div>
                <h2 id="saveload-modal-title" class="modal-title">Save &amp; Load Data</h2>
                <p class="modal-subtitle">Stored right in your browser — no account needed</p>
              </div>
            </div>
            <button type="button" class="modal-close" data-action="close-modal" aria-label="Close">
              ${svgIcon("x", 20)}
            </button>
          </div>

          <div class="form-stack">
            <form id="save-snapshot-form" class="save-box">
              <div class="save-box-head">
                <span class="save-box-title">Save Current Snapshot</span>
                <span class="save-box-preview tabular">Spend ${formatCents(
                  b.safeToSpendCents
                )} · Saved ${formatCents(b.totalSavedCents)}</span>
              </div>
              <p class="save-box-help">Save your present numbers so you can load them back anytime later.</p>
              <div class="save-input-row">
                <input id="save-name-input" class="text-input" type="text" maxlength="60" value="${escHtml(
                  m.saveName || ""
                )}" placeholder="Name this save (optional, e.g. Dec Budget)" aria-label="Name this save" style="background:var(--surface)" />
                <button type="submit" class="save-now-btn">
                  ${svgIcon("save", 16)}
                  <span>Save Now</span>
                </button>
              </div>
            </form>

            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                <span class="field-label" style="margin:0;text-transform:uppercase;font-size:0.78rem;letter-spacing:0.04em">
                  Saved Snapshots (${state.saves.length})
                </span>
                ${
                  state.saves.length > 0
                    ? `<span style="font-size:0.75rem;color:var(--text-muted)">Loading auto-saves your current screen first</span>`
                    : ""
                }
              </div>
              ${savesHtml}
            </div>

            <div style="border-top:1px solid var(--border);padding-top:16px">
              <span class="field-label" style="text-transform:uppercase;font-size:0.72rem;letter-spacing:0.05em;color:var(--text-muted)">File Backup &amp; Extras</span>
              <div class="extras-grid">
                <button type="button" class="secondary-btn" data-action="download-backup">
                  ${svgIcon("download", 16)}
                  <span>Download Backup</span>
                </button>
                <button type="button" class="secondary-btn" data-action="trigger-import">
                  ${svgIcon("upload", 16)}
                  <span>Load File</span>
                </button>
                <input id="backup-file-input" type="file" accept=".json,application/json" style="display:none" />
              </div>
              ${
                isEmpty
                  ? `<button type="button" class="sample-restore-btn" data-action="load-sample">
                      ${svgIcon("sparkles", 16)}
                      <span>Load Sample Numbers</span>
                    </button>`
                  : ""
              }
              ${
                m.importError
                  ? `<p class="error-note">${escHtml(m.importError)}</p>`
                  : ""
              }
            </div>

            <div class="erase-box">
              <div class="erase-title">
                ${svgIcon("alert", 16)}
                <span>Erase Browser Data</span>
              </div>
              <div class="erase-grid">
                <button type="button" class="erase-current-btn" data-action="erase-current" ${
                  isEmpty ? "disabled" : ""
                }>
                  ${svgIcon("rotate-ccw", 15)}
                  <span>Erase Current Screen</span>
                </button>
                ${
                  !m.confirmEraseAll
                    ? `<button type="button" class="erase-all-btn" data-action="arm-erase-all" ${
                        isEmpty && state.saves.length === 0 ? "disabled" : ""
                      }>
                        ${svgIcon("trash", 15)}
                        <span>Erase All Saved Data</span>
                      </button>`
                    : `<button type="button" class="erase-all-btn confirm" data-action="confirm-erase-all">
                        ${svgIcon("trash", 15)}
                        <span>Tap Again to Erase All</span>
                      </button>`
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderInstallModal() {
    const content = state.isIosSafari
      ? `<div class="guide-card guide-card-emerald">
          <div style="display:flex;align-items:center;gap:8px;font-weight:800;color:var(--emerald-heading)">
            ${svgIcon("share", 16)}
            <span>On iPhone &amp; iPad (Safari)</span>
          </div>
          <ol>
            <li>Tap the <strong>Share</strong> button at the bottom (or top) of Safari.</li>
            <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
            <li>Tap <strong>Add</strong> — SpendWise now opens full-screen from your home screen!</li>
          </ol>
        </div>`
      : `<div class="guide-card guide-card-emerald">
          <div style="display:flex;align-items:center;gap:8px;font-weight:800;color:var(--emerald-heading)">
            ${svgIcon("monitor-down", 16)}
            <span>On Chrome Desktop (Windows, Mac, Chromebook)</span>
          </div>
          <ol>
            <li>Look at the right side of Chrome's address bar for the <strong>Install SpendWise</strong> icon.</li>
            <li>Or open the Chrome menu (<strong>⋮</strong>) → <strong>Cast, save, and share</strong> → <strong>Install page as app</strong>.</li>
          </ol>
        </div>
        <div class="guide-card">
          <div style="display:flex;align-items:center;gap:8px;font-weight:800">
            ${svgIcon("smartphone", 16)}
            <span>On Android &amp; iPhone / iPad</span>
          </div>
          <p style="margin:8px 0 0">
            <strong>Android Chrome:</strong> Tap the menu (<strong>⋮</strong>) → <strong>Add to Home screen</strong> → <strong>Install</strong>.<br />
            <strong>iPhone / iPad Safari:</strong> Tap <strong>Share</strong> → <strong>Add to Home Screen</strong>.
          </p>
        </div>`;

    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop="true" role="dialog" aria-modal="true" aria-labelledby="install-modal-title">
        <div class="modal-sheet" style="max-width:460px">
          <div class="modal-header">
            <div class="modal-title-group">
              <img src="./icons/logo-96.png" alt="SpendWise logo" width="44" height="44" class="brand-logo" />
              <div>
                <h2 id="install-modal-title" class="modal-title">Install SpendWise</h2>
                <p class="modal-subtitle">Use it like a native app — even offline</p>
              </div>
            </div>
            <button type="button" class="modal-close" data-action="close-modal" aria-label="Close">
              ${svgIcon("x", 20)}
            </button>
          </div>
          <div class="form-stack">
            ${content}
            <button type="button" class="submit-btn submit-save" data-action="close-modal">Got It</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderToast() {
    if (!state.toast) {
      toastRoot.innerHTML = "";
      return;
    }
    toastRoot.innerHTML = `
      <div class="toast-wrap">
        <div class="toast-bar">
          <p class="toast-msg">${escHtml(state.toast.message)}</p>
          <div class="toast-actions">
            ${
              state.toast.onUndo
                ? `<button type="button" class="undo-btn" data-action="undo-toast">
                    ${svgIcon("rotate-ccw", 15)}
                    <span>Undo</span>
                  </button>`
                : ""
            }
            <button type="button" class="toast-dismiss" data-action="dismiss-toast" aria-label="Dismiss notification">
              ${svgIcon("x", 16)}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------- Global Event Delegation ---------------- */
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // Backdrop click closes modal
    if (target.dataset.modalBackdrop === "true") {
      closeModal();
      return;
    }

    // Modal interactive chips / tiles
    const txChip = target.closest("[data-tx-chip]");
    if (txChip && state.modal?.kind === "tx") {
      state.modal.amountText = txChip.dataset.txChip;
      state.modal.error = null;
      renderModal();
      return;
    }

    const txCat = target.closest("[data-tx-cat]");
    if (txCat && state.modal?.kind === "tx") {
      state.modal.category = txCat.dataset.txCat;
      renderModal();
      return;
    }

    const txGoal = target.closest("[data-tx-goal]");
    if (txGoal && state.modal?.kind === "tx") {
      state.modal.goalId = txGoal.dataset.txGoal || null;
      renderModal();
      return;
    }

    const goalChip = target.closest("[data-goal-chip]");
    if (goalChip && state.modal?.kind === "goal") {
      state.modal.targetText = goalChip.dataset.goalChip;
      state.modal.error = null;
      renderModal();
      return;
    }

    const goalIcon = target.closest("[data-goal-icon]");
    if (goalIcon && state.modal?.kind === "goal") {
      state.modal.icon = goalIcon.dataset.goalIcon;
      renderModal();
      return;
    }

    const btn = target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === "close-modal") {
      closeModal();
    } else if (action === "toggle-theme") {
      state.isDark = !state.isDark;
      document.documentElement.classList.toggle("dark", state.isDark);
      try {
        localStorage.setItem(THEME_KEY, state.isDark ? "dark" : "light");
      } catch {}
      render();
    } else if (action === "export-csv") {
      exportCsv();
    } else if (action === "install") {
      if (state.deferredPrompt) {
        state.deferredPrompt.prompt();
        state.deferredPrompt.userChoice.then((choice) => {
          if (choice.outcome === "accepted") {
            state.deferredPrompt = null;
            state.isInstalled = true;
            render();
            showToast("SpendWise installed! Look for it in your apps.");
          }
        });
      } else {
        openModal({ kind: "install" });
      }
    } else if (action === "open-saveload") {
      openModal({
        kind: "saveload",
        saveName: "",
        confirmEraseAll: false,
        importError: null,
      });
    } else if (action === "open-tx") {
      const mode = btn.dataset.mode;
      openModal({
        kind: "tx",
        editingId: null,
        type: mode,
        amountText: "",
        category:
          mode === "expense"
            ? "Food"
            : mode === "income"
              ? "Paycheck"
              : "Savings",
        goalId: mode === "save" ? state.goals[0]?.id ?? null : null,
        note: "",
        error: null,
      });
    } else if (action === "edit-tx") {
      const tx = state.transactions.find((t) => t.id === btn.dataset.id);
      if (!tx) return;
      openModal({
        kind: "tx",
        editingId: tx.id,
        type: tx.type,
        amountText: centsToInputString(tx.amountCents),
        category: tx.category,
        goalId: tx.goalId,
        note: tx.note || "",
        error: null,
      });
    } else if (action === "delete-tx") {
      const tx = state.transactions.find((t) => t.id === btn.dataset.id);
      if (!tx) return;
      const nextTxs = state.transactions.filter((t) => t.id !== tx.id);
      commitDashboard(nextTxs, state.goals);
      const label =
        tx.type === "save"
          ? state.goals.find((g) => g.id === tx.goalId)?.name || "Savings"
          : tx.category;
      showToast(`Removed ${label} (${formatCents(tx.amountCents)})`, () => {
        const restored = [tx, ...state.transactions].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        commitDashboard(restored, state.goals);
      });
    } else if (action === "quick-save") {
      const goal = state.goals.find((g) => g.id === btn.dataset.id);
      const cents = parseInt(btn.dataset.cents || "0", 10);
      if (!goal || !cents) return;
      const newTx = {
        id: makeId(),
        type: "save",
        amountCents: cents,
        category: "Savings",
        note: `Added to ${goal.name}`,
        goalId: goal.id,
        isSample: false,
        createdAt: new Date().toISOString(),
      };
      commitDashboard([newTx, ...state.transactions], state.goals);
      showToast(`Saved ${formatCents(cents)} to ${goal.name}`, () => {
        commitDashboard(
          state.transactions.filter((t) => t.id !== newTx.id),
          state.goals
        );
      });
    } else if (action === "custom-save") {
      const goalId = btn.dataset.id || null;
      openModal({
        kind: "tx",
        editingId: null,
        type: "save",
        amountText: "",
        category: "Savings",
        goalId,
        note: "",
        error: null,
      });
    } else if (action === "new-goal") {
      openModal({
        kind: "goal",
        editingId: null,
        name: "",
        targetText: "500",
        icon: "piggy-bank",
        error: null,
      });
    } else if (action === "edit-goal") {
      const g = state.goals.find((x) => x.id === btn.dataset.id);
      if (!g) return;
      openModal({
        kind: "goal",
        editingId: g.id,
        name: g.name,
        targetText: centsToInputString(g.targetCents),
        icon: g.icon,
        error: null,
      });
    } else if (action === "delete-goal") {
      const g = state.goals.find((x) => x.id === btn.dataset.id);
      if (!g) return;
      const prevTxs = state.transactions;
      const prevGoals = state.goals;
      const nextGoals = state.goals.filter((x) => x.id !== g.id);
      const nextTxs = state.transactions.map((t) =>
        t.goalId === g.id ? { ...t, goalId: null } : t
      );
      commitDashboard(nextTxs, nextGoals);
      const msg =
        g.currentCents > 0
          ? `Removed "${g.name}" (its ${formatCents(
              g.currentCents
            )} moved to General Savings)`
          : `Removed "${g.name}" jar`;
      showToast(msg, () => commitDashboard(prevTxs, prevGoals));
    } else if (action === "set-filter") {
      state.filter = btn.dataset.filter || "all";
      render();
    } else if (action === "clear-sample") {
      const prevTxs = state.transactions;
      const prevGoals = state.goals;
      commitDashboard(
        state.transactions.filter((t) => !t.isSample),
        state.goals.filter((g) => !g.isSample)
      );
      showToast(
        "Sample data cleared — fresh start!",
        () => commitDashboard(prevTxs, prevGoals),
        12000
      );
    } else if (action === "load-sample") {
      const prevTxs = state.transactions;
      const prevGoals = state.goals;
      const sample = createSampleData();
      closeModal();
      commitDashboard(sample.transactions, sample.goals);
      showToast(
        "Loaded sample numbers",
        () => commitDashboard(prevTxs, prevGoals),
        10000
      );
    } else if (action === "load-save") {
      const rec = state.saves.find((s) => s.id === btn.dataset.id);
      if (!rec) return;
      const prevTxs = state.transactions;
      const prevGoals = state.goals;
      const prevSaves = [...state.saves];

      maybeAutoBackup(`Before loading "${rec.name}"`);
      closeModal();
      commitDashboard(
        rec.snapshot.transactions.map((t) => ({ ...t })),
        rec.snapshot.goals.map((g) => ({ ...g }))
      );
      showToast(
        `Loaded "${rec.name}"`,
        () => {
          state.saves = prevSaves;
          persistSaves(prevSaves);
          commitDashboard(prevTxs, prevGoals);
        },
        12000
      );
    } else if (action === "delete-save") {
      const rec = state.saves.find((s) => s.id === btn.dataset.id);
      if (!rec) return;
      const prevSaves = [...state.saves];
      state.saves = state.saves.filter((s) => s.id !== rec.id);
      persistSaves(state.saves);
      render();
      renderModal();
      showToast(
        `Erased save "${rec.name}"`,
        () => {
          state.saves = prevSaves;
          persistSaves(prevSaves);
          render();
          if (state.modal?.kind === "saveload") renderModal();
        },
        10000
      );
    } else if (action === "download-backup") {
      exportJsonBackup();
    } else if (action === "trigger-import") {
      document.getElementById("backup-file-input")?.click();
    } else if (action === "erase-current") {
      const prevTxs = state.transactions;
      const prevGoals = state.goals;
      const prevSaves = [...state.saves];
      maybeAutoBackup("Before erasing screen");
      closeModal();
      commitDashboard([], []);
      showToast(
        "Current screen erased (saved snapshots kept)",
        () => {
          state.saves = prevSaves;
          persistSaves(prevSaves);
          commitDashboard(prevTxs, prevGoals);
        },
        12000
      );
    } else if (action === "arm-erase-all") {
      if (state.modal?.kind === "saveload") {
        state.modal.confirmEraseAll = true;
        renderModal();
      }
    } else if (action === "confirm-erase-all") {
      const prevTxs = state.transactions;
      const prevGoals = state.goals;
      const prevSaves = [...state.saves];
      try {
        localStorage.removeItem(SAVES_KEY);
        localStorage.removeItem(LEGACY_KEY);
      } catch {}
      state.saves = [];
      closeModal();
      commitDashboard([], []);
      showToast(
        "All SpendWise browser data erased",
        () => {
          state.saves = prevSaves;
          persistSaves(prevSaves);
          commitDashboard(prevTxs, prevGoals);
        },
        12000
      );
    } else if (action === "undo-toast") {
      const undo = state.toast?.onUndo;
      dismissToast();
      if (undo) undo();
    } else if (action === "dismiss-toast") {
      dismissToast();
    }
  });

  // Live input sync inside modals without losing cursor focus
  document.addEventListener("input", (e) => {
    const el = e.target;
    if (!(el instanceof HTMLInputElement)) return;

    if (el.id === "tx-amount" && state.modal?.kind === "tx") {
      let cleaned = el.value.replace(/[^0-9.]/g, "");
      const parts = cleaned.split(".");
      if (parts.length > 2) cleaned = parts[0] + "." + parts.slice(1).join("");
      const p2 = cleaned.split(".");
      if (p2[1] && p2[1].length > 2) cleaned = p2[0] + "." + p2[1].slice(0, 2);
      if (el.value !== cleaned) el.value = cleaned;

      state.modal.amountText = cleaned;
      state.modal.error = null;

      // Update live submit button text smoothly without re-rendering input
      const submitBtn = document.getElementById("tx-submit-btn");
      if (submitBtn) {
        const cents = parseDollarsToCents(cleaned);
        const amt = cents ? formatCents(cents) : "";
        const m = state.modal;
        const selGoal = state.goals.find((g) => g.id === m.goalId);
        submitBtn.textContent = m.editingId
          ? amt
            ? `Save Changes (${amt})`
            : "Save Changes"
          : m.type === "expense"
            ? amt
              ? `Log ${amt} for ${m.category || "Expense"}`
              : "Log Expense"
            : m.type === "income"
              ? amt
                ? `Add ${amt} to Safe to Spend`
                : "Add Money"
              : amt
                ? `Save ${amt} to ${selGoal ? selGoal.name : "General Savings"}`
                : `Save to ${selGoal ? selGoal.name : "General Savings"}`;
      }
    } else if (el.id === "tx-note" && state.modal?.kind === "tx") {
      state.modal.note = el.value;
    } else if (el.id === "goal-name" && state.modal?.kind === "goal") {
      state.modal.name = el.value;
    } else if (el.id === "goal-target" && state.modal?.kind === "goal") {
      let cleaned = el.value.replace(/[^0-9.]/g, "");
      const parts = cleaned.split(".");
      if (parts.length > 2) cleaned = parts[0] + "." + parts.slice(1).join("");
      const p2 = cleaned.split(".");
      if (p2[1] && p2[1].length > 2) cleaned = p2[0] + "." + p2[1].slice(0, 2);
      if (el.value !== cleaned) el.value = cleaned;
      state.modal.targetText = cleaned;
    } else if (el.id === "save-name-input" && state.modal?.kind === "saveload") {
      state.modal.saveName = el.value;
    }
  });

  // File import handler
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (!(el instanceof HTMLInputElement) || el.id !== "backup-file-input") return;
    const file = el.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const cur = parsed.current || parsed;
        if (!Array.isArray(cur.transactions) || !Array.isArray(cur.goals)) {
          throw new Error("Invalid");
        }
        const prevTxs = state.transactions;
        const prevGoals = state.goals;
        const prevSaves = [...state.saves];

        const merged = new Map();
        const incomingSaves = Array.isArray(parsed.saves) ? parsed.saves : [];
        for (const s of [...incomingSaves, ...state.saves]) {
          if (s && s.id && s.snapshot) merged.set(s.id, s);
        }
        if (state.transactions.length > 0 || state.goals.length > 0) {
          const bk = makeSaveRecord(
            "Before loading backup file",
            { transactions: state.transactions, goals: state.goals },
            true
          );
          merged.set(bk.id, bk);
        }

        state.saves = Array.from(merged.values())
          .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt))
          .slice(0, 50);
        persistSaves(state.saves);
        closeModal();
        commitDashboard(cur.transactions, cur.goals);
        showToast(
          "Loaded backup file into SpendWise",
          () => {
            state.saves = prevSaves;
            persistSaves(prevSaves);
            commitDashboard(prevTxs, prevGoals);
          },
          12000
        );
      } catch {
        if (state.modal?.kind === "saveload") {
          state.modal.importError =
            "Could not read that file. Please pick a SpendWise .json backup file.";
          renderModal();
        }
      }
    };
    reader.readAsText(file);
    el.value = "";
  });

  // Form submissions
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;

    if (form.id === "tx-form" && state.modal?.kind === "tx") {
      e.preventDefault();
      const m = state.modal;
      const cents = parseDollarsToCents(m.amountText);
      if (!cents) {
        m.error = "Please enter an amount greater than $0.";
        renderModal();
        document.getElementById("tx-amount")?.focus();
        return;
      }

      const prevTxs = state.transactions;
      const prevGoals = state.goals;
      const category = m.type === "save" ? "Savings" : m.category || "Other";
      const note = m.note.trim() || null;
      const goalId = m.type === "save" ? m.goalId : null;

      if (m.editingId) {
        const orig = state.transactions.find((t) => t.id === m.editingId);
        if (!orig) return;
        const updated = {
          ...orig,
          type: m.type,
          amountCents: cents,
          category,
          note,
          goalId,
        };
        closeModal();
        commitDashboard(
          state.transactions.map((t) => (t.id === updated.id ? updated : t)),
          state.goals
        );
        showToast(`Updated ${category} (${formatCents(cents)})`, () =>
          commitDashboard(prevTxs, prevGoals)
        );
      } else {
        const newTx = {
          id: makeId(),
          type: m.type,
          amountCents: cents,
          category,
          note,
          goalId,
          isSample: false,
          createdAt: new Date().toISOString(),
        };
        closeModal();
        commitDashboard([newTx, ...state.transactions], state.goals);
        const goalName = goalId
          ? state.goals.find((g) => g.id === goalId)?.name
          : null;
        const msg =
          newTx.type === "expense"
            ? `Spent ${formatCents(cents)} on ${category}`
            : newTx.type === "income"
              ? `Added ${formatCents(cents)} (${category})`
              : `Saved ${formatCents(cents)} to ${goalName || "General Savings"}`;
        showToast(msg, () =>
          commitDashboard(
            state.transactions.filter((t) => t.id !== newTx.id),
            state.goals
          )
        );
      }
    } else if (form.id === "goal-form" && state.modal?.kind === "goal") {
      e.preventDefault();
      const m = state.modal;
      const cleanName = m.name.trim();
      if (!cleanName) {
        m.error = "Please give your savings jar a name.";
        renderModal();
        document.getElementById("goal-name")?.focus();
        return;
      }
      const targetCents = parseDollarsToCents(m.targetText);
      if (!targetCents) {
        m.error = "Please enter a goal amount greater than $0.";
        renderModal();
        return;
      }

      const prevGoals = state.goals;
      if (m.editingId) {
        const nextGoals = state.goals.map((g) =>
          g.id === m.editingId
            ? { ...g, name: cleanName, targetCents, icon: m.icon }
            : g
        );
        closeModal();
        commitDashboard(state.transactions, nextGoals, false);
        showToast(`Updated "${cleanName}" jar`, () =>
          commitDashboard(state.transactions, prevGoals, false)
        );
      } else {
        const newGoal = {
          id: makeId(),
          name: cleanName,
          targetCents,
          currentCents: 0,
          icon: m.icon || "piggy-bank",
          isSample: false,
          createdAt: new Date().toISOString(),
        };
        closeModal();
        commitDashboard(state.transactions, [...state.goals, newGoal], false);
        showToast(`Created "${cleanName}" savings jar`, () =>
          commitDashboard(
            state.transactions,
            state.goals.filter((g) => g.id !== newGoal.id),
            false
          )
        );
      }
    } else if (form.id === "save-snapshot-form" && state.modal?.kind === "saveload") {
      e.preventDefault();
      const name = state.modal.saveName.trim() || defaultSaveName();
      const rec = makeSaveRecord(
        name,
        { transactions: state.transactions, goals: state.goals },
        false
      );
      state.saves = [rec, ...state.saves].slice(0, 50);
      persistSaves(state.saves);
      state.modal.saveName = "";
      render();
      renderModal();
      showToast(`Saved "${rec.name}" to your browser`);
    }
  });

  // Escape closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modal) closeModal();
  });

  /* ---------------- PWA Service Worker & Chrome Install ---------------- */
  function initPwa() {
    const isSecure =
      location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1";

    if ("serviceWorker" in navigator && isSecure) {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch(() => {});
    }

    const standaloneMedia = window.matchMedia("(display-mode: standalone)");
    const checkStandalone = () => {
      const iosStandalone = Boolean(window.navigator.standalone);
      state.isInstalled = standaloneMedia.matches || iosStandalone;
      render();
    };
    checkStandalone();
    standaloneMedia.addEventListener?.("change", checkStandalone);

    const ua = navigator.userAgent;
    const isIos =
      /iPad|iPhone|iPod/.test(ua) ||
      (ua.includes("Mac") && "ontouchend" in document);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    state.isIosSafari = isIos && isSafari;

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredPrompt = e;
      render();
    });

    window.addEventListener("appinstalled", () => {
      state.deferredPrompt = null;
      state.isInstalled = true;
      render();
    });

    // Chrome App Shortcuts (?action=expense | income | save)
    const params = new URLSearchParams(location.search);
    const shortcut = params.get("action");
    if (shortcut === "expense" || shortcut === "income" || shortcut === "save") {
      openModal({
        kind: "tx",
        editingId: null,
        type: shortcut,
        amountText: "",
        category:
          shortcut === "expense"
            ? "Food"
            : shortcut === "income"
              ? "Paycheck"
              : "Savings",
        goalId: shortcut === "save" ? state.goals[0]?.id ?? null : null,
        note: "",
        error: null,
      });
      params.delete("action");
      const clean = params.toString()
        ? `${location.pathname}?${params.toString()}`
        : location.pathname;
      history.replaceState({}, "", clean);
    }
  }

  /* ---------------- Boot ---------------- */
  render();
  initPwa();
})();
