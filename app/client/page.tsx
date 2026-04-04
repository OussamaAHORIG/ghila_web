"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FiHome, FiPackage, FiHeart, FiMapPin,
  FiGift, FiSearch, FiShoppingCart, FiCheck,
  FiChevronRight, FiBell, FiClock, FiLogOut, FiSettings,
} from "react-icons/fi";

import {
  MdRestaurant, MdLocalGroceryStore, MdLocalPharmacy, MdDeliveryDining,
} from "react-icons/md";

import { RiDiscountPercentLine } from "react-icons/ri";
import { TbTruckDelivery } from "react-icons/tb";

// ─── Static data ─────────────────────────────────────────────────────────────

const activeOrder = {
  id: "ORD-4923",
  shop: "Sushi House",
  status: "en_route",
  eta: "15 min",
  total: "250,00 MAD",
};

const recentOrders = [
  { id: "#4922", restaurant: "Sushi House", date: "18 fév. 2025", status: "Livré",  amount: "250,00 MAD", emoji: "🍣" },
  { id: "#4910", restaurant: "Burger King", date: "15 fév. 2025", status: "Livré",  amount: "120,00 MAD", emoji: "🍔" },
  { id: "#4850", restaurant: "Pizza Hut",   date: "10 fév. 2025", status: "Annulé", amount: "85,00 MAD",  emoji: "🍕" },
];

const navItems = [
  { id: "dashboard", href: "/client",           icon: <FiHome size={17} />,    label: "Tableau de bord"    },
  { id: "orders",    href: "/client/orders",    icon: <FiPackage size={17} />, label: "Mes commandes"      },
  { id: "favorites", href: "/client/favorites", icon: <FiHeart size={17} />,   label: "Favoris"            },
  { id: "addresses", href: "/client/addresses", icon: <FiMapPin size={17} />,  label: "Mes adresses"       },
  { id: "loyalty",   href: "/client/loyalty",   icon: <FiGift size={17} />,    label: "Programme fidélité" },
];

const categories = [
  { href: "/restaurants", icon: <MdRestaurant size={26} />,       bg: "#e8f5e9", color: "#0c5827", name: "Restaurants", desc: "Livraison depuis vos enseignes préférées" },
  { href: "/grocery",     icon: <MdLocalGroceryStore size={26} />, bg: "#fff3e0", color: "#c45200", name: "Supermarché", desc: "Courses livrées en moins de 30 minutes"    },
  { href: "/pharmacy",    icon: <MdLocalPharmacy size={26} />,     bg: "#e3f2fd", color: "#1565c0", name: "Pharmacie",   desc: "Médicaments & produits de santé à domicile" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ClientDashboard() {
  const router = useRouter();
  const [clientName, setClientName] = useState("Amine");
  const [isLoading,  setIsLoading]  = useState(true);
  const [activeNav,  setActiveNav]  = useState("dashboard");
  const [copied,     setCopied]     = useState(false);

  useEffect(() => {
    const name = localStorage.getItem("clientName") || "Amine";
    setClientName(name);
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("clientToken");
    localStorage.removeItem("clientName");
    router.push("/");
  };

  const copyPromo = () => {
    navigator.clipboard.writeText("GHILA30");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Bonjour";
    if (h < 18) return "Bon après-midi";
    return "Bonsoir";
  };

  if (isLoading) return (
    <div className="gh-loading"><div className="gh-spinner" /></div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

        :root {
          --g900:#021a0b; --g800:#0c5827; --g700:#107832; --g500:#20b574;
          --g200:#9de8bb; --g100:#d9f7e8; --g50:#f0fbf4;
          --orange:#e85d00; --blue:#1354a8;
          --bg:#f5f7f5; --white:#ffffff; --border:#eaeeea;
          --t1:#0d1a0f; --t2:#3d5244; --t3:#8aa090;
          --r-sm:10px; --r-md:16px; --r-lg:22px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 14px rgba(0,0,0,.04);
          --s2:0 4px 24px rgba(12,88,39,.09),0 1px 3px rgba(12,88,39,.04);
        }

        body { font-family:'Inter',sans-serif; background:var(--bg); color:var(--t1); -webkit-font-smoothing:antialiased; }
        h1,h2,h3,h4,h5,h6 { font-family:'Plus Jakarta Sans',sans-serif; }

        .gh-loading { display:flex; align-items:center; justify-content:center; min-height:100vh; background:var(--bg); }
        .gh-spinner { width:34px; height:34px; border:3px solid var(--border); border-top-color:var(--g800); border-radius:50%; animation:spin .75s linear infinite; }
        @keyframes spin { to { transform:rotate(360deg); } }

        /* Header */
        .gh-header { background:var(--white); border-bottom:1px solid var(--border); position:sticky; top:0; z-index:200; }
        .gh-header-inner { max-width:1400px; margin:0 auto; padding:0 32px; height:66px; display:flex; align-items:center; gap:28px; }
        .gh-logo { display:flex; align-items:center; gap:9px; text-decoration:none; flex-shrink:0; }
        .gh-logo img { width:34px; height:34px; object-fit:contain; }
        .gh-logo-text { font-family:'Plus Jakarta Sans',sans-serif; font-size:19px; font-weight:800; color:var(--t1); letter-spacing:-.4px; }
        .gh-logo-text span { color:var(--g700); }

        .gh-search { flex:1; max-width:440px; position:relative; display:flex; align-items:center; }
        .gh-search svg { position:absolute; left:14px; color:var(--t3); pointer-events:none; }
        .gh-search input { width:100%; padding:9px 14px 9px 42px; border-radius:99px; border:1.5px solid var(--border); background:var(--bg); font-size:13.5px; font-family:'Inter'; color:var(--t1); outline:none; transition:border-color .2s,box-shadow .2s; }
        .gh-search input:focus { border-color:var(--g700); box-shadow:0 0 0 3px rgba(12,88,39,.1); }
        .gh-search input::placeholder { color:var(--t3); }

        .gh-header-right { display:flex; align-items:center; gap:6px; margin-left:auto; }
        .gh-icon-btn { width:38px; height:38px; border-radius:10px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--t2); position:relative; transition:all .18s; }
        .gh-icon-btn:hover { background:var(--g50); border-color:var(--g200); color:var(--g800); }
        .gh-badge { position:absolute; top:-4px; right:-4px; min-width:16px; height:16px; padding:0 4px; border-radius:99px; background:var(--g800); color:#fff; font-size:9px; font-weight:700; font-family:'Plus Jakarta Sans'; display:flex; align-items:center; justify-content:center; border:2px solid var(--white); }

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

        /* Welcome */
        .gh-welcome { background:linear-gradient(135deg,#021a0b 0%,#0c5827 55%,#117a38 100%); border-radius:var(--r-lg); padding:30px 34px; display:flex; justify-content:space-between; align-items:center; position:relative; overflow:hidden; }
        .gh-welcome::before { content:''; position:absolute; width:260px; height:260px; border-radius:50%; background:rgba(255,255,255,.035); top:-80px; right:-60px; }
        .gh-welcome::after  { content:''; position:absolute; width:160px; height:160px; border-radius:50%; background:rgba(255,255,255,.025); bottom:-50px; right:160px; }
        .gh-welcome-l { position:relative; z-index:1; }
        .gh-welcome-eyebrow { font-size:12px; font-weight:500; color:rgba(255,255,255,.55); letter-spacing:.5px; text-transform:uppercase; margin-bottom:7px; }
        .gh-welcome-name { font-size:30px; font-weight:800; color:#fff; line-height:1.1; margin-bottom:8px; }
        .gh-welcome-sub { font-size:14px; color:rgba(255,255,255,.6); font-family:'Inter'; line-height:1.55; }
        .gh-welcome-stats { display:flex; gap:12px; position:relative; z-index:1; }
        .gh-stat { background:rgba(255,255,255,.09); border:1px solid rgba(255,255,255,.13); border-radius:14px; padding:14px 20px; text-align:center; min-width:88px; backdrop-filter:blur(6px); }
        .gh-stat-v { font-size:22px; font-weight:800; font-family:'Plus Jakarta Sans'; color:#fff; display:block; }
        .gh-stat-l { font-size:11px; color:rgba(255,255,255,.55); display:block; margin-top:2px; font-family:'Inter'; }

        /* Tracker */
        .gh-tracker { background:var(--white); border-radius:var(--r-lg); padding:24px 28px; box-shadow:var(--s1); }
        .gh-tracker-head { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:26px; }
        .gh-tracker-title { font-size:15px; font-weight:700; color:var(--t1); }
        .gh-tracker-sub { font-size:12px; color:var(--t3); margin-top:3px; }
        .gh-eta { display:inline-flex; align-items:center; gap:5px; background:var(--g100); color:var(--g800); font-size:12px; font-weight:700; font-family:'Plus Jakarta Sans'; padding:5px 12px; border-radius:99px; white-space:nowrap; }
        .gh-steps { display:flex; align-items:center; width:100%; }
        .gh-step { display:flex; flex-direction:column; align-items:center; gap:7px; flex-shrink:0; }
        .gh-step-ico { width:38px; height:38px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:15px; }
        .gh-step-ico.done   { background:var(--g800); color:#fff; }
        .gh-step-ico.active { background:var(--white); border:2.5px solid var(--g800); color:var(--g800); box-shadow:0 0 0 5px var(--g100); }
        .gh-step-ico.idle   { background:var(--bg); border:1.5px solid var(--border); color:var(--t3); }
        .gh-step-lbl { font-size:11px; font-weight:600; color:var(--t3); white-space:nowrap; font-family:'Plus Jakarta Sans'; }
        .gh-step-lbl.active { color:var(--g800); }
        .gh-line { flex:1; height:2.5px; margin:0 6px; margin-bottom:22px; }
        .gh-line.done { background:var(--g800); }
        .gh-line.idle { background:var(--border); }

        /* Categories */
        .gh-cats { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
        .gh-cat { background:var(--white); border-radius:var(--r-md); padding:18px 20px; display:flex; align-items:center; gap:14px; text-decoration:none; border:1.5px solid transparent; box-shadow:var(--s1); transition:all .2s; }
        .gh-cat:hover { border-color:var(--g200); transform:translateY(-2px); box-shadow:var(--s2); }
        .gh-cat-ico { width:46px; height:46px; border-radius:11px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .gh-cat-name { font-size:14px; font-weight:700; color:var(--t1); margin-bottom:2px; }
        .gh-cat-desc { font-size:11.5px; color:var(--t3); font-family:'Inter'; line-height:1.4; }
        .gh-cat-arr { margin-left:auto; color:var(--t3); flex-shrink:0; }

        /* Split */
        .gh-split { display:grid; grid-template-columns:3fr 2fr; gap:20px; }

        /* Orders */
        .gh-orders { background:var(--white); border-radius:var(--r-lg); padding:24px 28px; box-shadow:var(--s1); }
        .gh-panel-hd { display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; }
        .gh-panel-title { font-size:15.5px; font-weight:700; color:var(--t1); }
        .gh-see-all { font-size:12.5px; font-weight:600; color:var(--g800); text-decoration:none; display:flex; align-items:center; gap:2px; }
        .gh-see-all:hover { text-decoration:underline; }
        .gh-orow { display:flex; justify-content:space-between; align-items:center; padding:13px 0; border-bottom:1px solid var(--border); }
        .gh-orow:last-child { border-bottom:none; padding-bottom:0; }
        .gh-orow-l { display:flex; align-items:center; gap:12px; }
        .gh-oemoji { width:40px; height:40px; background:var(--bg); border:1px solid var(--border); border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:19px; flex-shrink:0; }
        .gh-oname { font-size:13.5px; font-weight:600; color:var(--t1); }
        .gh-ometa { font-size:11.5px; color:var(--t3); margin-top:2px; }
        .gh-orow-r { text-align:right; }
        .gh-oamt { font-size:14px; font-weight:700; color:var(--t1); font-family:'Plus Jakarta Sans'; display:block; margin-bottom:4px; }
        .gh-badge-st { display:inline-block; padding:3px 9px; border-radius:6px; font-size:10.5px; font-weight:700; }
        .gh-badge-st.ok { background:var(--g100); color:var(--g800); }
        .gh-badge-st.ko { background:#fef2f2; color:#b91c1c; }

        /* Promos */
        .gh-promos { display:flex; flex-direction:column; gap:14px; }
        .gh-promo { border-radius:var(--r-md); padding:22px; position:relative; overflow:hidden; color:#fff; }
        .gh-promo.green  { background:linear-gradient(135deg,#021a0b 0%,#0c5827 100%); }
        .gh-promo.orange { background:linear-gradient(135deg,#a33e00 0%,#e85d00 100%); }
        .gh-promo::before { content:''; position:absolute; top:-24px; right:-24px; width:110px; height:110px; border-radius:50%; background:rgba(255,255,255,.07); }
        .gh-promo-ico { font-size:26px; margin-bottom:9px; display:block; }
        .gh-promo-title { font-size:16px; font-weight:800; margin-bottom:3px; }
        .gh-promo-desc  { font-size:12px; opacity:.75; margin-bottom:14px; font-family:'Inter'; line-height:1.55; }
        .gh-copy { display:inline-flex; align-items:center; gap:6px; padding:6px 13px; border-radius:8px; background:rgba(255,255,255,.15); border:1px solid rgba(255,255,255,.25); color:#fff; font-size:12.5px; font-weight:700; font-family:'Plus Jakarta Sans'; cursor:pointer; transition:background .2s; }
        .gh-copy:hover { background:rgba(255,255,255,.25); }

        /* Animations */
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .gh-content > * { animation:fadeUp .32s ease both; }
        .gh-content > *:nth-child(1) { animation-delay:.04s; }
        .gh-content > *:nth-child(2) { animation-delay:.09s; }
        .gh-content > *:nth-child(3) { animation-delay:.14s; }
        .gh-content > *:nth-child(4) { animation-delay:.19s; }

        @media (max-width:1100px) { .gh-body { grid-template-columns:1fr; } .gh-sidebar { display:none; } }
        @media (max-width:760px) {
          .gh-header-inner { padding:0 16px; gap:12px; }
          .gh-body { padding:14px 16px; }
          .gh-cats { grid-template-columns:1fr; }
          .gh-split { grid-template-columns:1fr; }
          .gh-welcome-stats { display:none; }
          .gh-welcome { padding:24px; }
        }
      `}</style>

      {/* ── HEADER ── */}
      <header className="gh-header">
        <div className="gh-header-inner">

          <Link href="/client" className="gh-logo">
            <Image src="/image/logo.png" alt="GhilaDelivery" width={34} height={34} />
          </Link>

          <div className="gh-search">
            <FiSearch size={15} />
            <input type="text" placeholder="Rechercher un restaurant ou un plat..." />
          </div>

          <div className="gh-header-right">
            <button className="gh-icon-btn" title="Notifications" aria-label="Notifications">
              <FiBell size={16} />
              <span className="gh-badge">2</span>
            </button>
            <button className="gh-icon-btn" title="Mon panier" aria-label="Mon panier">
              <FiShoppingCart size={16} />
              <span className="gh-badge">3</span>
            </button>
            <div className="gh-avatar-pill" role="button" tabIndex={0} title="Mon compte">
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
                className={`gh-nav-item ${activeNav === item.id ? "active" : ""}`}
                onClick={() => setActiveNav(item.id)}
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

          {/* Welcome */}
          <div className="gh-welcome">
            <div className="gh-welcome-l">
              <p className="gh-welcome-eyebrow">{greeting()}</p>
              <h1 className="gh-welcome-name">{clientName} 👋</h1>
              <p className="gh-welcome-sub">
                Que souhaitez-vous commander aujourd'hui ?<br />
                Vos restaurants préférés vous attendent.
              </p>
            </div>
            <div className="gh-welcome-stats">
              <div className="gh-stat">
                <span className="gh-stat-v">850</span>
                <span className="gh-stat-l">Points</span>
              </div>
              <div className="gh-stat">
                <span className="gh-stat-v">12</span>
                <span className="gh-stat-l">Commandes</span>
              </div>
              <div className="gh-stat">
                <span className="gh-stat-v">🥇</span>
                <span className="gh-stat-l">Niveau Gold</span>
              </div>
            </div>
          </div>

          {/* Tracker */}
          <div className="gh-tracker">
            <div className="gh-tracker-head">
              <div>
                <p className="gh-tracker-title">
                  Commande en cours —{" "}
                  <span style={{ color: "var(--g800)" }}>#{activeOrder.id}</span>
                </p>
                <p className="gh-tracker-sub">
                  {activeOrder.shop} · Total : {activeOrder.total}
                </p>
              </div>
              <div className="gh-eta">
                <FiClock size={12} /> Livraison estimée dans {activeOrder.eta}
              </div>
            </div>
            <div className="gh-steps">
              <div className="gh-step">
                <div className="gh-step-ico done"><FiCheck size={15} /></div>
                <span className="gh-step-lbl">Confirmée</span>
              </div>
              <div className="gh-line done" />
              <div className="gh-step">
                <div className="gh-step-ico done"><MdRestaurant size={17} /></div>
                <span className="gh-step-lbl">En préparation</span>
              </div>
              <div className="gh-line done" />
              <div className="gh-step">
                <div className="gh-step-ico active"><MdDeliveryDining size={19} /></div>
                <span className="gh-step-lbl active">En route</span>
              </div>
              <div className="gh-line idle" />
              <div className="gh-step">
                <div className="gh-step-ico idle"><FiHome size={14} /></div>
                <span className="gh-step-lbl">Livrée</span>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="gh-cats">
            {categories.map(c => (
              <Link key={c.href} href={c.href} className="gh-cat">
                <div className="gh-cat-ico" style={{ background: c.bg, color: c.color }}>
                  {c.icon}
                </div>
                <div>
                  <p className="gh-cat-name">{c.name}</p>
                  <p className="gh-cat-desc">{c.desc}</p>
                </div>
                <FiChevronRight size={15} className="gh-cat-arr" />
              </Link>
            ))}
          </div>

          {/* Split */}
          <div className="gh-split">

            {/* Orders */}
            <div className="gh-orders">
              <div className="gh-panel-hd">
                <p className="gh-panel-title">Historique des commandes</p>
                <Link href="/client/orders" className="gh-see-all">
                  Voir tout <FiChevronRight size={12} />
                </Link>
              </div>
              {recentOrders.map((o, i) => (
                <div key={i} className="gh-orow">
                  <div className="gh-orow-l">
                    <div className="gh-oemoji">{o.emoji}</div>
                    <div>
                      <p className="gh-oname">{o.restaurant}</p>
                      <p className="gh-ometa">{o.date} · {o.id}</p>
                    </div>
                  </div>
                  <div className="gh-orow-r">
                    <span className="gh-oamt">{o.amount}</span>
                    <span className={`gh-badge-st ${o.status === "Livré" ? "ok" : "ko"}`}>
                      {o.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Promos */}
            <div className="gh-promos">
              <p className="gh-panel-title">Offres &amp; promotions</p>
              <div className="gh-promo green">
                <span className="gh-promo-ico"><RiDiscountPercentLine /></span>
                <p className="gh-promo-title">–30 % chez McDonald's</p>
                <p className="gh-promo-desc">
                  Profitez de 30 % de réduction sur toute la carte.<br />
                  Offre valable jusqu'au 28 février 2025.
                </p>
                <button className="gh-copy" onClick={copyPromo}>
                  {copied ? "✓ Code copié !" : "Copier le code : GHILA30"}
                </button>
              </div>
              <div className="gh-promo orange">
                <span className="gh-promo-ico"><TbTruckDelivery /></span>
                <p className="gh-promo-title">Livraison offerte</p>
                <p className="gh-promo-desc">
                  Frais de livraison offerts sur toute commande<br />
                  d'un montant minimum de 150 MAD.
                </p>
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  );
}