"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FiHome, FiPackage, FiHeart, FiMapPin, FiGift,
  FiShoppingCart, FiBell, FiLogOut, FiSettings,
  FiChevronRight, FiClock, FiFilter, FiSearch,
  FiX, FiCheckCircle, FiAlertCircle, FiTruck,
  FiRotateCw, FiEye, FiCalendar,
} from "react-icons/fi";
import { MdRestaurant, MdDeliveryDining, MdStorefront } from "react-icons/md";
import { TbShoppingCartX } from "react-icons/tb";

// ─── Types ────────────────────────────────────────────────────────────────────

type OrderStatus = "pending" | "preparation" | "en_route" | "delivered" | "cancelled";

interface Order {
  id: string;
  user_id: string;
  shop_id: string;
  shop_name: string;
  total_price: number;
  status: OrderStatus;
  delivery_address: string;
  created_at: string;
  updated_at: string;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_ORDERS: Order[] = [
  { id: "ORD-4923", user_id: "USR-001", shop_id: "SHP-012", shop_name: "Sushi House",  total_price: 250.00, status: "en_route",    delivery_address: "12 Rue Ibn Batouta, Agadir",          created_at: "2025-02-20T12:34:00Z", updated_at: "2025-02-20T13:10:00Z" },
  { id: "ORD-4922", user_id: "USR-001", shop_id: "SHP-012", shop_name: "Sushi House",  total_price: 250.00, status: "delivered",   delivery_address: "12 Rue Ibn Batouta, Agadir",          created_at: "2025-02-18T11:20:00Z", updated_at: "2025-02-18T12:05:00Z" },
  { id: "ORD-4910", user_id: "USR-001", shop_id: "SHP-007", shop_name: "Burger King",  total_price: 120.00, status: "delivered",   delivery_address: "12 Rue Ibn Batouta, Agadir",          created_at: "2025-02-15T19:45:00Z", updated_at: "2025-02-15T20:30:00Z" },
  { id: "ORD-4895", user_id: "USR-001", shop_id: "SHP-021", shop_name: "Le Tajine",    total_price: 185.00, status: "delivered",   delivery_address: "Résidence Almaz, Appt 4B, Agadir",    created_at: "2025-02-12T13:10:00Z", updated_at: "2025-02-12T14:00:00Z" },
  { id: "ORD-4850", user_id: "USR-001", shop_id: "SHP-003", shop_name: "Pizza Hut",    total_price: 85.00,  status: "cancelled",   delivery_address: "12 Rue Ibn Batouta, Agadir",          created_at: "2025-02-10T20:00:00Z", updated_at: "2025-02-10T20:12:00Z" },
  { id: "ORD-4821", user_id: "USR-001", shop_id: "SHP-009", shop_name: "McDonald's",   total_price: 95.50,  status: "delivered",   delivery_address: "12 Rue Ibn Batouta, Agadir",          created_at: "2025-02-07T12:55:00Z", updated_at: "2025-02-07T13:40:00Z" },
  { id: "ORD-4798", user_id: "USR-001", shop_id: "SHP-015", shop_name: "Noodle Bar",   total_price: 160.00, status: "delivered",   delivery_address: "Résidence Almaz, Appt 4B, Agadir",    created_at: "2025-02-03T18:30:00Z", updated_at: "2025-02-03T19:15:00Z" },
  { id: "ORD-4762", user_id: "USR-001", shop_id: "SHP-031", shop_name: "Green Bowl",   total_price: 75.00,  status: "cancelled",   delivery_address: "12 Rue Ibn Batouta, Agadir",          created_at: "2025-01-28T13:00:00Z", updated_at: "2025-01-28T13:08:00Z" },
  { id: "ORD-4711", user_id: "USR-001", shop_id: "SHP-007", shop_name: "Burger King",  total_price: 110.00, status: "delivered",   delivery_address: "12 Rue Ibn Batouta, Agadir",          created_at: "2025-01-22T20:15:00Z", updated_at: "2025-01-22T21:05:00Z" },
  { id: "ORD-4680", user_id: "USR-001", shop_id: "SHP-044", shop_name: "Café Atlas",   total_price: 55.00,  status: "delivered",   delivery_address: "Résidence Almaz, Appt 4B, Agadir",    created_at: "2025-01-18T09:00:00Z", updated_at: "2025-01-18T09:35:00Z" },
];

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bg: string; dot: string }> = {
  pending:     { label: "En attente",     color: "#92400e", bg: "#fef3c7", dot: "#f59e0b" },
  preparation: { label: "En préparation", color: "#1d4ed8", bg: "#dbeafe", dot: "#3b82f6" },
  en_route:    { label: "En route",       color: "#065f46", bg: "#d1fae5", dot: "#10b981" },
  delivered:   { label: "Livré",          color: "#15803d", bg: "#dcfce7", dot: "#22c55e" },
  cancelled:   { label: "Annulé",         color: "#b91c1c", bg: "#fee2e2", dot: "#ef4444" },
};

const FILTERS: { key: OrderStatus | "all"; label: string }[] = [
  { key: "all",        label: "Toutes"         },
  { key: "en_route",   label: "En route"       },
  { key: "delivered",  label: "Livrées"        },
  { key: "cancelled",  label: "Annulées"       },
  { key: "preparation",label: "En préparation" },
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
function formatPrice(p: number) {
  return p.toFixed(2).replace(".", ",") + " MAD";
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function OrdersPage() {
  const router = useRouter();
  const [clientName, setClientName] = useState("Amine");
  const [search,     setSearch]     = useState("");
  const [activeTab,  setActiveTab]  = useState<OrderStatus | "all">("all");
  const [selected,   setSelected]   = useState<Order | null>(null);

  useEffect(() => {
    const name = localStorage.getItem("clientName") || "Amine";
    setClientName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("clientToken");
    localStorage.removeItem("clientName");
    router.push("/");
  };

  const filtered = MOCK_ORDERS.filter(o => {
    const matchTab    = activeTab === "all" || o.status === activeTab;
    const matchSearch = o.shop_name.toLowerCase().includes(search.toLowerCase()) ||
                        o.id.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  // Stats
  const total     = MOCK_ORDERS.length;
  const delivered = MOCK_ORDERS.filter(o => o.status === "delivered").length;
  const totalSpent= MOCK_ORDERS.filter(o => o.status === "delivered").reduce((s, o) => s + o.total_price, 0);
  const active    = MOCK_ORDERS.filter(o => ["pending","preparation","en_route"].includes(o.status)).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        :root {
          --g900:#021a0b; --g800:#0c5827; --g700:#107832; --g500:#20b574;
          --g200:#9de8bb; --g100:#d9f7e8; --g50:#f0fbf4;
          --bg:#f5f7f5; --white:#ffffff; --border:#eaeeea;
          --t1:#0d1a0f; --t2:#3d5244; --t3:#8aa090;
          --r-sm:10px; --r-md:16px; --r-lg:22px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 14px rgba(0,0,0,.04);
          --s2:0 4px 24px rgba(12,88,39,.09),0 1px 3px rgba(12,88,39,.04);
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

        /* Page content */
        .gh-content { display:flex; flex-direction:column; gap:20px; }

        /* Page header */
        .gh-page-header { display:flex; justify-content:space-between; align-items:flex-start; }
        .gh-page-title { font-size:22px; font-weight:800; color:var(--t1); }
        .gh-page-sub { font-size:13px; color:var(--t3); margin-top:4px; font-family:'Inter'; }

        /* Stats row */
        .gh-stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; }
        .gh-stat-card { background:var(--white); border-radius:var(--r-md); padding:18px 20px; box-shadow:var(--s1); display:flex; align-items:center; gap:14px; }
        .gh-stat-icon { width:42px; height:42px; border-radius:11px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .gh-stat-val { font-size:20px; font-weight:800; font-family:'Plus Jakarta Sans'; color:var(--t1); }
        .gh-stat-lbl { font-size:11.5px; color:var(--t3); margin-top:1px; }

        /* Toolbar */
        .gh-toolbar { display:flex; align-items:center; gap:12px; background:var(--white); border-radius:var(--r-md); padding:14px 18px; box-shadow:var(--s1); }
        .gh-search-wrap { flex:1; position:relative; display:flex; align-items:center; }
        .gh-search-wrap svg { position:absolute; left:12px; color:var(--t3); pointer-events:none; }
        .gh-search-wrap input { width:100%; padding:9px 12px 9px 38px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--bg); font-size:13.5px; font-family:'Inter'; color:var(--t1); outline:none; transition:border-color .2s,box-shadow .2s; }
        .gh-search-wrap input:focus { border-color:var(--g700); box-shadow:0 0 0 3px rgba(12,88,39,.1); }
        .gh-search-wrap input::placeholder { color:var(--t3); }
        .gh-tabs { display:flex; gap:6px; flex-wrap:wrap; }
        .gh-tab { padding:7px 14px; border-radius:99px; font-size:12.5px; font-weight:600; font-family:'Plus Jakarta Sans'; cursor:pointer; border:1.5px solid var(--border); background:var(--bg); color:var(--t2); transition:all .18s; white-space:nowrap; }
        .gh-tab:hover { border-color:var(--g200); color:var(--g800); }
        .gh-tab.active { background:var(--g800); border-color:var(--g800); color:#fff; }

        /* Table */
        .gh-table-wrap { background:var(--white); border-radius:var(--r-lg); box-shadow:var(--s1); overflow:hidden; }
        .gh-table-head { display:grid; grid-template-columns:1.4fr 1fr .8fr 1.6fr .9fr .8fr .7fr; gap:0; padding:0 24px; background:var(--bg); border-bottom:1px solid var(--border); }
        .gh-th { padding:12px 8px; font-size:11px; font-weight:700; font-family:'Plus Jakarta Sans'; color:var(--t3); text-transform:uppercase; letter-spacing:.5px; }
        .gh-table-body { display:flex; flex-direction:column; }
        .gh-row { display:grid; grid-template-columns:1.4fr 1fr .8fr 1.6fr .9fr .8fr .7fr; gap:0; padding:0 24px; border-bottom:1px solid var(--border); align-items:center; transition:background .15s; cursor:pointer; }
        .gh-row:last-child { border-bottom:none; }
        .gh-row:hover { background:var(--g50); }
        .gh-td { padding:15px 8px; font-size:13px; color:var(--t1); }
        .gh-order-id { font-size:13px; font-weight:700; font-family:'Plus Jakarta Sans'; color:var(--g800); }
        .gh-order-date-main { font-size:12.5px; font-weight:500; color:var(--t1); }
        .gh-order-date-sub  { font-size:11px; color:var(--t3); margin-top:1px; }
        .gh-shop-row { display:flex; align-items:center; gap:9px; }
        .gh-shop-ico { width:32px; height:32px; border-radius:8px; background:var(--g50); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--g800); flex-shrink:0; }
        .gh-shop-name { font-size:13px; font-weight:600; color:var(--t1); }
        .gh-shop-id   { font-size:11px; color:var(--t3); }
        .gh-addr { font-size:11.5px; color:var(--t2); display:flex; align-items:flex-start; gap:5px; line-height:1.4; }
        .gh-price { font-size:14px; font-weight:700; font-family:'Plus Jakarta Sans'; color:var(--t1); }
        .gh-status-pill { display:inline-flex; align-items:center; gap:5px; padding:4px 10px; border-radius:99px; font-size:11px; font-weight:700; font-family:'Plus Jakarta Sans'; }
        .gh-status-dot { width:6px; height:6px; border-radius:50%; flex-shrink:0; }
        .gh-action-btn { width:30px; height:30px; border-radius:8px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--t2); transition:all .18s; }
        .gh-action-btn:hover { background:var(--g50); border-color:var(--g200); color:var(--g800); }

        /* Empty */
        .gh-empty { text-align:center; padding:60px 20px; }
        .gh-empty-ico { width:60px; height:60px; border-radius:16px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; margin:0 auto 16px; color:var(--t3); }
        .gh-empty-title { font-size:16px; font-weight:700; color:var(--t1); margin-bottom:6px; }
        .gh-empty-sub { font-size:13px; color:var(--t3); }

        /* Detail drawer */
        .gh-overlay { position:fixed; inset:0; background:rgba(0,0,0,.35); z-index:300; display:flex; justify-content:flex-end; }
        .gh-drawer { width:440px; background:var(--white); height:100vh; overflow-y:auto; padding:28px; display:flex; flex-direction:column; gap:22px; animation:slideIn .25s ease; }
        @keyframes slideIn { from { transform:translateX(100%); } to { transform:translateX(0); } }
        .gh-drawer-head { display:flex; justify-content:space-between; align-items:center; }
        .gh-drawer-title { font-size:18px; font-weight:800; color:var(--t1); }
        .gh-close-btn { width:34px; height:34px; border-radius:9px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--t2); transition:all .18s; }
        .gh-close-btn:hover { background:#fef2f2; border-color:#fca5a5; color:#b91c1c; }
        .gh-drawer-section { border-top:1px solid var(--border); padding-top:18px; }
        .gh-drawer-label { font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.6px; color:var(--t3); margin-bottom:10px; font-family:'Plus Jakarta Sans'; }
        .gh-drawer-row { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; }
        .gh-drawer-key { font-size:13px; color:var(--t3); }
        .gh-drawer-val { font-size:13px; font-weight:600; color:var(--t1); text-align:right; max-width:58%; }
        .gh-drawer-total { background:var(--g50); border-radius:var(--r-sm); padding:14px 16px; display:flex; justify-content:space-between; align-items:center; }
        .gh-drawer-total-lbl { font-size:14px; font-weight:700; color:var(--t1); }
        .gh-drawer-total-val { font-size:18px; font-weight:800; color:var(--g800); font-family:'Plus Jakarta Sans'; }
        .gh-reorder-btn { width:100%; padding:13px; border-radius:var(--r-sm); background:var(--g800); color:#fff; border:none; font-size:14px; font-weight:700; font-family:'Plus Jakarta Sans'; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; transition:background .2s; margin-top:4px; }
        .gh-reorder-btn:hover { background:var(--g700); }

        /* Timeline inside drawer */
        .gh-timeline { display:flex; flex-direction:column; gap:0; }
        .gh-tl-item { display:flex; gap:12px; }
        .gh-tl-left { display:flex; flex-direction:column; align-items:center; }
        .gh-tl-dot { width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-size:13px; }
        .gh-tl-dot.done { background:var(--g800); color:#fff; }
        .gh-tl-dot.idle { background:var(--bg); border:1.5px solid var(--border); color:var(--t3); }
        .gh-tl-line { flex:1; width:2px; background:var(--border); margin:3px auto; min-height:20px; }
        .gh-tl-line.done { background:var(--g800); }
        .gh-tl-content { padding:4px 0 18px; }
        .gh-tl-title { font-size:13px; font-weight:600; color:var(--t1); }
        .gh-tl-time  { font-size:11px; color:var(--t3); margin-top:2px; }

        /* Animations */
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .gh-content > * { animation:fadeUp .32s ease both; }
        .gh-content > *:nth-child(1) { animation-delay:.04s; }
        .gh-content > *:nth-child(2) { animation-delay:.08s; }
        .gh-content > *:nth-child(3) { animation-delay:.12s; }
        .gh-content > *:nth-child(4) { animation-delay:.16s; }

        @media (max-width:1100px) { .gh-body { grid-template-columns:1fr; } .gh-sidebar { display:none; } }
        @media (max-width:900px) {
          .gh-stats-row { grid-template-columns:repeat(2,1fr); }
          .gh-table-head, .gh-row { grid-template-columns:1.2fr 1fr .8fr .9fr .7fr; }
          .gh-th:nth-child(4), .gh-td:nth-child(4) { display:none; }
          .gh-th:nth-child(7), .gh-td:nth-child(7) { display:none; }
          .gh-drawer { width:100%; }
        }
        @media (max-width:640px) {
          .gh-body { padding:14px 16px; }
          .gh-toolbar { flex-direction:column; align-items:stretch; }
          .gh-table-head { display:none; }
          .gh-row { grid-template-columns:1fr auto; gap:8px; padding:14px 16px; }
          .gh-td:nth-child(2),.gh-td:nth-child(3),.gh-td:nth-child(4),.gh-td:nth-child(6) { display:none; }
        }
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
              <Link
                key={item.id}
                href={item.href}
                className={`gh-nav-item ${item.id === "orders" ? "active" : ""}`}
              >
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

          {/* Page header */}
          <div className="gh-page-header">
            <div>
              <h1 className="gh-page-title">Mes commandes</h1>
              <p className="gh-page-sub">Consultez et suivez l'ensemble de vos commandes passées et en cours.</p>
            </div>
          </div>

          {/* Stats */}
          <div className="gh-stats-row">
            <div className="gh-stat-card">
              <div className="gh-stat-icon" style={{ background: "#f0fbf4", color: "#0c5827" }}>
                <FiPackage size={20} />
              </div>
              <div>
                <p className="gh-stat-val">{total}</p>
                <p className="gh-stat-lbl">Total commandes</p>
              </div>
            </div>
            <div className="gh-stat-card">
              <div className="gh-stat-icon" style={{ background: "#dcfce7", color: "#15803d" }}>
                <FiCheckCircle size={20} />
              </div>
              <div>
                <p className="gh-stat-val">{delivered}</p>
                <p className="gh-stat-lbl">Livrées avec succès</p>
              </div>
            </div>
            <div className="gh-stat-card">
              <div className="gh-stat-icon" style={{ background: "#d1fae5", color: "#065f46" }}>
                <FiTruck size={20} />
              </div>
              <div>
                <p className="gh-stat-val">{active}</p>
                <p className="gh-stat-lbl">En cours de livraison</p>
              </div>
            </div>
            <div className="gh-stat-card">
              <div className="gh-stat-icon" style={{ background: "#fefce8", color: "#854d0e" }}>
                <FiCalendar size={20} />
              </div>
              <div>
                <p className="gh-stat-val">{totalSpent.toFixed(0)} <span style={{ fontSize: 12, fontWeight: 600, color: "var(--t3)" }}>MAD</span></p>
                <p className="gh-stat-lbl">Total dépensé</p>
              </div>
            </div>
          </div>

          {/* Toolbar */}
          <div className="gh-toolbar">
            <div className="gh-search-wrap">
              <FiSearch size={15} />
              <input
                type="text"
                placeholder="Rechercher par restaurant ou numéro de commande..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="gh-tabs">
              {FILTERS.map(f => (
                <button
                  key={f.key}
                  className={`gh-tab ${activeTab === f.key ? "active" : ""}`}
                  onClick={() => setActiveTab(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="gh-table-wrap">
            <div className="gh-table-head">
              <div className="gh-th">N° Commande</div>
              <div className="gh-th">Date</div>
              <div className="gh-th">Restaurant</div>
              <div className="gh-th">Adresse de livraison</div>
              <div className="gh-th">Montant</div>
              <div className="gh-th">Statut</div>
              <div className="gh-th">Action</div>
            </div>

            <div className="gh-table-body">
              {filtered.length === 0 ? (
                <div className="gh-empty">
                  <div className="gh-empty-ico"><TbShoppingCartX size={26} /></div>
                  <p className="gh-empty-title">Aucune commande trouvée</p>
                  <p className="gh-empty-sub">Modifiez vos filtres ou effectuez votre première commande.</p>
                </div>
              ) : filtered.map(order => {
                const s = STATUS_CONFIG[order.status];
                return (
                  <div
                    key={order.id}
                    className="gh-row"
                    onClick={() => setSelected(order)}
                    role="button"
                    tabIndex={0}
                  >
                    {/* ID */}
                    <div className="gh-td">
                      <p className="gh-order-id">{order.id}</p>
                    </div>

                    {/* Date */}
                    <div className="gh-td">
                      <p className="gh-order-date-main">{formatDate(order.created_at)}</p>
                      <p className="gh-order-date-sub">{formatTime(order.created_at)}</p>
                    </div>

                    {/* Shop */}
                    <div className="gh-td">
                      <div className="gh-shop-row">
                        <div className="gh-shop-ico"><MdStorefront size={16} /></div>
                        <div>
                          <p className="gh-shop-name">{order.shop_name}</p>
                          <p className="gh-shop-id">{order.shop_id}</p>
                        </div>
                      </div>
                    </div>

                    {/* Address */}
                    <div className="gh-td">
                      <div className="gh-addr">
                        <FiMapPin size={12} style={{ marginTop: 2, flexShrink: 0, color: "var(--t3)" }} />
                        {order.delivery_address}
                      </div>
                    </div>

                    {/* Price */}
                    <div className="gh-td">
                      <span className="gh-price">{formatPrice(order.total_price)}</span>
                    </div>

                    {/* Status */}
                    <div className="gh-td">
                      <span
                        className="gh-status-pill"
                        style={{ background: s.bg, color: s.color }}
                      >
                        <span className="gh-status-dot" style={{ background: s.dot }} />
                        {s.label}
                      </span>
                    </div>

                    {/* Action */}
                    <div className="gh-td">
                      <button
                        className="gh-action-btn"
                        title="Voir le détail"
                        onClick={e => { e.stopPropagation(); setSelected(order); }}
                      >
                        <FiEye size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </main>
      </div>

      {/* ── DETAIL DRAWER ── */}
      {selected && (() => {
        const s = STATUS_CONFIG[selected.status];
        const steps: { label: string; done: boolean; time?: string; icon: React.ReactNode }[] = [
          { label: "Commande confirmée",  done: true,  time: formatTime(selected.created_at), icon: <FiCheckCircle size={13} /> },
          { label: "En cours de préparation", done: selected.status !== "pending", time: selected.status !== "pending" ? formatTime(selected.updated_at) : undefined, icon: <MdRestaurant size={13} /> },
          { label: "Prise en charge par le livreur", done: ["en_route","delivered"].includes(selected.status), icon: <MdDeliveryDining size={13} /> },
          { label: "Commande livrée", done: selected.status === "delivered", time: selected.status === "delivered" ? formatTime(selected.updated_at) : undefined, icon: <FiHome size={13} /> },
        ];
        return (
          <div className="gh-overlay" onClick={() => setSelected(null)}>
            <div className="gh-drawer" onClick={e => e.stopPropagation()}>
              {/* Head */}
              <div className="gh-drawer-head">
                <p className="gh-drawer-title">Détail commande</p>
                <button className="gh-close-btn" onClick={() => setSelected(null)}>
                  <FiX size={15} />
                </button>
              </div>

              {/* Status pill */}
              <span className="gh-status-pill" style={{ background: s.bg, color: s.color, width: "fit-content" }}>
                <span className="gh-status-dot" style={{ background: s.dot }} />
                {s.label}
              </span>

              {/* Info */}
              <div className="gh-drawer-section">
                <p className="gh-drawer-label">Informations générales</p>
                {[
                  { k: "N° de commande",   v: selected.id },
                  { k: "Identifiant client", v: selected.user_id },
                  { k: "Restaurant",        v: selected.shop_name },
                  { k: "ID restaurant",     v: selected.shop_id },
                  { k: "Date de commande",  v: `${formatDate(selected.created_at)} à ${formatTime(selected.created_at)}` },
                  { k: "Dernière mise à jour", v: `${formatDate(selected.updated_at)} à ${formatTime(selected.updated_at)}` },
                ].map(r => (
                  <div key={r.k} className="gh-drawer-row">
                    <span className="gh-drawer-key">{r.k}</span>
                    <span className="gh-drawer-val">{r.v}</span>
                  </div>
                ))}
              </div>

              {/* Address */}
              <div className="gh-drawer-section">
                <p className="gh-drawer-label">Adresse de livraison</p>
                <div style={{ display: "flex", gap: 8, color: "var(--t2)", fontSize: 13 }}>
                  <FiMapPin size={15} style={{ flexShrink: 0, marginTop: 2, color: "var(--g800)" }} />
                  {selected.delivery_address}
                </div>
              </div>

              {/* Timeline */}
              {selected.status !== "cancelled" && (
                <div className="gh-drawer-section">
                  <p className="gh-drawer-label">Suivi de la commande</p>
                  <div className="gh-timeline">
                    {steps.map((step, i) => (
                      <div key={i} className="gh-tl-item">
                        <div className="gh-tl-left">
                          <div className={`gh-tl-dot ${step.done ? "done" : "idle"}`}>{step.icon}</div>
                          {i < steps.length - 1 && <div className={`gh-tl-line ${step.done ? "done" : ""}`} />}
                        </div>
                        <div className="gh-tl-content">
                          <p className="gh-tl-title">{step.label}</p>
                          {step.time && <p className="gh-tl-time">{step.time}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Total */}
              <div className="gh-drawer-total">
                <span className="gh-drawer-total-lbl">Montant total</span>
                <span className="gh-drawer-total-val">{formatPrice(selected.total_price)}</span>
              </div>

              {/* Reorder */}
              {selected.status === "delivered" && (
                <button className="gh-reorder-btn">
                  <FiRotateCw size={15} />
                  Commander à nouveau
                </button>
              )}
            </div>
          </div>
        );
      })()}
    </>
  );
}