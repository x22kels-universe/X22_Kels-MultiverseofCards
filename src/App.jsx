import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Shield,
  TrendingUp,
  Search,
  Plus,
  Trash2,
  Edit3,
  Download,
  Upload,
  Sparkles,
  CheckCircle2,
  Layers,
  Award,
  Sliders,
  Smartphone,
  User,
  Crown,
  Cloud,
  CloudOff,
  LogOut,
  X,
  ArrowUpRight,
  ArrowDownRight,
  RotateCcw,
  BookOpen,
  Heart
} from 'lucide-react';

const UNIVERSES = [
  'All Universes',
  'Sports',
  'Pokémon',
  'Magic: The Gathering',
  'Yu-Gi-Oh!',
  'One Piece',
  'Comics & Graphic Novels',
  'Entertainment & Non-Sport',
  'Custom'
];

const BINDER_TAGS = ['In Vault', 'For Trade', 'Wishlist'];

const GRADING_COMPANIES = ['Raw', 'PSA', 'BGS', 'CGC', 'TAG', 'SGC'];

const INITIAL_VAULT = [
  {
    id: 'card-1',
    name: '2020 Justin Herbert Rated Rookie Holo',
    universe: 'Sports',
    set: 'Panini Optic',
    cardNumber: '#302',
    serial: '42/99',
    binderTag: 'In Vault',
    grader: 'PSA',
    grade: '10',
    purchasePrice: 320,
    marketValue: 540,
    notes: 'Clean surface, sharp corners'
  },
  {
    id: 'card-2',
    name: 'Charizard ex Special Illustration Rare',
    universe: 'Pokémon',
    set: 'Scarlet & Violet 151',
    cardNumber: '199/165',
    serial: '',
    binderTag: 'In Vault',
    grader: 'TAG',
    grade: '10',
    purchasePrice: 185,
    marketValue: 410,
    notes: '974/1000 TAG score'
  },
  {
    id: 'card-3',
    name: 'Amazing Spider-Man #300 (1st Venom)',
    universe: 'Comics & Graphic Novels',
    set: 'Marvel Comics (1988)',
    cardNumber: '#300',
    serial: 'Newsstand',
    binderTag: 'In Vault',
    grader: 'CGC',
    grade: '9.4',
    purchasePrice: 650,
    marketValue: 825,
    notes: 'White pages, Todd McFarlane cover'
  },
  {
    id: 'card-4',
    name: 'Monkey D. Luffy (Manga Alternate Art)',
    universe: 'One Piece',
    set: 'Awakening of the New Era (OP-05)',
    cardNumber: 'OP05-119',
    serial: '',
    binderTag: 'For Trade',
    grader: 'Raw',
    grade: 'NM',
    purchasePrice: 1400,
    marketValue: 2150,
    notes: 'Looking for vintage Jordan or 1st Ed Base'
  }
];

const MARKET_INDEX = [
  {
    id: 'mkt-1',
    name: '1986 Fleer Michael Jordan Rookie',
    universe: 'Sports',
    set: 'Fleer Basketball',
    cardNumber: '#57',
    raw: 2800,
    midGrade: 6400,
    midLabel: 'PSA 8',
    gemGrade: 18500,
    gemLabel: 'PSA 9',
    change24h: 3.4
  },
  {
    id: 'mkt-2',
    name: 'Umbreon VMAX (Alternate Art)',
    universe: 'Pokémon',
    set: 'Evolving Skies',
    cardNumber: '215/203',
    raw: 780,
    midGrade: 890,
    midLabel: 'PSA 9',
    gemGrade: 1320,
    gemLabel: 'PSA 10',
    change24h: 5.1
  },
  {
    id: 'mkt-3',
    name: 'The One Ring (Borderless Poster)',
    universe: 'Magic: The Gathering',
    set: 'Tales of Middle-earth',
    cardNumber: '#0748',
    raw: 210,
    midGrade: 260,
    midLabel: 'PSA 9',
    gemGrade: 450,
    gemLabel: 'PSA 10',
    change24h: -1.2
  },
  {
    id: 'mkt-4',
    name: 'Ultimate Spider-Man #1 (2024)',
    universe: 'Comics & Graphic Novels',
    set: 'Marvel Comics',
    cardNumber: '#1',
    raw: 45,
    midGrade: 85,
    midLabel: 'CGC 9.4',
    gemGrade: 195,
    gemLabel: 'CGC 9.8',
    change24h: 8.7
  },
  {
    id: 'mkt-5',
    name: 'Blue-Eyes White Dragon (1st Edition)',
    universe: 'Yu-Gi-Oh!',
    set: 'Legend of Blue Eyes (LOB-001)',
    cardNumber: 'LOB-001',
    raw: 950,
    midGrade: 2400,
    midLabel: 'PSA 8',
    gemGrade: 14500,
    gemLabel: 'PSA 10',
    change24h: 1.9
  },
  {
    id: 'mkt-6',
    name: '1977 Topps Star Wars Luke Skywalker',
    universe: 'Entertainment & Non-Sport',
    set: 'Topps Series 1',
    cardNumber: '#1',
    raw: 110,
    midGrade: 390,
    midLabel: 'PSA 8',
    gemGrade: 2600,
    gemLabel: 'PSA 10',
    change24h: 0.8
  }
];

const FREE_TIER_LIMIT = 100;

export default function App() {
  const [activeTab, setActiveTab] = useState('vault');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProModal, setShowProModal] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [showCardModal, setShowCardModal] = useState(false);
  const [toast, setToast] = useState(null);

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('x22_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isPro, setIsPro] = useState(() => {
    try {
      return localStorage.getItem('x22_is_pro') === 'true';
    } catch {
      return false;
    }
  });
  const [authMode, setAuthMode] = useState('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPassword, setAuthPassword] = useState('');

  const [cards, setCards] = useState(() => {
    try {
      const saved = localStorage.getItem('x22_vault_cards');
      return saved ? JSON.parse(saved) : INITIAL_VAULT;
    } catch {
      return INITIAL_VAULT;
    }
  });
  const [universeFilter, setUniverseFilter] = useState('All Universes');
  const [binderFilter, setBinderFilter] = useState('All');
  const [vaultSearch, setVaultSearch] = useState('');
  const [editingCard, setEditingCard] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    universe: 'Sports',
    set: '',
    cardNumber: '',
    serial: '',
    binderTag: 'In Vault',
    grader: 'Raw',
    grade: 'NM',
    purchasePrice: '',
    marketValue: '',
    notes: ''
  });

  const [marketSearch, setMarketSearch] = useState('');
  const [marketUniverse, setMarketUniverse] = useState('All Universes');

  const [graderMode, setGraderMode] = useState('card');
  const [leftBorder, setLeftBorder] = useState(50);
  const [topBorder, setTopBorder] = useState(50);
  const [rubricScores, setRubricScores] = useState({
    centering: 24,
    corners: 24,
    edges: 24,
    surface: 24
  });

  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem('x22_vault_cards', JSON.stringify(cards));
    } catch (e) {
      console.error('Storage failed', e);
    }
  }, [cards]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('x22_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('x22_user');
      }
      localStorage.setItem('x22_is_pro', String(isPro));
    } catch (e) {
      console.error('Auth storage failed', e);
    }
  }, [user, isPro]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const stats = useMemo(() => {
    const owned = cards.filter((c) => c.binderTag !== 'Wishlist');
    const totalValue = owned.reduce((acc, c) => acc + (Number(c.marketValue) || 0), 0);
    const totalCost = owned.reduce((acc, c) => acc + (Number(c.purchasePrice) || 0), 0);
    const netGain = totalValue - totalCost;
    const roi = totalCost > 0 ? ((netGain / totalCost) * 100).toFixed(1) : '0.0';

    const byUniverse = {};
    owned.forEach((c) => {
      byUniverse[c.universe] = (byUniverse[c.universe] || 0) + (Number(c.marketValue) || 0);
    });

    return {
      count: cards.length,
      ownedCount: owned.length,
      totalValue,
      totalCost,
      netGain,
      roi,
      byUniverse
    };
  }, [cards]);

  const filteredCards = useMemo(() => {
    return cards.filter((c) => {
      const matchesUniverse =
        universeFilter === 'All Universes' || c.universe === universeFilter;
      const matchesBinder = binderFilter === 'All' || c.binderTag === binderFilter;
      const q = vaultSearch.toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.set.toLowerCase().includes(q) ||
        (c.cardNumber && c.cardNumber.toLowerCase().includes(q)) ||
        (c.serial && c.serial.toLowerCase().includes(q));
      return matchesUniverse && matchesBinder && matchesSearch;
    });
  }, [cards, universeFilter, binderFilter, vaultSearch]);

  const filteredMarket = useMemo(() => {
    return MARKET_INDEX.filter((m) => {
      const matchesUniverse =
        marketUniverse === 'All Universes' || m.universe === marketUniverse;
      const q = marketSearch.toLowerCase();
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.set.toLowerCase().includes(q) ||
        m.cardNumber.toLowerCase().includes(q);
      return matchesUniverse && matchesSearch;
    });
  }, [marketSearch, marketUniverse]);

  const centeringStats = useMemo(() => {
    const rightBorder = 100 - leftBorder;
    const bottomBorder = 100 - topBorder;
    const lrMajor = Math.max(leftBorder, rightBorder);
    const lrMinor = Math.min(leftBorder, rightBorder);
    const tbMajor = Math.max(topBorder, bottomBorder);
    const tbMinor = Math.min(topBorder, bottomBorder);
    const worstRatio = Math.max(lrMajor, tbMajor);

    let psaCap = 'PSA 10 Gem Mint';
    let bgsCap = 'BGS 9.5 / 10';
    let cgcCap = 'CGC 10 Pristine';
    let tagCap = 'TAG 10 Gem';

    if (worstRatio > 75) {
      psaCap = 'PSA 6 or Lower';
      bgsCap = 'BGS 6.5 Cap';
      cgcCap = 'CGC 6.5 Cap';
      tagCap = 'TAG 6.5 Cap';
    } else if (worstRatio > 70) {
      psaCap = 'PSA 7 Near Mint';
      bgsCap = 'BGS 7.5 Cap';
      cgcCap = 'CGC 7.5 Cap';
      tagCap = 'TAG 7.5 Cap';
    } else if (worstRatio > 65) {
      psaCap = 'PSA 8 NM-MT';
      bgsCap = 'BGS 8.5 Cap';
      cgcCap = 'CGC 8.5 Cap';
      tagCap = 'TAG 8.5 Cap';
    } else if (worstRatio > 60) {
      psaCap = 'PSA 9 Mint';
      bgsCap = 'BGS 9.0 Cap';
      cgcCap = 'CGC 9.5 Mint+';
      tagCap = 'TAG 9.0 Mint';
    } else if (worstRatio > 55) {
      psaCap = 'PSA 10 Eligible (55/45–60/40)';
      bgsCap = 'BGS 9.5 Gem Mint';
      cgcCap = 'CGC 10 Gem Mint';
      tagCap = 'TAG 10 Gem Mint';
    }

    return {
      lrText: `${lrMajor}/${lrMinor}`,
      tbText: `${tbMajor}/${tbMinor}`,
      worstRatio,
      psaCap,
      bgsCap,
      cgcCap,
      tagCap
    };
  }, [leftBorder, topBorder]);

  const hundredPointResult = useMemo(() => {
    const total =
      Number(rubricScores.centering) +
      Number(rubricScores.corners) +
      Number(rubricScores.edges) +
      Number(rubricScores.surface);

    let tier = '';
    if (graderMode === 'comic') {
      if (total >= 98) tier = 'CGC 9.8–10.0 (Near Mint/Mint to Gem Mint)';
      else if (total >= 94) tier = 'CGC 9.4–9.6 (Near Mint to Near Mint+)';
      else if (total >= 88) tier = 'CGC 8.5–9.2 (Very Fine+ to Near Mint-)';
      else if (total >= 75) tier = 'CGC 7.0–8.0 (Fine/Very Fine to Very Fine)';
      else tier = 'CGC 6.5 or Below (Fine or Lower)';
    } else {
      if (total >= 97) tier = 'Gem Mint 10 / TAG 970+';
      else if (total >= 92) tier = 'Mint 9 / BGS 9.5 Candidate';
      else if (total >= 85) tier = 'NM-MT 8 / 8.5';
      else if (total >= 75) tier = 'Near Mint 7';
      else tier = 'EX-MT 6 or Below';
    }

    return { total, tier };
  }, [rubricScores, graderMode]);

  const openAddModal = (prefill = null) => {
    if (!isPro && cards.length >= FREE_TIER_LIMIT && !prefill?.id) {
      setShowProModal(true);
      notify(`Free tier limit (${FREE_TIER_LIMIT} items) reached. Upgrade to Pro for unlimited vault slots.`);
      return;
    }
    if (prefill && prefill.id) {
      setEditingCard(prefill);
      setFormData({ ...prefill });
    } else {
      setEditingCard(null);
      setFormData({
        name: prefill?.name || '',
        universe: prefill?.universe || 'Sports',
        set: prefill?.set || '',
        cardNumber: prefill?.cardNumber || '',
        serial: '',
        binderTag: prefill?.binderTag || 'In Vault',
        grader: 'Raw',
        grade: 'NM',
        purchasePrice: prefill?.purchasePrice || '',
        marketValue: prefill?.marketValue || '',
        notes: ''
      });
    }
    setShowCardModal(true);
  };

  const handleSaveCard = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const cleanCard = {
      ...formData,
      purchasePrice: Number(formData.purchasePrice) || 0,
      marketValue: Number(formData.marketValue) || 0
    };

    if (editingCard) {
      setCards((prev) =>
        prev.map((c) => (c.id === editingCard.id ? { ...cleanCard, id: editingCard.id } : c))
      );
      notify('Item updated in vault');
    } else {
      setCards((prev) => [{ ...cleanCard, id: `card-${Date.now()}` }, ...prev]);
      notify(`Added to ${cleanCard.binderTag}`);
    }
    setShowCardModal(false);
  };

  const handleDeleteCard = (id) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
    notify('Item removed from vault');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!authEmail.trim()) return;
    const displayName =
      authName.trim() || authEmail.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ');
    setUser({
      email: authEmail.trim(),
      name: displayName
    });
    setShowAuthModal(false);
    setAuthPassword('');
    notify(`Signed in as ${displayName}`);
  };

  const handleGoogleMockAuth = () => {
    setUser({
      email: 'collector@x22cards.app',
      name: 'X_22 Collector'
    });
    setShowAuthModal(false);
    notify('Signed in with Google');
  };

  const handleSignOut = () => {
    setUser(null);
    notify('Signed out — local vault active');
  };

  const exportJSON = () => {
    const payload = {
      app: 'X_22 Real Multiverse Cards',
      exportedAt: new Date().toISOString(),
      cards
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `x22-multiverse-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('JSON backup downloaded');
  };

  const exportCSV = () => {
    const headers = [
      'Name',
      'Universe',
      'Set',
      'Card Number',
      'Serial/Variant',
      'Binder Tag',
      'Grader',
      'Grade',
      'Cost Basis',
      'Market Value',
      'Notes'
    ];
    const rows = cards.map((c) =>
      [
        c.name,
        c.universe,
        c.set,
        c.cardNumber,
        c.serial,
        c.binderTag,
        c.grader,
        c.grade,
        c.purchasePrice,
        c.marketValue,
        c.notes
      ]
        .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `x22-vault-export-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify('CSV spreadsheet exported');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const parsed = JSON.parse(evt.target.result);
        const importedCards = Array.isArray(parsed) ? parsed : parsed.cards;
        if (!Array.isArray(importedCards)) throw new Error('Invalid backup structure');
        setCards(importedCards);
        notify(`Restored ${importedCards.length} items from backup`);
      } catch {
        notify('Invalid JSON backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24 md:pb-10 font-sans">
      {toast && (
        <div className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto z-50 bg-indigo-600 text-white px-4 py-3 rounded-xl shadow-2xl border border-indigo-400/40 flex items-center gap-2 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <header className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-amber-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold tracking-tight text-base sm:text-lg bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  X_22
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Multiverse
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Real Multiverse Cards • Vault, Comps & Pre-Grader
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'vault', label: 'Vault & Portfolio', icon: Shield },
              { id: 'market', label: 'Price Guide', icon: TrendingUp },
              { id: 'grader', label: 'Pre-Grader', icon: Sliders },
              { id: 'data', label: 'Backup & App', icon: Download }
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div
              title={user ? 'Cloud sync ready' : 'Local browser storage mode'}
              className="hidden lg:flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400"
            >
              {user ? (
                <>
                  <Cloud className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Synced</span>
                </>
              ) : (
                <>
                  <CloudOff className="w-3.5 h-3.5 text-amber-400" />
                  <span>Local Vault</span>
                </>
              )}
            </div>

            <button
              onClick={() => setShowProModal(true)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${
                isPro
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                  : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20 hover:brightness-110'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>{isPro ? 'X_22 Pro' : 'Go Pro'}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg pl-2.5 pr-1.5 py-1">
                <span className="text-xs font-medium text-slate-200 max-w-[90px] truncate">
                  {user.name}
                </span>
                <button
                  onClick={handleSignOut}
                  title="Sign out"
                  className="p-1 text-slate-400 hover:text-rose-400 rounded"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-6">
        {activeTab === 'vault' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
                <p className="text-xs text-slate-400 font-medium">Vault Market Value</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  ${stats.totalValue.toLocaleString()}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {stats.ownedCount} owned • {cards.length - stats.ownedCount} wishlist
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
                <p className="text-xs text-slate-400 font-medium">Cost Basis</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-200 mt-1">
                  ${stats.totalCost.toLocaleString()}
                </p>
                <p className="text-xs text-slate-400 mt-1">Total invested capital</p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
                <p className="text-xs text-slate-400 font-medium">Unrealized Gain/Loss</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <p
                    className={`text-2xl sm:text-3xl font-extrabold ${
                      stats.netGain >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {stats.netGain >= 0 ? '+' : '-'}${Math.abs(stats.netGain).toLocaleString()}
                  </p>
                </div>
                <p
                  className={`text-xs mt-1 flex items-center gap-1 ${
                    stats.netGain >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {stats.netGain >= 0 ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  {stats.roi}% ROI
                </p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-400 font-medium">Vault Capacity</p>
                    <span className="text-xs font-semibold text-indigo-400">
                      {isPro ? 'Unlimited' : `${cards.length}/${FREE_TIER_LIMIT}`}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full"
                      style={{
                        width: isPro
                          ? '100%'
                          : `${Math.min(100, (cards.length / FREE_TIER_LIMIT) * 100)}%`
                      }}
                    />
                  </div>
                </div>
                <button
                  onClick={() => openAddModal()}
                  className="mt-3 w-full py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition shadow-lg shadow-indigo-600/20"
                >
                  <Plus className="w-4 h-4" />
                  Add Item to Vault
                </button>
              </div>
            </div>

            {stats.totalValue > 0 && (
              <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Multiverse Portfolio Allocation
                  </span>
                  <span className="text-xs text-slate-400">
                    {Object.keys(stats.byUniverse).length} active universes
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(stats.byUniverse).map(([univ, val]) => {
                    const pct = ((val / stats.totalValue) * 100).toFixed(0);
                    return (
                      <div
                        key={univ}
                        className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-indigo-400" />
                        <span className="text-slate-200 font-medium">{univ}</span>
                        <span className="text-slate-400">
                          ${val.toLocaleString()} ({pct}%)
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={vaultSearch}
                  onChange={(e) => setVaultSearch(e.target.value)}
                  placeholder="Search by player, character, set, #number, or serial..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                <select
                  value={universeFilter}
                  onChange={(e) => setUniverseFilter(e.target.value)}
                  className="px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  {UNIVERSES.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>

                <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 shrink-0">
                  {['All', ...BINDER_TAGS].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setBinderFilter(tag)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                        binderFilter === tag
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {filteredCards.length === 0 ? (
              <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl p-10 text-center">
                <Layers className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-300 font-semibold">No items match your current filter</p>
                <p className="text-slate-500 text-sm mt-1">
                  Try clearing your search or add a new card, comic, or collectible.
                </p>
                <button
                  onClick={() => openAddModal()}
                  className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-semibold text-white inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add New Item
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCards.map((card) => {
                  const gain = (Number(card.marketValue) || 0) - (Number(card.purchasePrice) || 0);
                  return (
                    <div
                      key={card.id}
                      className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex flex-col justify-between transition"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                            {card.universe}
                          </span>
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                              card.binderTag === 'For Trade'
                                ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                                : card.binderTag === 'Wishlist'
                                ? 'bg-pink-500/15 text-pink-300 border-pink-500/30'
                                : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            }`}
                          >
                            {card.binderTag}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-white mt-2.5 leading-snug">
                          {card.name}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                          {card.set} {card.cardNumber ? `• ${card.cardNumber}` : ''}{' '}
                          {card.serial ? `• ${card.serial}` : ''}
                        </p>

                        <div className="mt-3 flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-200">
                            <Award className="w-3.5 h-3.5 text-amber-400" />
                            {card.grader} {card.grade}
                          </span>
                        </div>

                        {card.notes && (
                          <p className="text-xs text-slate-400 mt-2.5 bg-slate-950/70 p-2 rounded-lg border border-slate-800/80">
                            {card.notes}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800 flex items-end justify-between">
                        <div>
                          <p className="text-[11px] text-slate-400">Est. Market Value</p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-extrabold text-white">
                              ${Number(card.marketValue).toLocaleString()}
                            </span>
                            {card.binderTag !== 'Wishlist' && (
                              <span
                                className={`text-xs font-medium ${
                                  gain >= 0 ? 'text-emerald-400' : 'text-rose-400'
                                }`}
                              >
                                {gain >= 0 ? '+' : '-'}${Math.abs(gain).toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openAddModal(card)}
                            title="Edit item"
                            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteCard(card.id)}
                            title="Delete item"
                            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'market' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-white">Multiverse Price Guide</h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Compare Raw, Mid-Grade, and Gem Mint comps across universes and add directly to your vault.
                </p>
              </div>
              <span className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 self-start">
                Prototype Comps Index • Ready for Live API Hookup
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={marketSearch}
                  onChange={(e) => setMarketSearch(e.target.value)}
                  placeholder="Search Jordan, Umbreon, One Ring, Spider-Man..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <select
                value={marketUniverse}
                onChange={(e) => setMarketUniverse(e.target.value)}
                className="px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200"
              >
                {UNIVERSES.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMarket.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">
                        {item.universe}
                      </span>
                      <h3 className="text-base font-bold text-white mt-1.5">{item.name}</h3>
                      <p className="text-xs text-slate-400">
                        {item.set} • {item.cardNumber}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded-lg ${
                        item.change24h >= 0
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-rose-500/15 text-rose-400'
                      }`}
                    >
                      {item.change24h >= 0 ? '+' : ''}
                      {item.change24h}%
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                      <p className="text-[11px] text-slate-400">Raw</p>
                      <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                        ${item.raw.toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                      <p className="text-[11px] text-slate-400">{item.midLabel}</p>
                      <p className="text-sm sm:text-base font-bold text-indigo-300 mt-0.5">
                        ${item.midGrade.toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5">
                      <p className="text-[11px] text-amber-400">{item.gemLabel}</p>
                      <p className="text-sm sm:text-base font-bold text-amber-300 mt-0.5">
                        ${item.gemGrade.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        openAddModal({
                          name: item.name,
                          universe: item.universe,
                          set: item.set,
                          cardNumber: item.cardNumber,
                          binderTag: 'In Vault',
                          purchasePrice: item.raw,
                          marketValue: item.raw
                        })
                      }
                      className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add to Vault
                    </button>
                    <button
                      onClick={() =>
                        openAddModal({
                          name: item.name,
                          universe: item.universe,
                          set: item.set,
                          cardNumber: item.cardNumber,
                          binderTag: 'Wishlist',
                          purchasePrice: 0,
                          marketValue: item.raw
                        })
                      }
                      className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                    >
                      <Heart className="w-3.5 h-3.5 text-pink-400" /> Wishlist
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'grader' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-white">Dual-Mode Pre-Grader</h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Optical border ratio analyzer + 100-point tiered grading rubric for Trading Cards & Comics.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setGraderMode('card')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      graderMode === 'card'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Trading Card Mode
                  </button>
                  <button
                    onClick={() => setGraderMode('comic')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      graderMode === 'comic'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Comic / Graphic Novel
                  </button>
                </div>
                <button
                  onClick={() => {
                    setLeftBorder(50);
                    setTopBorder(50);
                    setRubricScores({ centering: 24, corners: 24, edges: 24, surface: 24 });
                    notify('Pre-grader reset to baseline');
                  }}
                  title="Reset Pre-Grader"
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">1. Optical Border Ratio Tool</h3>
                  <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-indigo-300">
                    L/R {centeringStats.lrText} • T/B {centeringStats.tbText}
                  </span>
                </div>

                <div className="flex justify-center py-4 bg-slate-950 rounded-xl border border-slate-800">
                  <div className="relative w-48 h-64 rounded-xl bg-slate-800 border-2 border-slate-600 shadow-inner overflow-hidden">
                    <div
                      className="absolute bg-gradient-to-br from-indigo-600/40 via-purple-600/30 to-amber-500/30 border-2 border-dashed border-emerald-400 rounded-lg flex flex-col items-center justify-center p-2 text-center transition-all"
                      style={{
                        left: `${leftBorder * 0.35}px`,
                        right: `${(100 - leftBorder) * 0.35}px`,
                        top: `${topBorder * 0.35}px`,
                        bottom: `${(100 - topBorder) * 0.35}px`
                      }}
                    >
                      <Sparkles className="w-6 h-6 text-emerald-300 mb-1" />
                      <span className="text-[11px] font-bold text-white">INNER FRAME</span>
                      <span className="text-[10px] text-emerald-200 mt-0.5">
                        {centeringStats.lrText} | {centeringStats.tbText}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-medium">Left / Right Alignment</span>
                      <span className="text-indigo-400 font-mono">
                        {leftBorder}% / {100 - leftBorder}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="80"
                      value={leftBorder}
                      onChange={(e) => setLeftBorder(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-300 font-medium">Top / Bottom Alignment</span>
                      <span className="text-indigo-400 font-mono">
                        {topBorder}% / {100 - topBorder}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="80"
                      value={topBorder}
                      onChange={(e) => setTopBorder(Number(e.target.value))}
                      className="w-full accent-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <p className="text-[11px] text-slate-400">PSA Cap</p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                      {centeringStats.psaCap}
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <p className="text-[11px] text-slate-400">BGS Cap</p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                      {centeringStats.bgsCap}
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <p className="text-[11px] text-slate-400">CGC Cap</p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                      {centeringStats.cgcCap}
                    </p>
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <p className="text-[11px] text-slate-400">TAG Cap</p>
                    <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
                      {centeringStats.tagCap}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">
                      2. 100-Point Condition Rubric
                    </h3>
                    <span className="text-xs px-2.5 py-1 rounded bg-indigo-500/15 text-indigo-300 font-semibold">
                      {graderMode === 'comic' ? 'Comic & Spine Scale' : '4-Subgrade Card Scale'}
                    </span>
                  </div>

                  {[
                    {
                      key: 'centering',
                      label:
                        graderMode === 'comic'
                          ? 'Wrap & Cover Alignment (25 pts)'
                          : 'Centering (25 pts)'
                    },
                    {
                      key: 'corners',
                      label:
                        graderMode === 'comic'
                          ? 'Spine Ticks & Staples (25 pts)'
                          : 'Corners (25 pts)'
                    },
                    {
                      key: 'edges',
                      label:
                        graderMode === 'comic'
                          ? 'Cover Edges & Page Color (25 pts)'
                          : 'Edges (25 pts)'
                    },
                    {
                      key: 'surface',
                      label:
                        graderMode === 'comic'
                          ? 'Gloss, Creases & Tears (25 pts)'
                          : 'Surface & Print Quality (25 pts)'
                    }
                  ].map((item) => (
                    <div key={item.key}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-300 font-medium">{item.label}</span>
                        <span className="text-emerald-400 font-bold">
                          {rubricScores[item.key]} / 25
                        </span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="25"
                        value={rubricScores[item.key]}
                        onChange={(e) =>
                          setRubricScores((prev) => ({
                            ...prev,
                            [item.key]: Number(e.target.value)
                          }))
                        }
                        className="w-full accent-emerald-500"
                      />
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-br from-slate-950 to-indigo-950/50 border border-indigo-500/30 rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-indigo-300 font-semibold uppercase tracking-wider">
                        Projected 100-Point Score
                      </p>
                      <p className="text-3xl font-extrabold text-white mt-1">
                        {hundredPointResult.total}{' '}
                        <span className="text-sm font-normal text-slate-400">/ 100</span>
                      </p>
                    </div>
                    <Award className="w-10 h-10 text-amber-400" />
                  </div>
                  <p className="text-sm font-semibold text-emerald-300 mt-2">
                    {hundredPointResult.tier}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'data' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-400">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Vault Backup & Portability</h3>
                  <p className="text-xs text-slate-400">
                    Move your collection between phone, tablet, and desktop anytime.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  onClick={exportJSON}
                  className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Download className="w-4 h-4" /> Download Full JSON Backup
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Upload className="w-4 h-4" /> Restore from JSON File
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="hidden"
                />

                <button
                  onClick={exportCSV}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" /> Export Spreadsheet (CSV)
                </button>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Install on Phone or Tablet</h3>
                  <p className="text-xs text-slate-400">
                    Launch X_22 full-screen from your home screen like a native app.
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div>
                  <p className="font-bold text-white">Android Tablet / Phone (Chrome):</p>
                  <p className="text-slate-400 mt-0.5">
                    Tap the three-dot menu in the top-right corner → tap{' '}
                    <span className="text-slate-200 font-medium">Add to Home screen</span> or{' '}
                    <span className="text-slate-200 font-medium">Install app</span>.
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800">
                  <p className="font-bold text-white">iPad / iPhone (Safari):</p>
                  <p className="text-slate-400 mt-0.5">
                    Tap the <span className="text-slate-200 font-medium">Share</span> button → scroll
                    down and tap{' '}
                    <span className="text-slate-200 font-medium">Add to Home Screen</span>.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowInstallModal(true)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold transition"
              >
                Open Quick Install Checklist
              </button>
            </div>
          </div>
        )}
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-2 py-1.5 flex justify-around">
        {[
          { id: 'vault', label: 'Vault', icon: Shield },
          { id: 'market', label: 'Prices', icon: TrendingUp },
          { id: 'grader', label: 'Pre-Grade', icon: Sliders },
          { id: 'data', label: 'Backup', icon: Download }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-medium transition ${
                active ? 'text-indigo-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {showCardModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {editingCard ? 'Edit Vault Item' : 'Add to X_22 Vault'}
              </h3>
              <button
                onClick={() => setShowCardModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCard} className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Card / Comic Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., 2023 Victor Wembanyama Prizm Silver"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Universe</label>
                  <select
                    value={formData.universe}
                    onChange={(e) => setFormData({ ...formData, universe: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  >
                    {UNIVERSES.filter((u) => u !== 'All Universes').map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Binder Status</label>
                  <select
                    value={formData.binderTag}
                    onChange={(e) => setFormData({ ...formData, binderTag: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  >
                    {BINDER_TAGS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Set / Publisher</label>
                  <input
                    type="text"
                    value={formData.set}
                    onChange={(e) => setFormData({ ...formData, set: e.target.value })}
                    placeholder="Prizm / 151"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Card / Issue #</label>
                  <input
                    type="text"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                    placeholder="#136"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Serial / Parallel</label>
                  <input
                    type="text"
                    value={formData.serial}
                    onChange={(e) => setFormData({ ...formData, serial: e.target.value })}
                    placeholder="/99 or Holo"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Grading Company</label>
                  <select
                    value={formData.grader}
                    onChange={(e) => setFormData({ ...formData, grader: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  >
                    {GRADING_COMPANIES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Grade / Condition</label>
                  <input
                    type="text"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    placeholder="10, 9.8, NM..."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Cost Paid ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.purchasePrice}
                    onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                    placeholder="0.00"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Est. Market Value ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.marketValue}
                    onChange={(e) => setFormData({ ...formData, marketValue: e.target.value })}
                    placeholder="0.00"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Notes</label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Cert #, centering notes, trade wants..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCardModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold"
                >
                  {editingCard ? 'Save Changes' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {authMode === 'signin' ? 'Sign In to X_22 Cloud' : 'Create X_22 Account'}
              </h3>
              <button
                onClick={() => setShowAuthModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Sync your multiverse vault across phone, tablet, and desktop. (Prototype auth layer — ready for Supabase hookup.)
            </p>

            <button
              type="button"
              onClick={handleGoogleMockAuth}
              className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-sm font-semibold flex items-center justify-center gap-2 transition"
            >
              <span>Continue with Google</span>
            </button>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-800" />
              <span className="shrink mx-3 text-xs text-slate-500">or with email</span>
              <div className="flex-grow border-t border-slate-800" />
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Display Name</label>
                  <input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Collector Handle"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs text-slate-400 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
              >
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <p className="text-center text-xs text-slate-400">
              {authMode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
                className="text-indigo-400 hover:underline font-medium"
              >
                {authMode === 'signin' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      )}

      {showProModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white">X_22 Multiverse Membership</h3>
              </div>
              <button
                onClick={() => setShowProModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-semibold uppercase text-slate-400">Starter</span>
                  <p className="text-2xl font-extrabold text-white mt-1">$0 / mo</p>
                  <ul className="mt-4 space-y-2 text-xs text-slate-300">
                    <li>• Up to {FREE_TIER_LIMIT} vault & wishlist items</li>
                    <li>• Dual-mode optical & 100-pt pre-grader</li>
                    <li>• JSON & CSV backup exports</li>
                    <li>• Standard market price guide</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setIsPro(false);
                    setShowProModal(false);
                    notify('Switched to Starter Free Tier');
                  }}
                  className={`w-full py-2 rounded-xl text-xs font-semibold border ${
                    !isPro
                      ? 'bg-slate-800 text-slate-300 border-slate-700'
                      : 'bg-transparent text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {!isPro ? 'Current Plan' : 'Switch to Free'}
                </button>
              </div>

              <div className="bg-gradient-to-b from-indigo-950/60 to-slate-950 border border-amber-500/40 rounded-2xl p-4 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-amber-400">X_22 Pro</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">
                      MOST POPULAR
                    </span>
                  </div>
                  <p className="text-2xl font-extrabold text-white mt-1">$9.99 / mo</p>
                  <ul className="mt-4 space-y-2 text-xs text-slate-200">
                    <li>• Unlimited vault, trade & wishlist items</li>
                    <li>• Multi-device Cloud Sync across phone & tablet</li>
                    <li>• Live sold comp alerts & bulk CSV import</li>
                    <li>• Priority AI photo centering & scan credits</li>
                  </ul>
                </div>
                <button
                  onClick={() => {
                    setIsPro(true);
                    setShowProModal(false);
                    notify('X_22 Pro activated (Prototype Preview)');
                  }}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-xs font-extrabold hover:brightness-110 transition"
                >
                  {isPro ? 'Pro Active ✓' : 'Activate X_22 Pro'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Add X_22 to Your Home Screen</h3>
              <button
                onClick={() => setShowInstallModal(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ol className="space-y-2.5 text-xs text-slate-300 list-decimal list-inside">
              <li>Open your hosted app URL in Chrome (Android) or Safari (iPad/iPhone).</li>
              <li>
                Tap the browser menu (<strong>⋮</strong> in Chrome or <strong>Share</strong> in Safari).
              </li>
              <li>
                Select <strong>Add to Home screen</strong> or <strong>Install app</strong>.
              </li>
              <li>Launch from your home screen for a full-screen app layout.</li>
            </ol>
            <button
              onClick={() => setShowInstallModal(false)}
              className="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
