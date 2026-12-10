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
