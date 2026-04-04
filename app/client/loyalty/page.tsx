"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FiHome, FiPackage, FiHeart, FiMapPin, FiGift,
  FiShoppingCart, FiBell, FiLogOut, FiSettings,
  FiStar, FiAward, FiTrendingUp, FiClock,
  FiChevronRight, FiCheck, FiLock, FiZap,
} from "react-icons/fi";
import {
  MdCardGiftcard, MdLocalOffer, MdWorkspacePremium,
  MdDeliveryDining, MdRestaurant,
} from "react-icons/md";
import { TbCoin, TbFlame, TbTrophy, TbGift } from "react-icons/tb";

// ─── Types ────────────────────────────────────────────────────────────────────

type Tier = "bronze" | "silver" | "gold" | "platinum";

interface Transaction {
  id: string;
  type: "earned" | "redeemed";
  points: number;
  description: string;
  date: string;
}

interface Reward {
  id: string;
  title: string;
  description: string;
  points_required: number;
  icon: React.ReactNode;
  category: "reduction" | "livraison" | "cadeau";
  available: boolean;
}

// ─── Static data ──────────────────────────────────────────────────────────────

const USER_POINTS     = 850;
const USER_TIER: Tier = "gold";
const TIER_ORDER: Tier[] = ["bronze", "silver", "gold", "platinum"];

const TIER_CONFIG: Record<Tier, { label: string; min: number; max: number; color: string; bg: string; border: string; icon: React.ReactNode }> = {
  bronze:   { label: "Bronze",   min: 0,    max: 500,  color: "#92400e", bg: "#fef3c7", border: "#fcd34d", icon: <TbTrophy size={18} /> },
  silver:   { label: "Argent",   min: 500,  max: 1000, color: "#475569", bg: "#f1f5f9", border: "#94a3b8", icon: <TbTrophy size={18} /> },
  gold:     { label: "Or",       min: 1000, max: 2000, color: "#92400e", bg: "#fef9c3", border: "#f59e0b", icon: <TbTrophy size={18} /> },
  platinum: { label: "Platine",  min: 2000, max: 5000, color: "#1e3a5f", bg: "#e0f2fe", border: "#38bdf8", icon: <TbTrophy size={18} /> },
};

const NEXT_TIER: Record<Tier, Tier | null> = {
  bronze: "silver", silver: "gold", gold: "platinum", platinum: null,
};

const TRANSACTIONS: Transaction[] = [
  { id: "TX-001", type: "earned",   points: 25,  description: "Commande chez Sushi House",   date: "2025-02-18T12:05:00Z" },
  { id: "TX-002", type: "earned",   points: 12,  description: "Commande chez Burger King",   date: "2025-02-15T20:30:00Z" },
  { id: "TX-003", type: "redeemed", points: -50, description: "Réduction –10 MAD appliquée", date: "2025-02-12T14:00:00Z" },
  { id: "TX-004", type: "earned",   points: 19,  description: "Commande chez Le Tajine",      date: "2025-02-12T14:00:00Z" },
  { id: "TX-005", type: "earned",   points: 10,  description: "Commande chez McDonald's",    date: "2025-02-07T13:40:00Z" },
  { id: "TX-006", type: "redeemed", points: -100,"description": "Livraison offerte utilisée", date: "2025-02-03T19:15:00Z" },
  { id: "TX-007", type: "earned",   points: 8,   description: "Commande chez Café Atlas",    date: "2025-01-18T09:35:00Z" },
  { id: "TX-008", type: "earned",   points: 50,  description: "Bonus inscription programme", date: "2024-11-10T09:00:00Z" },
];

const REWARDS: Reward[] = [
  { id: "RWD-001", title: "Réduction –10 MAD",    description: "À valoir sur votre prochaine commande", points_required: 50,  icon: <MdLocalOffer size={22} />,    category: "reduction",  available: true  },
  { id: "RWD-002", title: "Réduction –25 MAD",    description: "Sur toute commande ≥ 100 MAD",          points_required: 120, icon: <MdLocalOffer size={22} />,    category: "reduction",  available: true  },
  { id: "RWD-003", title: "Livraison offerte",     description: "Valable sur une commande",              points_required: 100, icon: <MdDeliveryDining size={22} />, category: "livraison",  available: true  },
  { id: "RWD-004", title: "Menu offert",           description: "Un menu de votre choix jusqu'à 60 MAD", points_required: 300, icon: <MdRestaurant size={22} />,    category: "cadeau",     available: false },
  { id: "RWD-005", title: "Réduction –50 MAD",    description: "Sur toute commande ≥ 200 MAD",          points_required: 250, icon: <MdLocalOffer size={22} />,    category: "reduction",  available: false },
  { id: "RWD-006", title: "Bon cadeau 100 MAD",   description: "Utilisable dans tous nos partenaires",  points_required: 500, icon: <MdCardGiftcard size={22} />,  category: "cadeau",     available: false },
];

const HOW_IT_WORKS = [
  { step: "01", title: "Commandez",          desc: "Chaque commande vous rapporte des points selon le montant dépensé.",       icon: <MdRestaurant size={20} />  },
  { step: "02", title: "Cumulez",            desc: "1 MAD dépensé = 1 point fidélité. Les points s'accumulent automatiquement.", icon: <TbCoin size={20} />        },
  { step: "03", title: "Débloquez des paliers", desc: "Atteignez les niveaux Bronze, Argent, Or et Platine pour des avantages exclusifs.", icon: <TbTrophy size={20} /> },
  { step: "04", title: "Échangez vos points", desc: "Utilisez vos points dans notre boutique de récompenses à tout moment.",   icon: <TbGift size={20} />        },
];

const navItems = [
  { id: "dashboard", href: "/client",           icon: <FiHome size={17} />,    label: "Tableau de bord"    },
  { id: "orders",    href: "/client/orders",    icon: <FiPackage size={17} />, label: "Mes commandes"      },
  { id: "favorites", href: "/client/favorites", icon: <FiHeart size={17} />,   label: "Favoris"            },
  { id: "addresses", href: "/client/addresses", icon: <FiMapPin size={17} />,  label: "Mes adresses"       },
  { id: "loyalty",   href: "/client/loyalty",   icon: <FiGift size={17} />,    label: "Programme fidélité" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function LoyaltyPage() {
  const router = useRouter();
  const [clientName,   setClientName]   = useState("Amine");
  const [activeReward, setActiveReward] = useState<Reward | null>(null);
  const [redeemed,     setRedeemed]     = useState<string[]>([]);
  const [txFilter,     setTxFilter]     = useState<"all" | "earned" | "redeemed">("all");
  const [showAll,      setShowAll]      = useState(false);

  useEffect(() => {
    const name = localStorage.getItem("clientName") || "Amine";
    setClientName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("clientToken");
    localStorage.removeItem("clientName");
    router.push("/");
  };

  const currentTier    = TIER_CONFIG[USER_TIER];
  const nextTierKey    = NEXT_TIER[USER_TIER];
  const nextTier       = nextTierKey ? TIER_CONFIG[nextTierKey] : null;
  const progressPoints = USER_POINTS - currentTier.min;
  const progressTotal  = (nextTier ? nextTier.min : currentTier.max) - currentTier.min;
  const progressPct    = Math.min((progressPoints / progressTotal) * 100, 100);

  const filteredTx = TRANSACTIONS.filter(t => txFilter === "all" || t.type === txFilter);
  const visibleTx  = showAll ? filteredTx : filteredTx.slice(0, 5);

  const handleRedeem = (reward: Reward) => {
    if (USER_POINTS < reward.points_required) return;
    setRedeemed(prev => [...prev, reward.id]);
    setActiveReward(null);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        :root {
          --g900:#021a0b; --g800:#0c5827; --g700:#107832; --g500:#20b574;
          --g200:#9de8bb; --g100:#d9f7e8; --g50:#f0fbf4;
          --gold:#f59e0b; --gold-bg:#fef9c3; --gold-light:#fffbeb;
          --bg:#f5f7f5; --white:#ffffff; --border:#eaeeea;
          --t1:#0d1a0f; --t2:#3d5244; --t3:#8aa090;
          --r-sm:10px; --r-md:16px; --r-lg:22px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 14px rgba(0,0,0,.04);
          --s2:0 8px 32px rgba(0,0,0,.12),0 2px 8px rgba(0,0,0,.06);
        }
        body { font-family:'Inter',sans-serif; background:var(--bg); color:var(--t1); -webkit-font-smoothing:antialiased; }
        h1,h2,h3,h4,h5,h6 { font-family:'Plus Jakarta Sans',sans-serif; }

        /* Header */
        .gh-header { background:var(--white); border-bottom:1px solid var(--border); position:sticky; top:0; z-index:200; }
        .gh-header-inner { max-width:1400px; margin:0 auto; padding:0 32px; height:66px; display:flex; align-items:center; gap:28px; }
        .gh-logo { display:flex; align-items:center; gap:9px; text-decoration:none; flex-shrink:0; }
        .gh-logo img { width:34px; height:34px; object-fit:contain; }
        .gh-logo-text { font-family:'Plus Jakarta Sans'; font-size:19px; font-weight:800; color:var(--t1); letter-spacing:-.4px; }
        .gh-logo-text span { color:var(--g700); }
        .gh-header-right { display:flex; align-items:center; gap:6px; margin-left:auto; }
        .gh-icon-btn { width:38px; height:38px; border-radius:10px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--t2); position:relative; transition:all .18s; }
        .gh-icon-btn:hover { background:var(--g50); border-color:var(--g200); color:var(--g800); }
        .gh-badge { position:absolute; top:-4px; right:-4px; min-width:16px; height:16px; padding:0 4px; border-radius:99px; background:var(--g800); color:#fff; font-size:9px; font-weight:700; display:flex; align-items:center; justify-content:center; border:2px solid var(--white); }
        .gh-avatar-pill { display:flex; align-items:center; gap:9px; padding:5px 12px 5px 5px; border-radius:99px; background:var(--bg); border:1.5px solid var(--border); cursor:pointer; margin-left:6px; transition:all .18s; }
        .gh-avatar-pill:hover { background:var(--g50); border-color:var(--g200); }
        .gh-av { width:30px; height:30px; border-radius:50%; background:linear-gradient(135deg,var(--g800),var(--g500)); color:#fff; font-size:13px; font-weight:700; font-family:'Plus Jakarta Sans'; display:flex; align-items:center; justify-content:center; }
        .gh-av-name { font-size:13px; font-weight:600; color:var(--t1); }

        /* Body */
        .gh-body { max-width:1400px; margin:0 auto; padding:26px 32px; display:grid; grid-template-columns:216px 1fr; gap:24px; }

        /* Sidebar */
        .gh-sidebar { display:flex; flex-direction:column; justify-content:space-between; position:sticky; top:90px; height:calc(100vh - 118px); }
        .gh-nav { display:flex; flex-direction:column; gap:1px; }
        .gh-nav-item { display:flex; align-items:center; gap:11px; padding:10px 13px; border-radius:var(--r-sm); font-size:13.5px; font-weight:500; color:var(--t2); text-decoration:none; transition:all .17s; }
        .gh-nav-item svg { opacity:.6; flex-shrink:0; }
        .gh-nav-item:hover { background:var(--g50); color:var(--g800); }
        .gh-nav-item:hover svg { opacity:1; }
        .gh-nav-item.active { background:var(--g100); color:var(--g800); font-weight:700; }
        .gh-nav-item.active svg { opacity:1; }
        .gh-nav-divider { height:1px; background:var(--border); margin:10px 4px; }
        .gh-nav-logout { display:flex; align-items:center; gap:11px; padding:10px 13px; border-radius:var(--r-sm); font-size:13.5px; font-weight:500; color:var(--t3); cursor:pointer; transition:all .17s; background:none; border:none; width:100%; font-family:'Inter'; }
        .gh-nav-logout:hover { background:#fef2f2; color:#b91c1c; }
        .gh-sidebar-foot { padding:0 4px; }
        .gh-sidebar-foot p { font-size:11px; color:var(--t3); }

        /* Content */
        .gh-content { display:flex; flex-direction:column; gap:22px; }

        /* Hero card */
        .gh-hero { background:linear-gradient(135deg, #021a0b 0%, #0c5827 55%, #117a38 100%); border-radius:var(--r-lg); padding:32px; position:relative; overflow:hidden; }
        .gh-hero::before { content:''; position:absolute; width:300px; height:300px; border-radius:50%; background:rgba(255,255,255,.035); top:-100px; right:-80px; }
        .gh-hero::after  { content:''; position:absolute; width:180px; height:180px; border-radius:50%; background:rgba(255,255,255,.025); bottom:-60px; right:160px; }
        .gh-hero-inner { display:flex; justify-content:space-between; align-items:flex-start; position:relative; z-index:1; gap:20px; }
        .gh-hero-left { flex:1; }
        .gh-hero-eyebrow { font-size:11px; font-weight:600; color:rgba(255,255,255,.55); text-transform:uppercase; letter-spacing:.6px; margin-bottom:8px; display:flex; align-items:center; gap:6px; }
        .gh-hero-points { font-size:52px; font-weight:800; font-family:'Plus Jakarta Sans'; color:#fff; line-height:1; margin-bottom:4px; }
        .gh-hero-points span { font-size:20px; font-weight:500; opacity:.7; }
        .gh-hero-sub { font-size:13px; color:rgba(255,255,255,.6); font-family:'Inter'; margin-bottom:24px; }

        /* Tier badge */
        .gh-tier-badge { display:inline-flex; align-items:center; gap:7px; padding:7px 14px; border-radius:99px; font-size:12.5px; font-weight:700; font-family:'Plus Jakarta Sans'; }

        /* Progress */
        .gh-progress-wrap { margin-top:20px; }
        .gh-progress-labels { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; }
        .gh-progress-label { font-size:12px; color:rgba(255,255,255,.6); }
        .gh-progress-pct { font-size:12px; font-weight:700; color:rgba(255,255,255,.9); font-family:'Plus Jakarta Sans'; }
        .gh-progress-bar { height:8px; background:rgba(255,255,255,.15); border-radius:99px; overflow:hidden; }
        .gh-progress-fill { height:100%; border-radius:99px; background:linear-gradient(90deg, #4ade80, #86efac); transition:width .8s ease; }
        .gh-progress-hint { font-size:11.5px; color:rgba(255,255,255,.5); margin-top:7px; font-family:'Inter'; }

        /* Hero stats */
        .gh-hero-stats { display:flex; flex-direction:column; gap:10px; }
        .gh-hstat { background:rgba(255,255,255,.09); border:1px solid rgba(255,255,255,.13); border-radius:14px; padding:14px 18px; text-align:center; min-width:100px; backdrop-filter:blur(6px); }
        .gh-hstat-v { font-size:20px; font-weight:800; font-family:'Plus Jakarta Sans'; color:#fff; display:block; }
        .gh-hstat-l { font-size:11px; color:rgba(255,255,255,.55); display:block; margin-top:2px; }

        /* Tier roadmap */
        .gh-tiers { background:var(--white); border-radius:var(--r-lg); padding:24px 28px; box-shadow:var(--s1); }
        .gh-section-title { font-size:16px; font-weight:700; color:var(--t1); margin-bottom:18px; }
        .gh-tier-row { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
        .gh-tier-card { border-radius:var(--r-md); padding:16px; border:2px solid var(--border); position:relative; transition:all .2s; }
        .gh-tier-card.current { box-shadow:0 0 0 3px rgba(245,158,11,.25); }
        .gh-tier-card.locked { opacity:.55; }
        .gh-tier-top { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; }
        .gh-tier-icon { width:38px; height:38px; border-radius:10px; display:flex; align-items:center; justify-content:center; }
        .gh-tier-name { font-size:14px; font-weight:800; font-family:'Plus Jakarta Sans'; margin-bottom:2px; }
        .gh-tier-range { font-size:11px; color:var(--t3); }
        .gh-tier-perks { display:flex; flex-direction:column; gap:5px; margin-top:10px; }
        .gh-tier-perk { display:flex; align-items:center; gap:6px; font-size:11.5px; color:var(--t2); }
        .gh-tier-perk svg { flex-shrink:0; color:var(--g700); }
        .gh-current-pill { position:absolute; top:-9px; left:50%; transform:translateX(-50%); background:var(--g800); color:#fff; font-size:9.5px; font-weight:700; font-family:'Plus Jakarta Sans'; padding:3px 10px; border-radius:99px; white-space:nowrap; }

        /* Split */
        .gh-split { display:grid; grid-template-columns:3fr 2fr; gap:22px; }

        /* Rewards */
        .gh-rewards { background:var(--white); border-radius:var(--r-lg); padding:24px 28px; box-shadow:var(--s1); }
        .gh-rewards-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
        .gh-reward-card { border:1.5px solid var(--border); border-radius:var(--r-md); padding:16px; transition:all .2s; cursor:pointer; position:relative; }
        .gh-reward-card:hover:not(.locked) { border-color:var(--g200); box-shadow:0 4px 14px rgba(12,88,39,.08); transform:translateY(-1px); }
        .gh-reward-card.locked { opacity:.6; cursor:not-allowed; }
        .gh-reward-card.redeemed { border-color:var(--g500); background:var(--g50); }
        .gh-reward-icon { width:40px; height:40px; border-radius:10px; display:flex; align-items:center; justify-content:center; margin-bottom:10px; }
        .gh-reward-title { font-size:13px; font-weight:700; color:var(--t1); margin-bottom:3px; }
        .gh-reward-desc  { font-size:11.5px; color:var(--t3); margin-bottom:10px; line-height:1.45; }
        .gh-reward-footer { display:flex; justify-content:space-between; align-items:center; }
        .gh-reward-pts { display:flex; align-items:center; gap:4px; font-size:12.5px; font-weight:700; color:var(--g800); font-family:'Plus Jakarta Sans'; }
        .gh-reward-cta { font-size:11px; font-weight:700; padding:4px 10px; border-radius:7px; border:none; cursor:pointer; font-family:'Plus Jakarta Sans'; }
        .gh-reward-cta.available { background:var(--g800); color:#fff; }
        .gh-reward-cta.available:hover { background:var(--g700); }
        .gh-reward-cta.locked { background:var(--bg); color:var(--t3); border:1px solid var(--border); cursor:not-allowed; display:flex; align-items:center; gap:4px; }
        .gh-reward-cta.done { background:var(--g100); color:var(--g800); display:flex; align-items:center; gap:4px; }
        .gh-reward-lock { position:absolute; top:10px; right:10px; color:var(--t3); }

        /* Transactions */
        .gh-tx { background:var(--white); border-radius:var(--r-lg); padding:24px 28px; box-shadow:var(--s1); }
        .gh-tx-toolbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
        .gh-tx-tabs { display:flex; gap:6px; }
        .gh-tx-tab { padding:5px 12px; border-radius:99px; font-size:12px; font-weight:600; font-family:'Plus Jakarta Sans'; cursor:pointer; border:1.5px solid var(--border); background:var(--bg); color:var(--t2); transition:all .18s; }
        .gh-tx-tab:hover { border-color:var(--g200); color:var(--g800); }
        .gh-tx-tab.active { background:var(--g800); border-color:var(--g800); color:#fff; }
        .gh-tx-list { display:flex; flex-direction:column; }
        .gh-tx-row { display:flex; align-items:center; gap:12px; padding:12px 0; border-bottom:1px solid var(--border); }
        .gh-tx-row:last-child { border-bottom:none; }
        .gh-tx-icon { width:38px; height:38px; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .gh-tx-icon.earned   { background:var(--g100); color:var(--g800); }
        .gh-tx-icon.redeemed { background:#fef2f2; color:#b91c1c; }
        .gh-tx-desc { flex:1; font-size:13px; font-weight:500; color:var(--t1); }
        .gh-tx-date { font-size:11px; color:var(--t3); margin-top:2px; }
        .gh-tx-pts { font-size:14px; font-weight:800; font-family:'Plus Jakarta Sans'; }
        .gh-tx-pts.earned   { color:var(--g800); }
        .gh-tx-pts.redeemed { color:#b91c1c; }
        .gh-show-more { width:100%; margin-top:14px; padding:9px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--bg); font-size:13px; font-weight:600; color:var(--t2); cursor:pointer; font-family:'Plus Jakarta Sans'; transition:all .18s; display:flex; align-items:center; justify-content:center; gap:6px; }
        .gh-show-more:hover { background:var(--g50); border-color:var(--g200); color:var(--g800); }

        /* How it works */
        .gh-how { background:var(--white); border-radius:var(--r-lg); padding:24px 28px; box-shadow:var(--s1); }
        .gh-how-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
        .gh-how-card { text-align:center; padding:20px 12px; }
        .gh-how-step { font-size:11px; font-weight:700; color:var(--t3); letter-spacing:.6px; text-transform:uppercase; margin-bottom:12px; font-family:'Plus Jakarta Sans'; }
        .gh-how-icon { width:52px; height:52px; border-radius:14px; background:var(--g50); border:1.5px solid var(--g200); display:flex; align-items:center; justify-content:center; margin:0 auto 12px; color:var(--g800); }
        .gh-how-title { font-size:13.5px; font-weight:700; color:var(--t1); margin-bottom:6px; }
        .gh-how-desc  { font-size:12px; color:var(--t3); line-height:1.55; }

        /* Modal */
        .gh-overlay { position:fixed; inset:0; background:rgba(0,0,0,.4); z-index:300; display:flex; align-items:center; justify-content:center; padding:20px; }
        .gh-modal { background:var(--white); border-radius:var(--r-lg); width:100%; max-width:400px; box-shadow:var(--s2); animation:popIn .22s ease; overflow:hidden; }
        @keyframes popIn { from { opacity:0; transform:scale(.96) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }
        .gh-modal-head-color { padding:28px 24px; display:flex; flex-direction:column; align-items:center; text-align:center; background:linear-gradient(135deg,#021a0b,#0c5827); color:#fff; }
        .gh-modal-reward-icon { width:60px; height:60px; border-radius:16px; background:rgba(255,255,255,.15); display:flex; align-items:center; justify-content:center; margin-bottom:14px; }
        .gh-modal-reward-title { font-size:20px; font-weight:800; margin-bottom:4px; }
        .gh-modal-reward-desc  { font-size:13px; opacity:.75; }
        .gh-modal-body { padding:22px 24px; }
        .gh-modal-info-row { display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border); }
        .gh-modal-info-row:last-child { border-bottom:none; }
        .gh-modal-info-label { font-size:13px; color:var(--t3); }
        .gh-modal-info-val   { font-size:13px; font-weight:700; color:var(--t1); font-family:'Plus Jakarta Sans'; }
        .gh-modal-footer { padding:0 24px 24px; display:flex; gap:10px; }
        .gh-btn-cancel { flex:1; padding:11px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--bg); font-size:13.5px; font-weight:600; color:var(--t2); cursor:pointer; font-family:'Plus Jakarta Sans'; transition:all .18s; }
        .gh-btn-cancel:hover { background:#fef2f2; border-color:#fca5a5; color:#b91c1c; }
        .gh-btn-confirm { flex:2; padding:11px; border-radius:var(--r-sm); border:none; background:var(--g800); color:#fff; font-size:13.5px; font-weight:700; cursor:pointer; font-family:'Plus Jakarta Sans'; transition:background .18s; display:flex; align-items:center; justify-content:center; gap:7px; }
        .gh-btn-confirm:hover { background:var(--g700); }

        /* Animations */
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .gh-content > * { animation:fadeUp .32s ease both; }
        .gh-content > *:nth-child(1) { animation-delay:.04s; }
        .gh-content > *:nth-child(2) { animation-delay:.08s; }
        .gh-content > *:nth-child(3) { animation-delay:.12s; }
        .gh-content > *:nth-child(4) { animation-delay:.16s; }
        .gh-content > *:nth-child(5) { animation-delay:.20s; }

        @media (max-width:1100px) { .gh-body { grid-template-columns:1fr; } .gh-sidebar { display:none; } }
        @media (max-width:900px)  { .gh-split { grid-template-columns:1fr; } .gh-tier-row { grid-template-columns:repeat(2,1fr); } .gh-how-grid { grid-template-columns:repeat(2,1fr); } }
        @media (max-width:640px)  { .gh-body { padding:14px 16px; } .gh-rewards-grid { grid-template-columns:1fr; } .gh-hero-stats { flex-direction:row; } .gh-hero-inner { flex-direction:column; } }
      `}</style>

      {/* ── HEADER ── */}
      <header className="gh-header">
        <div className="gh-header-inner">
          <Link href="/client" className="gh-logo">
            <Image src="/logo.png" alt="GhilaDelivery" width={34} height={34} />
            <span className="gh-logo-text">Ghila<span>Delivery</span></span>
          </Link>
          <div className="gh-header-right">
            <button className="gh-icon-btn" aria-label="Notifications">
              <FiBell size={16} />
              <span className="gh-badge">2</span>
            </button>
            <button className="gh-icon-btn" aria-label="Mon panier">
              <FiShoppingCart size={16} />
              <span className="gh-badge">3</span>
            </button>
            <div className="gh-avatar-pill" role="button" tabIndex={0}>
              <div className="gh-av">{clientName.charAt(0).toUpperCase()}</div>
              <span className="gh-av-name">{clientName}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── BODY ── */}
      <div className="gh-body">

        {/* Sidebar */}
        <aside className="gh-sidebar">
          <nav className="gh-nav">
            {navItems.map(item => (
              <Link key={item.id} href={item.href} className={`gh-nav-item ${item.id === "loyalty" ? "active" : ""}`}>
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="gh-nav-divider" />
            <Link href="/client/settings" className="gh-nav-item">
              <FiSettings size={17} />
              <span>Paramètres</span>
            </Link>
            <button className="gh-nav-logout" onClick={handleLogout}>
              <FiLogOut size={17} />
              <span>Se déconnecter</span>
            </button>
          </nav>
          <div className="gh-sidebar-foot">
            <p>GhilaDelivery — Version 1.0.0</p>
          </div>
        </aside>

        {/* Main */}
        <main className="gh-content">

          {/* ── HERO ── */}
          <div className="gh-hero">
            <div className="gh-hero-inner">
              <div className="gh-hero-left">
                <p className="gh-hero-eyebrow">
                  <TbFlame size={14} /> Programme de fidélité
                </p>
                <p className="gh-hero-points">
                  {USER_POINTS.toLocaleString("fr-FR")} <span>pts</span>
                </p>
                <p className="gh-hero-sub">Solde de points disponibles</p>
                <span
                  className="gh-tier-badge"
                  style={{ background: "rgba(245,158,11,.2)", color: "#fef9c3", border: "1px solid rgba(245,158,11,.3)" }}
                >
                  <TbTrophy size={14} /> Niveau {currentTier.label}
                </span>

                {/* Progress to next tier */}
                {nextTier && nextTierKey && (
                  <div className="gh-progress-wrap">
                    <div className="gh-progress-labels">
                      <span className="gh-progress-label">
                        {USER_POINTS} pts → {nextTier.min} pts pour atteindre {nextTier.label}
                      </span>
                      <span className="gh-progress-pct">{Math.round(progressPct)}%</span>
                    </div>
                    <div className="gh-progress-bar">
                      <div className="gh-progress-fill" style={{ width: `${progressPct}%` }} />
                    </div>
                    <p className="gh-progress-hint">
                      Il vous manque {nextTier.min - USER_POINTS} points pour passer au niveau {TIER_CONFIG[nextTierKey].label}.
                    </p>
                  </div>
                )}
              </div>
              <div className="gh-hero-stats">
                <div className="gh-hstat">
                  <span className="gh-hstat-v">12</span>
                  <span className="gh-hstat-l">Commandes</span>
                </div>
                <div className="gh-hstat">
                  <span className="gh-hstat-v">150</span>
                  <span className="gh-hstat-l">Pts utilisés</span>
                </div>
                <div className="gh-hstat">
                  <span className="gh-hstat-v">1 000</span>
                  <span className="gh-hstat-l">Pts gagnés</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── TIER ROADMAP ── */}
          <div className="gh-tiers">
            <p className="gh-section-title">Niveaux & avantages</p>
            <div className="gh-tier-row">
              {TIER_ORDER.map(tierKey => {
                const tc      = TIER_CONFIG[tierKey];
                const isCurrent = tierKey === USER_TIER;
                const isLocked  = TIER_ORDER.indexOf(tierKey) > TIER_ORDER.indexOf(USER_TIER);
                const perks: Record<Tier, string[]> = {
                  bronze:   ["Points x1 par commande", "Accès aux réductions de base"],
                  silver:   ["Points x1.5 par commande", "Livraison offerte 1×/mois", "Support prioritaire"],
                  gold:     ["Points x2 par commande", "Livraison offerte illimitée", "Accès aux offres exclusives"],
                  platinum: ["Points x3 par commande", "Livraison express offerte", "Gestionnaire dédié", "Invitations événements"],
                };
                return (
                  <div key={tierKey} className={`gh-tier-card ${isCurrent ? "current" : ""} ${isLocked ? "locked" : ""}`} style={{ borderColor: isCurrent ? tc.border : undefined }}>
                    {isCurrent && <span className="gh-current-pill">Votre niveau actuel</span>}
                    <div className="gh-tier-top">
                      <div>
                        <p className="gh-tier-name" style={{ color: tc.color }}>{tc.label}</p>
                        <p className="gh-tier-range">{tc.min.toLocaleString()} – {tc.max.toLocaleString()} pts</p>
                      </div>
                      <div className="gh-tier-icon" style={{ background: tc.bg, color: tc.color }}>
                        {isLocked ? <FiLock size={16} /> : tc.icon}
                      </div>
                    </div>
                    <div className="gh-tier-perks">
                      {perks[tierKey].map((p, i) => (
                        <div key={i} className="gh-tier-perk">
                          {isLocked ? <FiLock size={10} style={{ color: "var(--t3)" }} /> : <FiCheck size={11} />}
                          {p}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── SPLIT : Rewards + Transactions ── */}
          <div className="gh-split">

            {/* Rewards */}
            <div className="gh-rewards">
              <p className="gh-section-title">Boutique de récompenses</p>
              <div className="gh-rewards-grid">
                {REWARDS.map(reward => {
                  const canRedeem  = USER_POINTS >= reward.points_required && reward.available;
                  const isRedeemed = redeemed.includes(reward.id);
                  const catColors: Record<string, { bg: string; color: string }> = {
                    reduction: { bg: "#d9f7e8", color: "#0c5827" },
                    livraison: { bg: "#dbeafe", color: "#1565c0" },
                    cadeau:    { bg: "#fef3c7", color: "#92400e" },
                  };
                  const cc = catColors[reward.category];
                  return (
                    <div
                      key={reward.id}
                      className={`gh-reward-card ${!canRedeem && !isRedeemed ? "locked" : ""} ${isRedeemed ? "redeemed" : ""}`}
                      onClick={() => canRedeem && !isRedeemed && setActiveReward(reward)}
                    >
                      {!canRedeem && !isRedeemed && (
                        <span className="gh-reward-lock"><FiLock size={13} /></span>
                      )}
                      <div className="gh-reward-icon" style={{ background: cc.bg, color: cc.color }}>
                        {reward.icon}
                      </div>
                      <p className="gh-reward-title">{reward.title}</p>
                      <p className="gh-reward-desc">{reward.description}</p>
                      <div className="gh-reward-footer">
                        <span className="gh-reward-pts">
                          <TbCoin size={14} /> {reward.points_required} pts
                        </span>
                        {isRedeemed ? (
                          <button className="gh-reward-cta done">
                            <FiCheck size={11} /> Utilisé
                          </button>
                        ) : canRedeem ? (
                          <button className="gh-reward-cta available">Utiliser</button>
                        ) : (
                          <button className="gh-reward-cta locked" disabled>
                            <FiLock size={10} />
                            {reward.points_required - USER_POINTS} pts manquants
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Transactions */}
            <div className="gh-tx">
              <div className="gh-tx-toolbar">
                <p className="gh-section-title" style={{ marginBottom: 0 }}>Historique des points</p>
                <div className="gh-tx-tabs">
                  {([["all","Tous"],["earned","Gagnés"],["redeemed","Utilisés"]] as const).map(([key, label]) => (
                    <button key={key} className={`gh-tx-tab ${txFilter === key ? "active" : ""}`} onClick={() => setTxFilter(key)}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="gh-tx-list">
                {visibleTx.map(tx => (
                  <div key={tx.id} className="gh-tx-row">
                    <div className={`gh-tx-icon ${tx.type}`}>
                      {tx.type === "earned"
                        ? <FiTrendingUp size={15} />
                        : <MdCardGiftcard size={15} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p className="gh-tx-desc">{tx.description}</p>
                      <p className="gh-tx-date">{formatDate(tx.date)} · {formatTime(tx.date)}</p>
                    </div>
                    <span className={`gh-tx-pts ${tx.type}`}>
                      {tx.points > 0 ? "+" : ""}{tx.points} pts
                    </span>
                  </div>
                ))}
              </div>

              {filteredTx.length > 5 && (
                <button className="gh-show-more" onClick={() => setShowAll(s => !s)}>
                  {showAll
                    ? "Afficher moins"
                    : <>Voir les {filteredTx.length - 5} transactions restantes <FiChevronRight size={14} /></>}
                </button>
              )}
            </div>
          </div>

          {/* ── HOW IT WORKS ── */}
          <div className="gh-how">
            <p className="gh-section-title">Comment fonctionne le programme ?</p>
            <div className="gh-how-grid">
              {HOW_IT_WORKS.map(item => (
                <div key={item.step} className="gh-how-card">
                  <p className="gh-how-step">Étape {item.step}</p>
                  <div className="gh-how-icon">{item.icon}</div>
                  <p className="gh-how-title">{item.title}</p>
                  <p className="gh-how-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </main>
      </div>

      {/* ── REDEEM MODAL ── */}
      {activeReward && (
        <div className="gh-overlay" onClick={() => setActiveReward(null)}>
          <div className="gh-modal" onClick={e => e.stopPropagation()}>
            <div className="gh-modal-head-color">
              <div className="gh-modal-reward-icon">
                {activeReward.icon}
              </div>
              <p className="gh-modal-reward-title">{activeReward.title}</p>
              <p className="gh-modal-reward-desc">{activeReward.description}</p>
            </div>
            <div className="gh-modal-body">
              {[
                { label: "Points requis",         val: `${activeReward.points_required} pts` },
                { label: "Votre solde actuel",    val: `${USER_POINTS} pts` },
                { label: "Solde après échange",   val: `${USER_POINTS - activeReward.points_required} pts` },
              ].map(r => (
                <div key={r.label} className="gh-modal-info-row">
                  <span className="gh-modal-info-label">{r.label}</span>
                  <span className="gh-modal-info-val">{r.val}</span>
                </div>
              ))}
            </div>
            <div className="gh-modal-footer">
              <button className="gh-btn-cancel" onClick={() => setActiveReward(null)}>Annuler</button>
              <button className="gh-btn-confirm" onClick={() => handleRedeem(activeReward)}>
                <FiZap size={15} /> Confirmer l'échange
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}