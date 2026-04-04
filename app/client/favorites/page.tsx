"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FiHome, FiPackage, FiHeart, FiMapPin, FiGift,
  FiShoppingCart, FiBell, FiLogOut, FiSettings,
  FiSearch, FiTrash2, FiPlus, FiGrid, FiList,
  FiFilter, FiChevronDown,
} from "react-icons/fi";
import { MdStorefront, MdRestaurant } from "react-icons/md";
import { TbHeartOff } from "react-icons/tb";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Favorite {
  id: string;
  user_id: string;
  product_id: string;
  product_name: string;
  product_image: string;
  price: number;
  added_at: string;
  category?: string;
  shop_name?: string;
  available?: boolean;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_FAVORITES: Favorite[] = [
  { id: "FAV-001", user_id: "USR-001", product_id: "PRD-101", product_name: "Plateau Sushi Déluxe",    product_image: "/products/sushi.jpg",   price: 185.00, added_at: "2025-02-18T10:30:00Z", category: "Japonais",   shop_name: "Sushi House",  available: true  },
  { id: "FAV-002", user_id: "USR-001", product_id: "PRD-204", product_name: "Burger Classic Maison",   product_image: "/products/burger.jpg",  price: 65.00,  added_at: "2025-02-15T14:20:00Z", category: "Fast-food",  shop_name: "Burger King", available: true  },
  { id: "FAV-003", user_id: "USR-001", product_id: "PRD-312", product_name: "Pizza Margherita XL",     product_image: "/products/pizza.jpg",   price: 75.00,  added_at: "2025-02-12T19:00:00Z", category: "Italien",    shop_name: "Pizza Hut",   available: true  },
  { id: "FAV-004", user_id: "USR-001", product_id: "PRD-089", product_name: "Tajine d'Agneau",         product_image: "/products/tajine.jpg",  price: 110.00, added_at: "2025-02-10T12:15:00Z", category: "Marocain",   shop_name: "Le Tajine",   available: false },
  { id: "FAV-005", user_id: "USR-001", product_id: "PRD-445", product_name: "Bowl Quinoa Veggie",      product_image: "/products/bowl.jpg",    price: 55.00,  added_at: "2025-02-07T09:00:00Z", category: "Healthy",    shop_name: "Green Bowl",  available: true  },
  { id: "FAV-006", user_id: "USR-001", product_id: "PRD-567", product_name: "Ramen Épicé au Poulet",   product_image: "/products/ramen.jpg",   price: 80.00,  added_at: "2025-02-05T18:45:00Z", category: "Asiatique",  shop_name: "Noodle Bar",  available: true  },
  { id: "FAV-007", user_id: "USR-001", product_id: "PRD-631", product_name: "McMenu Best Of",          product_image: "/products/menu.jpg",    price: 70.00,  added_at: "2025-02-03T13:00:00Z", category: "Fast-food",  shop_name: "McDonald's",  available: true  },
  { id: "FAV-008", user_id: "USR-001", product_id: "PRD-712", product_name: "Cappuccino & Croissant",  product_image: "/products/coffee.jpg",  price: 35.00,  added_at: "2025-01-29T08:30:00Z", category: "Café",       shop_name: "Café Atlas",  available: false },
];

const CATEGORIES = ["Toutes", ...Array.from(new Set(MOCK_FAVORITES.map(f => f.category!)))];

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
function formatPrice(p: number) {
  return p.toFixed(2).replace(".", ",") + " MAD";
}

// ─── Placeholder image component ─────────────────────────────────────────────

function ProductThumb({ name, available }: { name: string; available?: boolean }) {
  return (
    <div style={{
      width: "100%", height: "100%",
      background: "linear-gradient(135deg, #e8f5e9, #d1fae5)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 6,
      opacity: available === false ? 0.5 : 1,
    }}>
      <MdRestaurant size={28} color="#0c5827" />
      <span style={{ fontSize: 9, fontWeight: 600, color: "#0c5827", textAlign: "center", padding: "0 6px", lineHeight: 1.3 }}>
        {name.slice(0, 20)}
      </span>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function FavoritesPage() {
  const router = useRouter();
  const [clientName, setClientName] = useState("Amine");
  const [favorites,  setFavorites]  = useState<Favorite[]>(MOCK_FAVORITES);
  const [search,     setSearch]     = useState("");
  const [category,   setCategory]   = useState("Toutes");
  const [viewMode,   setViewMode]   = useState<"grid" | "list">("grid");
  const [sortBy,     setSortBy]     = useState<"date" | "price_asc" | "price_desc" | "name">("date");
  const [removing,   setRemoving]   = useState<string | null>(null);
  const [showSort,   setShowSort]   = useState(false);

  useEffect(() => {
    const name = localStorage.getItem("clientName") || "Amine";
    setClientName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("clientToken");
    localStorage.removeItem("clientName");
    router.push("/");
  };

  const handleRemove = (id: string) => {
    setRemoving(id);
    setTimeout(() => {
      setFavorites(prev => prev.filter(f => f.id !== id));
      setRemoving(null);
    }, 400);
  };

  const sortLabels: Record<string, string> = {
    date: "Date d'ajout",
    price_asc: "Prix croissant",
    price_desc: "Prix décroissant",
    name: "Nom A → Z",
  };

  const filtered = favorites
    .filter(f => {
      const matchCat    = category === "Toutes" || f.category === category;
      const matchSearch = f.product_name.toLowerCase().includes(search.toLowerCase()) ||
                          f.shop_name?.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "date")       return new Date(b.added_at).getTime() - new Date(a.added_at).getTime();
      if (sortBy === "price_asc")  return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      if (sortBy === "name")       return a.product_name.localeCompare(b.product_name);
      return 0;
    });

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
          --red:#b91c1c; --red-bg:#fee2e2;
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

        /* Content */
        .gh-content { display:flex; flex-direction:column; gap:20px; }

        /* Page header */
        .gh-page-header { display:flex; justify-content:space-between; align-items:flex-start; }
        .gh-page-title { font-size:22px; font-weight:800; color:var(--t1); }
        .gh-page-sub { font-size:13px; color:var(--t3); margin-top:4px; font-family:'Inter'; }
        .gh-count-pill { display:inline-flex; align-items:center; gap:6px; background:var(--g100); color:var(--g800); padding:6px 14px; border-radius:99px; font-size:13px; font-weight:700; font-family:'Plus Jakarta Sans'; }

        /* Toolbar */
        .gh-toolbar { background:var(--white); border-radius:var(--r-md); padding:14px 18px; box-shadow:var(--s1); display:flex; align-items:center; gap:12px; flex-wrap:wrap; }
        .gh-search-wrap { flex:1; min-width:200px; position:relative; display:flex; align-items:center; }
        .gh-search-wrap svg { position:absolute; left:12px; color:var(--t3); pointer-events:none; }
        .gh-search-wrap input { width:100%; padding:9px 12px 9px 38px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--bg); font-size:13.5px; font-family:'Inter'; color:var(--t1); outline:none; transition:border-color .2s,box-shadow .2s; }
        .gh-search-wrap input:focus { border-color:var(--g700); box-shadow:0 0 0 3px rgba(12,88,39,.1); }
        .gh-search-wrap input::placeholder { color:var(--t3); }

        .gh-cats { display:flex; gap:6px; flex-wrap:wrap; }
        .gh-cat-tab { padding:7px 14px; border-radius:99px; font-size:12.5px; font-weight:600; font-family:'Plus Jakarta Sans'; cursor:pointer; border:1.5px solid var(--border); background:var(--bg); color:var(--t2); transition:all .18s; white-space:nowrap; }
        .gh-cat-tab:hover { border-color:var(--g200); color:var(--g800); }
        .gh-cat-tab.active { background:var(--g800); border-color:var(--g800); color:#fff; }

        .gh-toolbar-right { display:flex; align-items:center; gap:8px; margin-left:auto; }
        .gh-view-btn { width:34px; height:34px; border-radius:8px; border:1.5px solid var(--border); background:var(--bg); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--t2); transition:all .18s; }
        .gh-view-btn.active, .gh-view-btn:hover { background:var(--g50); border-color:var(--g200); color:var(--g800); }

        /* Sort dropdown */
        .gh-sort-wrap { position:relative; }
        .gh-sort-btn { display:flex; align-items:center; gap:6px; padding:7px 12px; border-radius:8px; border:1.5px solid var(--border); background:var(--bg); font-size:12.5px; font-weight:600; color:var(--t2); cursor:pointer; transition:all .18s; white-space:nowrap; font-family:'Plus Jakarta Sans'; }
        .gh-sort-btn:hover { background:var(--g50); border-color:var(--g200); color:var(--g800); }
        .gh-sort-menu { position:absolute; top:calc(100% + 6px); right:0; background:var(--white); border:1.5px solid var(--border); border-radius:var(--r-sm); box-shadow:var(--s2); z-index:50; min-width:180px; overflow:hidden; }
        .gh-sort-opt { padding:10px 14px; font-size:13px; color:var(--t2); cursor:pointer; transition:background .15s; font-family:'Inter'; }
        .gh-sort-opt:hover { background:var(--g50); color:var(--g800); }
        .gh-sort-opt.active { background:var(--g100); color:var(--g800); font-weight:600; }

        /* Grid */
        .gh-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:16px; }

        /* Card */
        .gh-card { background:var(--white); border-radius:var(--r-lg); box-shadow:var(--s1); overflow:hidden; border:1.5px solid transparent; transition:all .22s; position:relative; }
        .gh-card:hover { border-color:var(--g200); transform:translateY(-3px); box-shadow:var(--s2); }
        .gh-card.removing { opacity:0; transform:scale(0.95); transition:all .35s ease; }
        .gh-card-img { height:150px; background:var(--bg); position:relative; overflow:hidden; }
        .gh-card-img img { width:100%; height:100%; object-fit:cover; }
        .gh-unavailable-badge { position:absolute; top:10px; left:10px; background:rgba(0,0,0,.6); color:#fff; font-size:10px; font-weight:700; padding:3px 8px; border-radius:6px; font-family:'Plus Jakarta Sans'; }
        .gh-remove-btn { position:absolute; top:10px; right:10px; width:30px; height:30px; border-radius:8px; background:rgba(255,255,255,.92); border:none; display:flex; align-items:center; justify-content:center; cursor:pointer; color:#b91c1c; transition:all .18s; backdrop-filter:blur(4px); }
        .gh-remove-btn:hover { background:#fff; transform:scale(1.08); }
        .gh-card-body { padding:14px 16px 16px; }
        .gh-card-shop { display:flex; align-items:center; gap:5px; font-size:11px; color:var(--t3); margin-bottom:5px; }
        .gh-card-name { font-size:14px; font-weight:700; color:var(--t1); margin-bottom:8px; line-height:1.35; }
        .gh-card-cat { display:inline-block; font-size:10.5px; font-weight:600; color:var(--g800); background:var(--g100); padding:2px 8px; border-radius:6px; margin-bottom:10px; font-family:'Plus Jakarta Sans'; }
        .gh-card-footer { display:flex; justify-content:space-between; align-items:center; }
        .gh-card-price { font-size:16px; font-weight:800; font-family:'Plus Jakarta Sans'; color:var(--t1); }
        .gh-card-date { font-size:11px; color:var(--t3); }
        .gh-add-btn { display:flex; align-items:center; gap:5px; padding:7px 13px; border-radius:8px; background:var(--g800); color:#fff; border:none; font-size:12px; font-weight:700; font-family:'Plus Jakarta Sans'; cursor:pointer; transition:background .18s; }
        .gh-add-btn:hover { background:var(--g700); }
        .gh-add-btn:disabled { background:var(--border); color:var(--t3); cursor:not-allowed; }

        /* List view */
        .gh-list { display:flex; flex-direction:column; gap:0; background:var(--white); border-radius:var(--r-lg); box-shadow:var(--s1); overflow:hidden; }
        .gh-list-head { display:grid; grid-template-columns:2.5fr 1fr 1fr 1fr 1fr auto; gap:0; padding:0 22px; background:var(--bg); border-bottom:1px solid var(--border); }
        .gh-list-th { padding:11px 8px; font-size:11px; font-weight:700; font-family:'Plus Jakarta Sans'; color:var(--t3); text-transform:uppercase; letter-spacing:.5px; }
        .gh-list-row { display:grid; grid-template-columns:2.5fr 1fr 1fr 1fr 1fr auto; gap:0; padding:0 22px; border-bottom:1px solid var(--border); align-items:center; transition:background .15s; }
        .gh-list-row:last-child { border-bottom:none; }
        .gh-list-row:hover { background:var(--g50); }
        .gh-list-row.removing { opacity:0; transition:opacity .35s; }
        .gh-list-td { padding:13px 8px; font-size:13px; color:var(--t1); }
        .gh-prod-cell { display:flex; align-items:center; gap:12px; }
        .gh-prod-thumb { width:44px; height:44px; border-radius:10px; overflow:hidden; background:var(--bg); border:1px solid var(--border); flex-shrink:0; }
        .gh-prod-name { font-size:13.5px; font-weight:600; color:var(--t1); }
        .gh-prod-id   { font-size:11px; color:var(--t3); margin-top:1px; }
        .gh-list-price { font-size:14px; font-weight:700; font-family:'Plus Jakarta Sans'; color:var(--t1); }
        .gh-list-date  { font-size:12px; color:var(--t2); }
        .gh-avail-dot { display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:600; }
        .gh-del-btn { width:30px; height:30px; border-radius:8px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--t3); transition:all .18s; }
        .gh-del-btn:hover { background:var(--red-bg); border-color:#fca5a5; color:var(--red); }

        /* Empty */
        .gh-empty { text-align:center; padding:70px 20px; background:var(--white); border-radius:var(--r-lg); box-shadow:var(--s1); }
        .gh-empty-ico { width:64px; height:64px; border-radius:18px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; margin:0 auto 16px; color:var(--t3); }
        .gh-empty-title { font-size:17px; font-weight:700; color:var(--t1); margin-bottom:6px; }
        .gh-empty-sub { font-size:13px; color:var(--t3); line-height:1.6; }

        /* Animations */
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .gh-content > * { animation:fadeUp .32s ease both; }
        .gh-content > *:nth-child(1) { animation-delay:.04s; }
        .gh-content > *:nth-child(2) { animation-delay:.08s; }
        .gh-content > *:nth-child(3) { animation-delay:.12s; }
        .gh-content > *:nth-child(4) { animation-delay:.16s; }

        @media (max-width:1100px) { .gh-body { grid-template-columns:1fr; } .gh-sidebar { display:none; } }
        @media (max-width:760px) {
          .gh-body { padding:14px 16px; }
          .gh-grid { grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); }
          .gh-list-head,.gh-list-row { grid-template-columns:2fr 1fr auto; }
          .gh-list-th:nth-child(2),.gh-list-td:nth-child(2),
          .gh-list-th:nth-child(4),.gh-list-td:nth-child(4),
          .gh-list-th:nth-child(5),.gh-list-td:nth-child(5) { display:none; }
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
                className={`gh-nav-item ${item.id === "favorites" ? "active" : ""}`}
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
              <h1 className="gh-page-title">Mes favoris</h1>
              <p className="gh-page-sub">Retrouvez rapidement vos plats et produits enregistrés.</p>
            </div>
            <div className="gh-count-pill">
              <FiHeart size={14} />
              {favorites.length} produit{favorites.length > 1 ? "s" : ""} sauvegardé{favorites.length > 1 ? "s" : ""}
            </div>
          </div>

          {/* Toolbar */}
          <div className="gh-toolbar">
            <div className="gh-search-wrap">
              <FiSearch size={15} />
              <input
                type="text"
                placeholder="Rechercher parmi vos favoris..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="gh-cats">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  className={`gh-cat-tab ${category === c ? "active" : ""}`}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="gh-toolbar-right">
              {/* Sort */}
              <div className="gh-sort-wrap">
                <button className="gh-sort-btn" onClick={() => setShowSort(s => !s)}>
                  <FiFilter size={13} />
                  {sortLabels[sortBy]}
                  <FiChevronDown size={12} />
                </button>
                {showSort && (
                  <div className="gh-sort-menu">
                    {Object.entries(sortLabels).map(([key, label]) => (
                      <div
                        key={key}
                        className={`gh-sort-opt ${sortBy === key ? "active" : ""}`}
                        onClick={() => { setSortBy(key as typeof sortBy); setShowSort(false); }}
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {/* View toggle */}
              <button className={`gh-view-btn ${viewMode === "grid" ? "active" : ""}`} onClick={() => setViewMode("grid")} title="Vue grille">
                <FiGrid size={15} />
              </button>
              <button className={`gh-view-btn ${viewMode === "list" ? "active" : ""}`} onClick={() => setViewMode("list")} title="Vue liste">
                <FiList size={15} />
              </button>
            </div>
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="gh-empty">
              <div className="gh-empty-ico"><TbHeartOff size={28} /></div>
              <p className="gh-empty-title">Aucun favori trouvé</p>
              <p className="gh-empty-sub">
                Modifiez vos filtres ou parcourez nos restaurants<br />
                pour ajouter des plats à vos favoris.
              </p>
            </div>
          )}

          {/* ── GRID VIEW ── */}
          {viewMode === "grid" && filtered.length > 0 && (
            <div className="gh-grid">
              {filtered.map(fav => (
                <div key={fav.id} className={`gh-card ${removing === fav.id ? "removing" : ""}`}>
                  <div className="gh-card-img">
                    <ProductThumb name={fav.product_name} available={fav.available} />
                    {!fav.available && <span className="gh-unavailable-badge">Indisponible</span>}
                    <button className="gh-remove-btn" onClick={() => handleRemove(fav.id)} title="Retirer des favoris">
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                  <div className="gh-card-body">
                    <div className="gh-card-shop">
                      <MdStorefront size={12} />
                      {fav.shop_name}
                    </div>
                    <p className="gh-card-name">{fav.product_name}</p>
                    <span className="gh-card-cat">{fav.category}</span>
                    <div className="gh-card-footer">
                      <div>
                        <p className="gh-card-price">{formatPrice(fav.price)}</p>
                        <p className="gh-card-date">Ajouté le {formatDate(fav.added_at)}</p>
                      </div>
                      <button className="gh-add-btn" disabled={!fav.available}>
                        <FiPlus size={13} />
                        Ajouter
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── LIST VIEW ── */}
          {viewMode === "list" && filtered.length > 0 && (
            <div className="gh-list">
              <div className="gh-list-head">
                <div className="gh-list-th">Produit</div>
                <div className="gh-list-th">Catégorie</div>
                <div className="gh-list-th">Restaurant</div>
                <div className="gh-list-th">Prix</div>
                <div className="gh-list-th">Ajouté le</div>
                <div className="gh-list-th">Action</div>
              </div>
              {filtered.map(fav => (
                <div key={fav.id} className={`gh-list-row ${removing === fav.id ? "removing" : ""}`}>
                  {/* Product */}
                  <div className="gh-list-td">
                    <div className="gh-prod-cell">
                      <div className="gh-prod-thumb">
                        <ProductThumb name={fav.product_name} available={fav.available} />
                      </div>
                      <div>
                        <p className="gh-prod-name">{fav.product_name}</p>
                        <p className="gh-prod-id">{fav.product_id}</p>
                      </div>
                    </div>
                  </div>
                  {/* Category */}
                  <div className="gh-list-td">
                    <span className="gh-card-cat">{fav.category}</span>
                  </div>
                  {/* Shop */}
                  <div className="gh-list-td">
                    <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:13, color:"var(--t2)" }}>
                      <MdStorefront size={14} color="var(--t3)" />
                      {fav.shop_name}
                    </div>
                  </div>
                  {/* Price */}
                  <div className="gh-list-td">
                    <span className="gh-list-price">{formatPrice(fav.price)}</span>
                  </div>
                  {/* Date */}
                  <div className="gh-list-td">
                    <span className="gh-list-date">{formatDate(fav.added_at)}</span>
                  </div>
                  {/* Actions */}
                  <div className="gh-list-td" style={{ display:"flex", gap:6 }}>
                    <button
                      className="gh-add-btn"
                      disabled={!fav.available}
                      style={{ padding:"6px 10px", fontSize:11 }}
                      title="Ajouter au panier"
                    >
                      <FiPlus size={12} />
                      Ajouter
                    </button>
                    <button className="gh-del-btn" onClick={() => handleRemove(fav.id)} title="Retirer des favoris">
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>
      </div>
    </>
  );
}