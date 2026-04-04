"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FiHome, FiPackage, FiHeart, FiMapPin, FiGift,
  FiShoppingCart, FiBell, FiLogOut, FiSettings,
  FiPlus, FiTrash2, FiEdit2, FiCheck, FiX,
  FiStar, FiMap,
} from "react-icons/fi";
import { MdHome, MdWork, MdLocationOn, MdMyLocation } from "react-icons/md";
import { TbMapPinOff } from "react-icons/tb";

// ─── Types ────────────────────────────────────────────────────────────────────

type AddressType = "home" | "work" | "other";

interface Address {
  id: string;
  user_id: string;
  label: AddressType;
  full_address: string;
  city: string;
  district: string;
  floor?: string;
  instructions?: string;
  is_default: boolean;
  created_at: string;
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_ADDRESSES: Address[] = [
  {
    id: "ADR-001", user_id: "USR-001", label: "home",
    full_address: "12 Rue Ibn Batouta, Résidence Almaz, Appt 4B",
    city: "Agadir", district: "Hay Mohammadi", floor: "4ème étage",
    instructions: "Sonner deux fois. Code portail : 1234.",
    is_default: true, created_at: "2024-11-10T09:00:00Z",
  },
  {
    id: "ADR-002", user_id: "USR-001", label: "work",
    full_address: "Avenue Hassan II, Immeuble Oufrane, Bureau 302",
    city: "Agadir", district: "Centre-ville", floor: "3ème étage",
    instructions: "Demander Amine à la réception.",
    is_default: false, created_at: "2024-12-05T11:30:00Z",
  },
  {
    id: "ADR-003", user_id: "USR-001", label: "other",
    full_address: "Villa 7, Lotissement Al Massira",
    city: "Agadir", district: "Dakhla", floor: "",
    instructions: "Maison avec portail bleu.",
    is_default: false, created_at: "2025-01-18T14:00:00Z",
  },
];

const TYPE_CONFIG: Record<AddressType, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
  home:  { label: "Domicile",  icon: <MdHome size={18} />,       color: "#0c5827", bg: "#d9f7e8" },
  work:  { label: "Bureau",    icon: <MdWork size={18} />,        color: "#1565c0", bg: "#dbeafe" },
  other: { label: "Autre",     icon: <MdLocationOn size={18} />,  color: "#92400e", bg: "#fef3c7" },
};

const navItems = [
  { id: "dashboard", href: "/client",           icon: <FiHome size={17} />,    label: "Tableau de bord"    },
  { id: "orders",    href: "/client/orders",    icon: <FiPackage size={17} />, label: "Mes commandes"      },
  { id: "favorites", href: "/client/favorites", icon: <FiHeart size={17} />,   label: "Favoris"            },
  { id: "addresses", href: "/client/addresses", icon: <FiMapPin size={17} />,  label: "Mes adresses"       },
  { id: "loyalty",   href: "/client/loyalty",   icon: <FiGift size={17} />,    label: "Programme fidélité" },
];

// ─── Empty form ───────────────────────────────────────────────────────────────

const EMPTY_FORM = {
  label: "home" as AddressType,
  full_address: "",
  city: "Agadir",
  district: "",
  floor: "",
  instructions: "",
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" });
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function AddressesPage() {
  const router = useRouter();
  const [clientName, setClientName] = useState("Amine");
  const [addresses,  setAddresses]  = useState<Address[]>(MOCK_ADDRESSES);
  const [showModal,  setShowModal]  = useState(false);
  const [editTarget, setEditTarget] = useState<Address | null>(null);
  const [form,       setForm]       = useState({ ...EMPTY_FORM });
  const [removing,   setRemoving]   = useState<string | null>(null);
  const [saved,      setSaved]      = useState(false);

  useEffect(() => {
    const name = localStorage.getItem("clientName") || "Amine";
    setClientName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("clientToken");
    localStorage.removeItem("clientName");
    router.push("/");
  };

  const openAdd = () => {
    setEditTarget(null);
    setForm({ ...EMPTY_FORM });
    setShowModal(true);
  };

  const openEdit = (addr: Address) => {
    setEditTarget(addr);
    setForm({
      label: addr.label,
      full_address: addr.full_address,
      city: addr.city,
      district: addr.district,
      floor: addr.floor || "",
      instructions: addr.instructions || "",
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.full_address.trim() || !form.district.trim()) return;
    if (editTarget) {
      setAddresses(prev => prev.map(a => a.id === editTarget.id ? { ...a, ...form } : a));
    } else {
      const newAddr: Address = {
        id: `ADR-${Date.now()}`,
        user_id: "USR-001",
        is_default: addresses.length === 0,
        created_at: new Date().toISOString(),
        ...form,
      };
      setAddresses(prev => [...prev, newAddr]);
    }
    setSaved(true);
    setTimeout(() => { setSaved(false); setShowModal(false); }, 900);
  };

  const handleDelete = (id: string) => {
    setRemoving(id);
    setTimeout(() => {
      setAddresses(prev => {
        const next = prev.filter(a => a.id !== id);
        // re-assign default if deleted was default
        if (prev.find(a => a.id === id)?.is_default && next.length > 0) {
          next[0].is_default = true;
        }
        return next;
      });
      setRemoving(null);
    }, 400);
  };

  const setDefault = (id: string) => {
    setAddresses(prev => prev.map(a => ({ ...a, is_default: a.id === id })));
  };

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
        .gh-content { display:flex; flex-direction:column; gap:20px; }

        /* Page header */
        .gh-page-header { display:flex; justify-content:space-between; align-items:flex-start; }
        .gh-page-title { font-size:22px; font-weight:800; color:var(--t1); }
        .gh-page-sub { font-size:13px; color:var(--t3); margin-top:4px; font-family:'Inter'; }
        .gh-add-btn { display:inline-flex; align-items:center; gap:8px; padding:10px 20px; border-radius:var(--r-sm); background:var(--g800); color:#fff; border:none; font-size:13.5px; font-weight:700; font-family:'Plus Jakarta Sans'; cursor:pointer; transition:background .18s; }
        .gh-add-btn:hover { background:var(--g700); }

        /* Info banner */
        .gh-info-banner { background:var(--g50); border:1.5px solid var(--g200); border-radius:var(--r-md); padding:14px 18px; display:flex; align-items:center; gap:12px; }
        .gh-info-icon { width:36px; height:36px; border-radius:9px; background:var(--g100); display:flex; align-items:center; justify-content:center; color:var(--g800); flex-shrink:0; }
        .gh-info-text { font-size:13px; color:var(--t2); line-height:1.55; }
        .gh-info-text strong { color:var(--g800); font-weight:700; }

        /* Grid */
        .gh-addr-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(300px,1fr)); gap:16px; }

        /* Address card */
        .gh-addr-card { background:var(--white); border-radius:var(--r-lg); box-shadow:var(--s1); border:1.5px solid var(--border); transition:all .22s; overflow:hidden; }
        .gh-addr-card:hover { border-color:var(--g200); box-shadow:var(--s2); }
        .gh-addr-card.default { border-color:var(--g500); }
        .gh-addr-card.removing { opacity:0; transform:scale(.96); transition:all .35s ease; }
        .gh-card-top { display:flex; justify-content:space-between; align-items:flex-start; padding:20px 20px 0; }
        .gh-type-pill { display:inline-flex; align-items:center; gap:7px; padding:6px 12px; border-radius:99px; font-size:12px; font-weight:700; font-family:'Plus Jakarta Sans'; }
        .gh-default-badge { display:inline-flex; align-items:center; gap:4px; padding:4px 10px; border-radius:99px; background:var(--g800); color:#fff; font-size:10.5px; font-weight:700; font-family:'Plus Jakarta Sans'; }
        .gh-card-body { padding:16px 20px 0; }
        .gh-addr-main { font-size:14.5px; font-weight:700; color:var(--t1); line-height:1.4; margin-bottom:6px; }
        .gh-addr-meta { display:flex; align-items:center; gap:6px; font-size:12.5px; color:var(--t3); margin-bottom:4px; }
        .gh-addr-instructions { margin-top:10px; padding:10px 12px; background:var(--bg); border-radius:var(--r-sm); border-left:3px solid var(--g200); }
        .gh-addr-instructions p { font-size:12px; color:var(--t2); line-height:1.55; font-style:italic; }
        .gh-addr-date { font-size:11px; color:var(--t3); margin-top:10px; }
        .gh-card-actions { display:flex; gap:8px; padding:16px 20px 20px; border-top:1px solid var(--border); margin-top:16px; }
        .gh-action-btn { flex:1; display:flex; align-items:center; justify-content:center; gap:6px; padding:8px 12px; border-radius:var(--r-sm); font-size:12.5px; font-weight:600; font-family:'Plus Jakarta Sans'; cursor:pointer; transition:all .18s; border:1.5px solid var(--border); background:var(--bg); color:var(--t2); }
        .gh-action-btn:hover { background:var(--g50); border-color:var(--g200); color:var(--g800); }
        .gh-action-btn.danger:hover { background:var(--red-bg); border-color:#fca5a5; color:var(--red); }
        .gh-action-btn.primary { background:var(--g800); border-color:var(--g800); color:#fff; }
        .gh-action-btn.primary:hover { background:var(--g700); border-color:var(--g700); }
        .gh-action-btn:disabled { opacity:.4; cursor:not-allowed; }

        /* Add card */
        .gh-add-card { border:2px dashed var(--border); border-radius:var(--r-lg); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; padding:40px 20px; cursor:pointer; transition:all .2s; background:transparent; min-height:220px; }
        .gh-add-card:hover { border-color:var(--g500); background:var(--g50); }
        .gh-add-card-ico { width:48px; height:48px; border-radius:14px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--t3); transition:all .2s; }
        .gh-add-card:hover .gh-add-card-ico { background:var(--g100); border-color:var(--g200); color:var(--g800); }
        .gh-add-card-label { font-size:14px; font-weight:700; color:var(--t2); font-family:'Plus Jakarta Sans'; }
        .gh-add-card-sub { font-size:12px; color:var(--t3); }

        /* Empty */
        .gh-empty { text-align:center; padding:70px 20px; background:var(--white); border-radius:var(--r-lg); box-shadow:var(--s1); }
        .gh-empty-ico { width:64px; height:64px; border-radius:18px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; margin:0 auto 16px; color:var(--t3); }
        .gh-empty-title { font-size:17px; font-weight:700; color:var(--t1); margin-bottom:6px; }
        .gh-empty-sub { font-size:13px; color:var(--t3); line-height:1.6; }

        /* Modal */
        .gh-overlay { position:fixed; inset:0; background:rgba(0,0,0,.4); z-index:300; display:flex; align-items:center; justify-content:center; padding:20px; }
        .gh-modal { background:var(--white); border-radius:var(--r-lg); width:100%; max-width:520px; max-height:90vh; overflow-y:auto; box-shadow:var(--s2); animation:popIn .22s ease; }
        @keyframes popIn { from { opacity:0; transform:scale(.96) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }
        .gh-modal-head { display:flex; justify-content:space-between; align-items:center; padding:22px 24px 0; }
        .gh-modal-title { font-size:18px; font-weight:800; color:var(--t1); }
        .gh-close-btn { width:34px; height:34px; border-radius:9px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--t2); transition:all .18s; }
        .gh-close-btn:hover { background:var(--red-bg); border-color:#fca5a5; color:var(--red); }
        .gh-modal-body { padding:20px 24px 24px; display:flex; flex-direction:column; gap:16px; }
        .gh-field { display:flex; flex-direction:column; gap:6px; }
        .gh-field label { font-size:12px; font-weight:700; color:var(--t2); text-transform:uppercase; letter-spacing:.4px; font-family:'Plus Jakarta Sans'; }
        .gh-field input, .gh-field textarea, .gh-field select {
          padding:10px 13px; border-radius:var(--r-sm); border:1.5px solid var(--border);
          background:var(--bg); font-size:13.5px; font-family:'Inter'; color:var(--t1); outline:none;
          transition:border-color .2s, box-shadow .2s; resize:none;
        }
        .gh-field input:focus, .gh-field textarea:focus, .gh-field select:focus {
          border-color:var(--g700); box-shadow:0 0 0 3px rgba(12,88,39,.1);
        }
        .gh-field input::placeholder, .gh-field textarea::placeholder { color:var(--t3); }
        .gh-field-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
        .gh-type-selector { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; }
        .gh-type-opt { padding:10px 8px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--bg); cursor:pointer; text-align:center; transition:all .18s; display:flex; flex-direction:column; align-items:center; gap:5px; }
        .gh-type-opt:hover { border-color:var(--g200); }
        .gh-type-opt.selected { border-color:var(--g800); background:var(--g50); }
        .gh-type-opt-label { font-size:12px; font-weight:600; color:var(--t2); font-family:'Plus Jakarta Sans'; }
        .gh-type-opt.selected .gh-type-opt-label { color:var(--g800); }
        .gh-modal-footer { padding:0 24px 24px; display:flex; gap:10px; }
        .gh-btn-cancel { flex:1; padding:11px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--bg); font-size:13.5px; font-weight:600; color:var(--t2); cursor:pointer; font-family:'Plus Jakarta Sans'; transition:all .18s; }
        .gh-btn-cancel:hover { background:#fef2f2; border-color:#fca5a5; color:var(--red); }
        .gh-btn-save { flex:2; padding:11px; border-radius:var(--r-sm); border:none; background:var(--g800); color:#fff; font-size:13.5px; font-weight:700; cursor:pointer; font-family:'Plus Jakarta Sans'; transition:background .18s; display:flex; align-items:center; justify-content:center; gap:7px; }
        .gh-btn-save:hover { background:var(--g700); }
        .gh-btn-save.success { background:#16a34a; }
        .gh-required { color:#ef4444; margin-left:2px; }

        /* Animations */
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .gh-content > * { animation:fadeUp .32s ease both; }
        .gh-content > *:nth-child(1) { animation-delay:.04s; }
        .gh-content > *:nth-child(2) { animation-delay:.08s; }
        .gh-content > *:nth-child(3) { animation-delay:.12s; }
        .gh-content > *:nth-child(4) { animation-delay:.16s; }

        @media (max-width:1100px) { .gh-body { grid-template-columns:1fr; } .gh-sidebar { display:none; } }
        @media (max-width:640px) { .gh-body { padding:14px 16px; } .gh-addr-grid { grid-template-columns:1fr; } .gh-field-row { grid-template-columns:1fr; } }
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
              <Link key={item.id} href={item.href} className={`gh-nav-item ${item.id === "addresses" ? "active" : ""}`}>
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
              <h1 className="gh-page-title">Mes adresses</h1>
              <p className="gh-page-sub">Gérez vos adresses de livraison enregistrées.</p>
            </div>
            <button className="gh-add-btn" onClick={openAdd}>
              <FiPlus size={15} />
              Ajouter une adresse
            </button>
          </div>

          {/* Info banner */}
          <div className="gh-info-banner">
            <div className="gh-info-icon"><MdMyLocation size={18} /></div>
            <p className="gh-info-text">
              <strong>Adresse par défaut</strong> — Elle sera présélectionnée automatiquement lors de chaque nouvelle commande. Vous pouvez la modifier à tout moment.
            </p>
          </div>

          {/* Address cards */}
          {addresses.length === 0 ? (
            <div className="gh-empty">
              <div className="gh-empty-ico"><TbMapPinOff size={28} /></div>
              <p className="gh-empty-title">Aucune adresse enregistrée</p>
              <p className="gh-empty-sub">
                Ajoutez une adresse de livraison pour<br />passer vos commandes plus rapidement.
              </p>
            </div>
          ) : (
            <div className="gh-addr-grid">
              {addresses.map(addr => {
                const tc = TYPE_CONFIG[addr.label];
                return (
                  <div key={addr.id} className={`gh-addr-card ${addr.is_default ? "default" : ""} ${removing === addr.id ? "removing" : ""}`}>
                    <div className="gh-card-top">
                      <span className="gh-type-pill" style={{ background: tc.bg, color: tc.color }}>
                        {tc.icon} {tc.label}
                      </span>
                      {addr.is_default && (
                        <span className="gh-default-badge">
                          <FiStar size={10} /> Par défaut
                        </span>
                      )}
                    </div>

                    <div className="gh-card-body">
                      <p className="gh-addr-main">{addr.full_address}</p>
                      <div className="gh-addr-meta">
                        <FiMapPin size={12} style={{ flexShrink: 0 }} />
                        {addr.district} — {addr.city}
                      </div>
                      {addr.floor && (
                        <div className="gh-addr-meta">
                          <FiMap size={12} style={{ flexShrink: 0 }} />
                          {addr.floor}
                        </div>
                      )}
                      {addr.instructions && (
                        <div className="gh-addr-instructions">
                          <p>{addr.instructions}</p>
                        </div>
                      )}
                      <p className="gh-addr-date">Ajoutée le {formatDate(addr.created_at)}</p>
                    </div>

                    <div className="gh-card-actions">
                      {!addr.is_default && (
                        <button className="gh-action-btn" onClick={() => setDefault(addr.id)}>
                          <FiStar size={13} /> Définir par défaut
                        </button>
                      )}
                      <button className="gh-action-btn" onClick={() => openEdit(addr)}>
                        <FiEdit2 size={13} /> Modifier
                      </button>
                      <button className="gh-action-btn danger" onClick={() => handleDelete(addr.id)} disabled={addr.is_default && addresses.length === 1}>
                        <FiTrash2 size={13} /> Supprimer
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Add new card */}
              <div className="gh-add-card" onClick={openAdd} role="button" tabIndex={0}>
                <div className="gh-add-card-ico"><FiPlus size={22} /></div>
                <p className="gh-add-card-label">Nouvelle adresse</p>
                <p className="gh-add-card-sub">Cliquez pour ajouter</p>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ── MODAL ── */}
      {showModal && (
        <div className="gh-overlay" onClick={() => setShowModal(false)}>
          <div className="gh-modal" onClick={e => e.stopPropagation()}>
            <div className="gh-modal-head">
              <p className="gh-modal-title">
                {editTarget ? "Modifier l'adresse" : "Nouvelle adresse"}
              </p>
              <button className="gh-close-btn" onClick={() => setShowModal(false)}>
                <FiX size={15} />
              </button>
            </div>

            <div className="gh-modal-body">
              {/* Type selector */}
              <div className="gh-field">
                <label>Type d'adresse <span className="gh-required">*</span></label>
                <div className="gh-type-selector">
                  {(Object.entries(TYPE_CONFIG) as [AddressType, typeof TYPE_CONFIG["home"]][]).map(([key, tc]) => (
                    <div
                      key={key}
                      className={`gh-type-opt ${form.label === key ? "selected" : ""}`}
                      onClick={() => setForm(f => ({ ...f, label: key }))}
                    >
                      <span style={{ color: form.label === key ? tc.color : "var(--t3)" }}>{tc.icon}</span>
                      <span className="gh-type-opt-label">{tc.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full address */}
              <div className="gh-field">
                <label>Adresse complète <span className="gh-required">*</span></label>
                <input
                  type="text"
                  placeholder="Ex : 12 Rue Ibn Batouta, Résidence Almaz, Appt 4B"
                  value={form.full_address}
                  onChange={e => setForm(f => ({ ...f, full_address: e.target.value }))}
                />
              </div>

              {/* City / District */}
              <div className="gh-field-row">
                <div className="gh-field">
                  <label>Ville <span className="gh-required">*</span></label>
                  <input
                    type="text"
                    placeholder="Ex : Agadir"
                    value={form.city}
                    onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  />
                </div>
                <div className="gh-field">
                  <label>Quartier <span className="gh-required">*</span></label>
                  <input
                    type="text"
                    placeholder="Ex : Hay Mohammadi"
                    value={form.district}
                    onChange={e => setForm(f => ({ ...f, district: e.target.value }))}
                  />
                </div>
              </div>

              {/* Floor */}
              <div className="gh-field">
                <label>Étage / Appartement</label>
                <input
                  type="text"
                  placeholder="Ex : 3ème étage, Appt 12"
                  value={form.floor}
                  onChange={e => setForm(f => ({ ...f, floor: e.target.value }))}
                />
              </div>

              {/* Instructions */}
              <div className="gh-field">
                <label>Instructions pour le livreur</label>
                <textarea
                  rows={3}
                  placeholder="Ex : Sonner deux fois. Code portail : 1234."
                  value={form.instructions}
                  onChange={e => setForm(f => ({ ...f, instructions: e.target.value }))}
                />
              </div>
            </div>

            <div className="gh-modal-footer">
              <button className="gh-btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button
                className={`gh-btn-save ${saved ? "success" : ""}`}
                onClick={handleSave}
                disabled={!form.full_address.trim() || !form.district.trim()}
              >
                {saved
                  ? <><FiCheck size={15} /> Enregistrée !</>
                  : <><FiMapPin size={15} /> {editTarget ? "Mettre à jour" : "Enregistrer l'adresse"}</>
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}