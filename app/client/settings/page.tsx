"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FiHome, FiPackage, FiHeart, FiMapPin, FiGift,
  FiShoppingCart, FiBell, FiLogOut, FiSettings,
  FiUser, FiLock, FiSmartphone, FiGlobe, FiShield,
  FiTrash2, FiCheck, FiEye, FiEyeOff, FiAlertTriangle,
  FiCamera, FiMail, FiPhone,
} from "react-icons/fi";
import {
  MdNotifications, MdLanguage, MdDeleteForever,
} from "react-icons/md";

// ─── Types ────────────────────────────────────────────────────────────────────

interface UserProfile {
  first_name: string;
  last_name:  string;
  email:      string;
  phone:      string;
}

interface NotifPrefs {
  order_updates:  boolean;
  promotions:     boolean;
  loyalty_points: boolean;
  sms:            boolean;
  email_notifs:   boolean;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

const navItems = [
  { id: "dashboard", href: "/client",           icon: <FiHome size={17} />,    label: "Tableau de bord"    },
  { id: "orders",    href: "/client/orders",    icon: <FiPackage size={17} />, label: "Mes commandes"      },
  { id: "favorites", href: "/client/favorites", icon: <FiHeart size={17} />,   label: "Favoris"            },
  { id: "addresses", href: "/client/addresses", icon: <FiMapPin size={17} />,  label: "Mes adresses"       },
  { id: "loyalty",   href: "/client/loyalty",   icon: <FiGift size={17} />,    label: "Programme fidélité" },
];

const SETTINGS_SECTIONS = [
  { id: "profile",       icon: <FiUser size={16} />,          label: "Profil"           },
  { id: "security",      icon: <FiLock size={16} />,          label: "Sécurité"         },
  { id: "notifications", icon: <MdNotifications size={16} />, label: "Notifications"    },
  { id: "language",      icon: <MdLanguage size={16} />,      label: "Langue"           },
  { id: "danger",        icon: <FiTrash2 size={16} />,        label: "Zone de danger"   },
];

const MOROCCAN_CITIES = [
  "Agadir", "Casablanca", "Rabat", "Marrakech",
  "Fès", "Tanger", "Meknès", "Oujda", "Kénitra",
  "Tétouan", "Safi", "El Jadida", "Laâyoune",
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const router = useRouter();
  const [clientName,    setClientName]    = useState("Amine");
  const [activeSection, setActiveSection] = useState("profile");

  // Profile
  const [profile, setProfile] = useState<UserProfile>({
    first_name: "Amine",
    last_name:  "Benali",
    email:      "amine.benali@email.com",
    phone:      "+212 6 61 23 45 67",
  });
  const [profileSaved, setProfileSaved] = useState(false);

  // Security
  const [currentPwd,  setCurrentPwd]  = useState("");
  const [newPwd,      setNewPwd]      = useState("");
  const [confirmPwd,  setConfirmPwd]  = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew,     setShowNew]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pwdSaved,    setPwdSaved]    = useState(false);
  const [pwdError,    setPwdError]    = useState("");

  // Notifications
  const [notifs, setNotifs] = useState<NotifPrefs>({
    order_updates:  true,
    promotions:     true,
    loyalty_points: false,
    sms:            false,
    email_notifs:   true,
  });
  const [notifSaved, setNotifSaved] = useState(false);

  // Language
  const [lang,     setLang]     = useState("fr");
  const [langSaved, setLangSaved] = useState(false);

  // Danger
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm,   setDeleteConfirm]   = useState("");

  useEffect(() => {
    const name = localStorage.getItem("clientName") || "Amine";
    setClientName(name);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("clientToken");
    localStorage.removeItem("clientName");
    router.push("/");
  };

  const saveProfile = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2200);
  };

  const savePassword = () => {
    if (!currentPwd) { setPwdError("Veuillez saisir votre mot de passe actuel."); return; }
    if (newPwd.length < 8) { setPwdError("Le mot de passe doit contenir au moins 8 caractères."); return; }
    if (newPwd !== confirmPwd) { setPwdError("Les mots de passe ne correspondent pas."); return; }
    setPwdError("");
    setPwdSaved(true);
    setCurrentPwd(""); setNewPwd(""); setConfirmPwd("");
    setTimeout(() => setPwdSaved(false), 2200);
  };

  const saveNotifs = () => {
    setNotifSaved(true);
    setTimeout(() => setNotifSaved(false), 2200);
  };

  const saveLang = () => {
    setLangSaved(true);
    setTimeout(() => setLangSaved(false), 2200);
  };

  const pwdStrength = (p: string) => {
    if (!p) return null;
    if (p.length < 6)  return { label: "Faible", color: "#ef4444", pct: 25 };
    if (p.length < 10) return { label: "Moyen",  color: "#f59e0b", pct: 60 };
    return               { label: "Fort",  color: "#22c55e", pct: 100 };
  };
  const strength = pwdStrength(newPwd);

  const languages = [
    { code: "fr", name: "Français",        sub: "Langue principale" },
    { code: "ar", name: "العربية",          sub: "اللغة العربية"    },
  ];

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
          --red:#b91c1c; --red-bg:#fee2e2; --red-border:#fca5a5;
          --r-sm:10px; --r-md:16px; --r-lg:22px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 14px rgba(0,0,0,.04);
          --s2:0 8px 32px rgba(0,0,0,.13),0 2px 8px rgba(0,0,0,.06);
        }
        body { font-family:'Inter',sans-serif; background:var(--bg); color:var(--t1); -webkit-font-smoothing:antialiased; }
        h1,h2,h3,h4,h5,h6 { font-family:'Plus Jakarta Sans',sans-serif; }

        /* ── HEADER ── */
        .gh-header { background:var(--white); border-bottom:1px solid var(--border); position:sticky; top:0; z-index:200; }
        .gh-header-inner { max-width:1400px; margin:0 auto; padding:0 32px; height:66px; display:flex; align-items:center; gap:28px; }
        .gh-logo { display:flex; align-items:center; gap:9px; text-decoration:none; flex-shrink:0; }
        .gh-logo img { width:34px; height:34px; object-fit:contain; }
        .gh-logo-text { font-family:'Plus Jakarta Sans'; font-size:19px; font-weight:800; color:var(--t1); letter-spacing:-.4px; }
        .gh-logo-text span { color:var(--g700); }
        .gh-header-right { display:flex; align-items:center; gap:6px; margin-left:auto; }
        .gh-icon-btn { width:38px; height:38px; border-radius:10px; background:var(--bg); border:1.5px solid var(--border); display:flex; align-items:center; justify-content:center; cursor:pointer; color:var(--t2); position:relative; transition:all .18s; }
        .gh-icon-btn:hover { background:var(--g50); border-color:var(--g200); color:var(--g800); }
        .gh-notif-badge { position:absolute; top:-4px; right:-4px; min-width:16px; height:16px; padding:0 4px; border-radius:99px; background:var(--g800); color:#fff; font-size:9px; font-weight:700; display:flex; align-items:center; justify-content:center; border:2px solid var(--white); }
        .gh-avatar-pill { display:flex; align-items:center; gap:9px; padding:5px 12px 5px 5px; border-radius:99px; background:var(--bg); border:1.5px solid var(--border); cursor:pointer; margin-left:6px; transition:all .18s; }
        .gh-avatar-pill:hover { background:var(--g50); border-color:var(--g200); }
        .gh-av { width:30px; height:30px; border-radius:50%; background:linear-gradient(135deg,var(--g800),var(--g500)); color:#fff; font-size:13px; font-weight:700; font-family:'Plus Jakarta Sans'; display:flex; align-items:center; justify-content:center; }
        .gh-av-name { font-size:13px; font-weight:600; color:var(--t1); }

        /* ── BODY ── */
        .gh-body { max-width:1400px; margin:0 auto; padding:26px 32px; display:grid; grid-template-columns:216px 1fr; gap:24px; }

        /* ── MAIN SIDEBAR ── */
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
        .gh-nav-logout:hover { background:#fef2f2; color:var(--red); }
        .gh-sidebar-foot { padding:0 4px; }
        .gh-sidebar-foot p { font-size:11px; color:var(--t3); }

        /* ── SETTINGS LAYOUT ── */
        .gh-settings-layout { display:grid; grid-template-columns:210px 1fr; gap:20px; }

        /* ── SETTINGS NAV ── */
        .gh-snav { background:var(--white); border-radius:var(--r-lg); padding:10px; box-shadow:var(--s1); height:fit-content; position:sticky; top:90px; }
        .gh-snav-label { font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.6px; color:var(--t3); padding:8px 12px 6px; font-family:'Plus Jakarta Sans'; }
        .gh-snav-item { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:var(--r-sm); font-size:13px; font-weight:500; color:var(--t2); cursor:pointer; transition:all .17s; border:none; background:none; width:100%; text-align:left; font-family:'Inter'; }
        .gh-snav-item svg { opacity:.6; flex-shrink:0; }
        .gh-snav-item:hover { background:var(--g50); color:var(--g800); }
        .gh-snav-item:hover svg { opacity:1; }
        .gh-snav-item.active { background:var(--g100); color:var(--g800); font-weight:600; }
        .gh-snav-item.active svg { opacity:1; }
        .gh-snav-item.danger { color:var(--red); }
        .gh-snav-item.danger svg { opacity:.8; }
        .gh-snav-item.danger:hover { background:var(--red-bg); }
        .gh-snav-item.danger.active { background:var(--red-bg); color:var(--red); }
        .gh-snav-divider { height:1px; background:var(--border); margin:8px 0; }

        /* ── PANEL ── */
        .gh-panel { background:var(--white); border-radius:var(--r-lg); box-shadow:var(--s1); overflow:hidden; animation:fadeUp .28s ease both; }
        .gh-panel-hd { padding:22px 26px; border-bottom:1px solid var(--border); display:flex; align-items:center; gap:14px; }
        .gh-panel-hd-icon { width:40px; height:40px; border-radius:11px; display:flex; align-items:center; justify-content:center; background:var(--g50); color:var(--g800); flex-shrink:0; }
        .gh-panel-hd-icon.red { background:var(--red-bg); color:var(--red); }
        .gh-panel-title { font-size:16px; font-weight:800; color:var(--t1); }
        .gh-panel-sub   { font-size:12px; color:var(--t3); margin-top:2px; }
        .gh-panel-body  { padding:26px; display:flex; flex-direction:column; gap:22px; }
        .gh-panel-foot  { padding:14px 26px; border-top:1px solid var(--border); display:flex; justify-content:flex-end; gap:10px; background:var(--bg); }

        /* ── AVATAR CARD ── */
        .gh-avatar-card { display:flex; align-items:center; gap:18px; padding:18px 20px; background:var(--g50); border-radius:var(--r-md); border:1.5px solid var(--g200); }
        .gh-avatar-lg { width:66px; height:66px; border-radius:50%; background:linear-gradient(135deg,var(--g800),var(--g500)); color:#fff; font-size:26px; font-weight:800; font-family:'Plus Jakarta Sans'; display:flex; align-items:center; justify-content:center; flex-shrink:0; position:relative; }
        .gh-avatar-edit-btn { position:absolute; bottom:0; right:0; width:22px; height:22px; border-radius:50%; background:var(--g800); color:#fff; display:flex; align-items:center; justify-content:center; border:2px solid var(--white); cursor:pointer; }
        .gh-avatar-card-info p { font-size:15px; font-weight:700; color:var(--t1); }
        .gh-avatar-card-info span { font-size:12px; color:var(--t3); }
        .gh-tier-tag { display:inline-flex; align-items:center; gap:5px; margin-top:6px; background:var(--g100); color:var(--g800); padding:3px 10px; border-radius:99px; font-size:11px; font-weight:700; font-family:'Plus Jakarta Sans'; }

        /* ── SECTION LABEL ── */
        .gh-slabel { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px; color:var(--t3); font-family:'Plus Jakarta Sans'; padding-bottom:10px; border-bottom:1px solid var(--border); }

        /* ── FORM ── */
        .gh-form-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        .gh-field { display:flex; flex-direction:column; gap:6px; }
        .gh-field label { font-size:11.5px; font-weight:700; color:var(--t2); text-transform:uppercase; letter-spacing:.4px; font-family:'Plus Jakarta Sans'; }
        .gh-input-wrap { position:relative; display:flex; align-items:center; }
        .gh-input-ico { position:absolute; left:13px; color:var(--t3); pointer-events:none; }
        .gh-input-ico-right { position:absolute; right:12px; color:var(--t3); cursor:pointer; transition:color .15s; }
        .gh-input-ico-right:hover { color:var(--t1); }
        .gh-field input, .gh-field select {
          width:100%; padding:10px 13px; border-radius:var(--r-sm);
          border:1.5px solid var(--border); background:var(--bg);
          font-size:13.5px; font-family:'Inter'; color:var(--t1); outline:none;
          transition:border-color .2s, box-shadow .2s;
        }
        .gh-field input.ico { padding-left:38px; }
        .gh-field input.ico-r { padding-right:38px; }
        .gh-field input:focus, .gh-field select:focus {
          border-color:var(--g700); box-shadow:0 0 0 3px rgba(12,88,39,.1);
        }
        .gh-field input::placeholder { color:var(--t3); }
        .gh-field-hint { font-size:11px; color:var(--t3); margin-top:3px; }

        /* ── PASSWORD STRENGTH ── */
        .gh-strength-bar { height:4px; background:var(--border); border-radius:99px; overflow:hidden; margin-top:7px; }
        .gh-strength-fill { height:100%; border-radius:99px; transition:width .3s, background .3s; }
        .gh-strength-label { font-size:11px; font-weight:600; margin-top:4px; }

        /* ── TOGGLE ── */
        .gh-toggle-row { display:flex; justify-content:space-between; align-items:center; padding:13px 0; border-bottom:1px solid var(--border); gap:16px; }
        .gh-toggle-row:last-child { border-bottom:none; padding-bottom:0; }
        .gh-toggle-info { flex:1; }
        .gh-toggle-info p    { font-size:13.5px; font-weight:600; color:var(--t1); }
        .gh-toggle-info span { font-size:12px; color:var(--t3); margin-top:2px; display:block; line-height:1.4; }
        .gh-toggle { width:44px; height:24px; border-radius:99px; position:relative; cursor:pointer; border:none; transition:background .22s; flex-shrink:0; }
        .gh-toggle.on  { background:var(--g800); }
        .gh-toggle.off { background:var(--border); }
        .gh-toggle-knob { position:absolute; top:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition:transform .22s; box-shadow:0 1px 4px rgba(0,0,0,.2); }
        .gh-toggle.on  .gh-toggle-knob { transform:translateX(23px); }
        .gh-toggle.off .gh-toggle-knob { transform:translateX(3px); }

        /* ── LANGUAGE CARDS ── */
        .gh-lang-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
        .gh-lang-card { padding:16px; border-radius:var(--r-md); border:1.5px solid var(--border); background:var(--bg); cursor:pointer; transition:all .18s; display:flex; align-items:center; gap:12px; }
        .gh-lang-card:hover { border-color:var(--g200); background:var(--g50); }
        .gh-lang-card.active { border-color:var(--g800); background:var(--g50); }
        .gh-lang-flag { width:38px; height:38px; border-radius:10px; background:var(--white); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:20px; flex-shrink:0; }
        .gh-lang-name { font-size:14px; font-weight:700; color:var(--t1); font-family:'Plus Jakarta Sans'; }
        .gh-lang-sub  { font-size:11.5px; color:var(--t3); margin-top:1px; }
        .gh-lang-card.active .gh-lang-name { color:var(--g800); }

        /* ── SESSIONS ── */
        .gh-session { display:flex; justify-content:space-between; align-items:center; padding:12px 14px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--bg); }
        .gh-session-left { display:flex; gap:11px; align-items:center; }
        .gh-session-ico { width:36px; height:36px; border-radius:9px; background:var(--white); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--t2); flex-shrink:0; }
        .gh-session-name { font-size:13px; font-weight:600; color:var(--t1); }
        .gh-session-meta { font-size:11.5px; color:var(--t3); margin-top:1px; }
        .gh-current-tag { font-size:10.5px; font-weight:700; background:var(--g100); color:var(--g800); padding:3px 10px; border-radius:99px; font-family:'Plus Jakarta Sans'; }
        .gh-revoke-btn { font-size:12px; font-weight:600; color:var(--red); background:none; border:none; cursor:pointer; font-family:'Plus Jakarta Sans'; padding:4px 8px; border-radius:6px; transition:background .15s; }
        .gh-revoke-btn:hover { background:var(--red-bg); }

        /* ── DANGER ZONE ── */
        .gh-danger-block { border:1.5px solid var(--red-border); border-radius:var(--r-md); padding:20px; display:flex; justify-content:space-between; align-items:flex-start; gap:20px; }
        .gh-danger-block + .gh-danger-block { margin-top:14px; }
        .gh-danger-icon { width:38px; height:38px; border-radius:10px; background:var(--red-bg); display:flex; align-items:center; justify-content:center; color:var(--red); flex-shrink:0; }
        .gh-danger-title { font-size:13.5px; font-weight:700; color:var(--red); margin-bottom:4px; }
        .gh-danger-desc  { font-size:12.5px; color:var(--t2); line-height:1.55; }
        .gh-danger-btn { padding:9px 16px; border-radius:var(--r-sm); background:var(--red-bg); color:var(--red); border:1.5px solid var(--red-border); font-size:12.5px; font-weight:700; font-family:'Plus Jakarta Sans'; cursor:pointer; white-space:nowrap; flex-shrink:0; display:inline-flex; align-items:center; gap:6px; transition:all .18s; }
        .gh-danger-btn:hover { background:var(--red); color:#fff; border-color:var(--red); }

        /* ── BUTTONS ── */
        .gh-btn-cancel { padding:10px 20px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--white); font-size:13px; font-weight:600; color:var(--t2); cursor:pointer; font-family:'Plus Jakarta Sans'; transition:all .18s; }
        .gh-btn-cancel:hover { background:var(--bg); }
        .gh-btn-primary { padding:10px 22px; border-radius:var(--r-sm); border:none; background:var(--g800); color:#fff; font-size:13px; font-weight:700; font-family:'Plus Jakarta Sans'; cursor:pointer; display:inline-flex; align-items:center; gap:7px; transition:background .18s; }
        .gh-btn-primary:hover { background:var(--g700); }
        .gh-btn-primary.saved { background:#16a34a; pointer-events:none; }
        .gh-btn-primary:disabled { background:var(--border); color:var(--t3); cursor:not-allowed; }
        .gh-error-msg { font-size:12px; color:var(--red); display:flex; align-items:center; gap:5px; margin-top:2px; }

        /* ── MODAL ── */
        .gh-overlay { position:fixed; inset:0; background:rgba(0,0,0,.45); z-index:300; display:flex; align-items:center; justify-content:center; padding:20px; }
        .gh-modal { background:var(--white); border-radius:var(--r-lg); width:100%; max-width:430px; box-shadow:var(--s2); animation:popIn .22s ease; overflow:hidden; }
        @keyframes popIn { from { opacity:0; transform:scale(.96) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }
        .gh-modal-top { padding:28px 24px 20px; text-align:center; }
        .gh-modal-danger-ico { width:56px; height:56px; border-radius:16px; background:var(--red-bg); display:flex; align-items:center; justify-content:center; margin:0 auto 14px; color:var(--red); }
        .gh-modal-title { font-size:18px; font-weight:800; color:var(--t1); margin-bottom:6px; }
        .gh-modal-sub   { font-size:13px; color:var(--t3); line-height:1.6; }
        .gh-modal-body  { padding:0 24px 20px; display:flex; flex-direction:column; gap:12px; }
        .gh-modal-warn  { background:var(--red-bg); border:1px solid var(--red-border); border-radius:var(--r-sm); padding:12px 14px; font-size:12.5px; color:var(--red); line-height:1.55; }
        .gh-modal-foot  { padding:0 24px 24px; display:flex; gap:10px; }
        .gh-btn-modal-cancel { flex:1; padding:11px; border-radius:var(--r-sm); border:1.5px solid var(--border); background:var(--bg); font-size:13px; font-weight:600; color:var(--t2); cursor:pointer; font-family:'Plus Jakarta Sans'; }
        .gh-btn-delete { flex:2; padding:11px; border-radius:var(--r-sm); border:none; background:var(--red); color:#fff; font-size:13px; font-weight:700; cursor:pointer; font-family:'Plus Jakarta Sans'; display:flex; align-items:center; justify-content:center; gap:7px; transition:background .18s; }
        .gh-btn-delete:hover { background:#991b1b; }
        .gh-btn-delete:disabled { background:var(--border); color:var(--t3); cursor:not-allowed; }

        /* Animations */
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }

        @media (max-width:1100px) { .gh-body { grid-template-columns:1fr; } .gh-sidebar { display:none; } }
        @media (max-width:860px)  { .gh-settings-layout { grid-template-columns:1fr; } .gh-snav { position:static; display:flex; flex-wrap:wrap; gap:4px; padding:10px; } .gh-snav-label,.gh-snav-divider { display:none; } }
        @media (max-width:640px)  { .gh-body { padding:14px 16px; } .gh-form-row { grid-template-columns:1fr; } .gh-lang-grid { grid-template-columns:1fr 1fr; } }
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
              <span className="gh-notif-badge">2</span>
            </button>
            <button className="gh-icon-btn" aria-label="Mon panier">
              <FiShoppingCart size={16} />
              <span className="gh-notif-badge">3</span>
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

        {/* Main nav */}
        <aside className="gh-sidebar">
          <nav className="gh-nav">
            {navItems.map(item => (
              <Link key={item.id} href={item.href} className="gh-nav-item">
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="gh-nav-divider" />
            <Link href="/client/settings" className="gh-nav-item active">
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

        {/* Settings layout */}
        <div className="gh-settings-layout">

          {/* Settings nav */}
          <nav className="gh-snav">
            <p className="gh-snav-label">Paramètres</p>
            {SETTINGS_SECTIONS.map((s, i) => (
              <div key={s.id}>
                {i === SETTINGS_SECTIONS.length - 1 && <div className="gh-snav-divider" />}
                <button
                  className={`gh-snav-item ${activeSection === s.id ? "active" : ""} ${s.id === "danger" ? "danger" : ""}`}
                  onClick={() => setActiveSection(s.id)}
                >
                  {s.icon} <span>{s.label}</span>
                </button>
              </div>
            ))}
          </nav>

          {/* ══ PROFILE ══ */}
          {activeSection === "profile" && (
            <div className="gh-panel">
              <div className="gh-panel-hd">
                <div className="gh-panel-hd-icon"><FiUser size={18} /></div>
                <div>
                  <p className="gh-panel-title">Informations personnelles</p>
                  <p className="gh-panel-sub">Gérez votre profil et vos coordonnées.</p>
                </div>
              </div>
              <div className="gh-panel-body">

                {/* Avatar */}
                <div className="gh-avatar-card">
                  <div className="gh-avatar-lg">
                    {profile.first_name.charAt(0).toUpperCase()}
                    <div className="gh-avatar-edit-btn"><FiCamera size={11} /></div>
                  </div>
                  <div className="gh-avatar-card-info">
                    <p>{profile.first_name} {profile.last_name}</p>
                    <span>{profile.email}</span>
                    <div className="gh-tier-tag">Niveau Or · 850 pts</div>
                  </div>
                </div>

                {/* Identité */}
                <div>
                  <p className="gh-slabel">Identité</p>
                  <div className="gh-form-row" style={{ marginTop: 14 }}>
                    <div className="gh-field">
                      <label>Prénom</label>
                      <input
                        type="text"
                        value={profile.first_name}
                        onChange={e => setProfile(p => ({ ...p, first_name: e.target.value }))}
                        placeholder="Votre prénom"
                      />
                    </div>
                    <div className="gh-field">
                      <label>Nom de famille</label>
                      <input
                        type="text"
                        value={profile.last_name}
                        onChange={e => setProfile(p => ({ ...p, last_name: e.target.value }))}
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>
                </div>

                {/* Coordonnées */}
                <div>
                  <p className="gh-slabel">Coordonnées</p>
                  <div className="gh-form-row" style={{ marginTop: 14 }}>
                    <div className="gh-field">
                      <label>Adresse e-mail</label>
                      <div className="gh-input-wrap">
                        <FiMail size={14} className="gh-input-ico" />
                        <input
                          type="email"
                          className="ico"
                          value={profile.email}
                          onChange={e => setProfile(p => ({ ...p, email: e.target.value }))}
                          placeholder="exemple@email.com"
                        />
                      </div>
                    </div>
                    <div className="gh-field">
                      <label>Numéro de téléphone</label>
                      <div className="gh-input-wrap">
                        <FiPhone size={14} className="gh-input-ico" />
                        <input
                          type="tel"
                          className="ico"
                          value={profile.phone}
                          onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
                          placeholder="+212 6XX XX XX XX"
                        />
                      </div>
                      <p className="gh-field-hint">Format marocain : +212 6XX XX XX XX</p>
                    </div>
                  </div>
                </div>

                {/* Ville */}
                <div>
                  <p className="gh-slabel">Localisation</p>
                  <div className="gh-field" style={{ marginTop: 14, maxWidth: 280 }}>
                    <label>Ville de résidence</label>
                    <select defaultValue="Agadir">
                      {MOROCCAN_CITIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>
              <div className="gh-panel-foot">
                <button className="gh-btn-cancel">Annuler</button>
                <button
                  className={`gh-btn-primary ${profileSaved ? "saved" : ""}`}
                  onClick={saveProfile}
                >
                  {profileSaved
                    ? <><FiCheck size={14} /> Modifications enregistrées</>
                    : "Enregistrer les modifications"
                  }
                </button>
              </div>
            </div>
          )}

          {/* ══ SECURITY ══ */}
          {activeSection === "security" && (
            <div className="gh-panel">
              <div className="gh-panel-hd">
                <div className="gh-panel-hd-icon"><FiLock size={18} /></div>
                <div>
                  <p className="gh-panel-title">Sécurité du compte</p>
                  <p className="gh-panel-sub">Mettez à jour votre mot de passe et gérez vos sessions.</p>
                </div>
              </div>
              <div className="gh-panel-body">

                {/* Password */}
                <div>
                  <p className="gh-slabel">Changer le mot de passe</p>
                  <div style={{ display:"flex", flexDirection:"column", gap:14, marginTop:14 }}>
                    <div className="gh-field">
                      <label>Mot de passe actuel</label>
                      <div className="gh-input-wrap">
                        <input
                          type={showCurrent ? "text" : "password"}
                          className="ico-r"
                          placeholder="Votre mot de passe actuel"
                          value={currentPwd}
                          onChange={e => setCurrentPwd(e.target.value)}
                        />
                        <span className="gh-input-ico-right" onClick={() => setShowCurrent(s => !s)}>
                          {showCurrent ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                        </span>
                      </div>
                    </div>
                    <div className="gh-field">
                      <label>Nouveau mot de passe</label>
                      <div className="gh-input-wrap">
                        <input
                          type={showNew ? "text" : "password"}
                          className="ico-r"
                          placeholder="Minimum 8 caractères"
                          value={newPwd}
                          onChange={e => setNewPwd(e.target.value)}
                        />
                        <span className="gh-input-ico-right" onClick={() => setShowNew(s => !s)}>
                          {showNew ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                        </span>
                      </div>
                      {strength && (
                        <>
                          <div className="gh-strength-bar">
                            <div className="gh-strength-fill" style={{ width:`${strength.pct}%`, background:strength.color }} />
                          </div>
                          <span className="gh-strength-label" style={{ color:strength.color }}>{strength.label}</span>
                        </>
                      )}
                    </div>
                    <div className="gh-field">
                      <label>Confirmer le nouveau mot de passe</label>
                      <div className="gh-input-wrap">
                        <input
                          type={showConfirm ? "text" : "password"}
                          className="ico-r"
                          placeholder="Répétez le nouveau mot de passe"
                          value={confirmPwd}
                          onChange={e => setConfirmPwd(e.target.value)}
                        />
                        <span className="gh-input-ico-right" onClick={() => setShowConfirm(s => !s)}>
                          {showConfirm ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                        </span>
                      </div>
                    </div>
                    {pwdError && <p className="gh-error-msg"><FiAlertTriangle size={13} /> {pwdError}</p>}
                  </div>
                </div>

                {/* Sessions */}
                <div>
                  <p className="gh-slabel">Sessions actives</p>
                  <div style={{ display:"flex", flexDirection:"column", gap:10, marginTop:14 }}>
                    {[
                      { label:"Chrome — Windows 11", loc:"Agadir, Maroc", time:"Maintenant",  current:true,  mobile:false },
                      { label:"Safari — iPhone 15",  loc:"Agadir, Maroc", time:"Il y a 2 h", current:false, mobile:true  },
                    ].map((s, i) => (
                      <div key={i} className="gh-session">
                        <div className="gh-session-left">
                          <div className="gh-session-ico">
                            {s.mobile ? <FiSmartphone size={15} /> : <FiGlobe size={15} />}
                          </div>
                          <div>
                            <p className="gh-session-name">{s.label}</p>
                            <p className="gh-session-meta">{s.loc} · {s.time}</p>
                          </div>
                        </div>
                        {s.current
                          ? <span className="gh-current-tag">Session actuelle</span>
                          : <button className="gh-revoke-btn">Révoquer</button>
                        }
                      </div>
                    ))}
                  </div>
                </div>

              </div>
              <div className="gh-panel-foot">
                <button className="gh-btn-cancel" onClick={() => { setCurrentPwd(""); setNewPwd(""); setConfirmPwd(""); setPwdError(""); }}>
                  Annuler
                </button>
                <button
                  className={`gh-btn-primary ${pwdSaved ? "saved" : ""}`}
                  onClick={savePassword}
                  disabled={!currentPwd || !newPwd || !confirmPwd}
                >
                  {pwdSaved
                    ? <><FiCheck size={14} /> Mot de passe mis à jour</>
                    : "Mettre à jour le mot de passe"
                  }
                </button>
              </div>
            </div>
          )}

          {/* ══ NOTIFICATIONS ══ */}
          {activeSection === "notifications" && (
            <div className="gh-panel">
              <div className="gh-panel-hd">
                <div className="gh-panel-hd-icon"><MdNotifications size={18} /></div>
                <div>
                  <p className="gh-panel-title">Préférences de notifications</p>
                  <p className="gh-panel-sub">Choisissez les alertes que vous souhaitez recevoir.</p>
                </div>
              </div>
              <div className="gh-panel-body">

                <div>
                  <p className="gh-slabel">Notifications in-app</p>
                  <div style={{ marginTop:14 }}>
                    {([
                      { key:"order_updates",  label:"Suivi de commandes",     desc:"Confirmation, préparation et livraison en temps réel." },
                      { key:"promotions",     label:"Offres & promotions",     desc:"Réductions, codes promo et offres exclusives GhilaDelivery." },
                      { key:"loyalty_points", label:"Points de fidélité",      desc:"Notification à chaque gain ou utilisation de points." },
                    ] as { key:keyof NotifPrefs; label:string; desc:string }[]).map(item => (
                      <div key={item.key} className="gh-toggle-row">
                        <div className="gh-toggle-info">
                          <p>{item.label}</p>
                          <span>{item.desc}</span>
                        </div>
                        <button
                          className={`gh-toggle ${notifs[item.key] ? "on" : "off"}`}
                          onClick={() => setNotifs(n => ({ ...n, [item.key]: !n[item.key] }))}
                        >
                          <div className="gh-toggle-knob" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="gh-slabel">Canaux de communication</p>
                  <div style={{ marginTop:14 }}>
                    {([
                      { key:"email_notifs", label:"Notifications par e-mail", desc:"Envoyées sur votre adresse e-mail enregistrée."                       },
                      { key:"sms",          label:"Notifications par SMS",    desc:"Via votre opérateur marocain (Maroc Telecom, Orange, Inwi)." },
                    ] as { key:keyof NotifPrefs; label:string; desc:string }[]).map(item => (
                      <div key={item.key} className="gh-toggle-row">
                        <div className="gh-toggle-info">
                          <p>{item.label}</p>
                          <span>{item.desc}</span>
                        </div>
                        <button
                          className={`gh-toggle ${notifs[item.key] ? "on" : "off"}`}
                          onClick={() => setNotifs(n => ({ ...n, [item.key]: !n[item.key] }))}
                        >
                          <div className="gh-toggle-knob" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
              <div className="gh-panel-foot">
                <button
                  className={`gh-btn-primary ${notifSaved ? "saved" : ""}`}
                  onClick={saveNotifs}
                >
                  {notifSaved ? <><FiCheck size={14} /> Enregistré</> : "Sauvegarder les préférences"}
                </button>
              </div>
            </div>
          )}

          {/* ══ LANGUAGE ══ */}
          {activeSection === "language" && (
            <div className="gh-panel">
              <div className="gh-panel-hd">
                <div className="gh-panel-hd-icon"><MdLanguage size={18} /></div>
                <div>
                  <p className="gh-panel-title">Langue d'affichage</p>
                  <p className="gh-panel-sub">Sélectionnez la langue de l'interface. Devise fixée en MAD.</p>
                </div>
              </div>
              <div className="gh-panel-body">

                <div>
                  <p className="gh-slabel">Langue</p>
                  <div className="gh-lang-grid" style={{ marginTop:14 }}>
                    {[
                      { code:"fr", name:"Français",  sub:"Langue principale", flag:"🇫🇷" },
                      { code:"ar", name:"العربية",   sub:"اللغة العربية",    flag:"🇲🇦" },
                    ].map(l => (
                      <div
                        key={l.code}
                        className={`gh-lang-card ${lang === l.code ? "active" : ""}`}
                        onClick={() => setLang(l.code)}
                      >
                        <div className="gh-lang-flag">{l.flag}</div>
                        <div>
                          <p className="gh-lang-name">{l.name}</p>
                          <p className="gh-lang-sub">{l.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="gh-slabel">Devise</p>
                  <div style={{ marginTop:14, padding:"14px 16px", background:"var(--g50)", border:"1.5px solid var(--g200)", borderRadius:"var(--r-md)", display:"flex", alignItems:"center", gap:12 }}>
                    <div style={{ width:38, height:38, borderRadius:10, background:"var(--g100)", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--g800)", flexShrink:0 }}>
                      <FiGlobe size={17} />
                    </div>
                    <div>
                      <p style={{ fontSize:14, fontWeight:700, color:"var(--t1)" }}>MAD — Dirham marocain (د.م.)</p>
                      <p style={{ fontSize:12, color:"var(--t3)", marginTop:2 }}>Devise unique, non modifiable. Application disponible uniquement au Maroc.</p>
                    </div>
                  </div>
                </div>

              </div>
              <div className="gh-panel-foot">
                <button
                  className={`gh-btn-primary ${langSaved ? "saved" : ""}`}
                  onClick={saveLang}
                >
                  {langSaved ? <><FiCheck size={14} /> Langue appliquée</> : "Appliquer la langue"}
                </button>
              </div>
            </div>
          )}

          {/* ══ DANGER ZONE ══ */}
          {activeSection === "danger" && (
            <div className="gh-panel">
              <div className="gh-panel-hd">
                <div className="gh-panel-hd-icon red"><FiShield size={18} /></div>
                <div>
                  <p className="gh-panel-title">Zone de danger</p>
                  <p className="gh-panel-sub">Actions irréversibles — procédez avec prudence.</p>
                </div>
              </div>
              <div className="gh-panel-body">

                <div className="gh-danger-block">
                  <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                    <div className="gh-danger-icon"><FiLogOut size={17} /></div>
                    <div>
                      <p className="gh-danger-title">Se déconnecter de tous les appareils</p>
                      <p className="gh-danger-desc">Toutes vos sessions actives seront fermées. Vous devrez vous reconnecter sur chaque appareil.</p>
                    </div>
                  </div>
                  <button className="gh-danger-btn" onClick={handleLogout}>
                    <FiLogOut size={13} /> Déconnecter partout
                  </button>
                </div>

                <div className="gh-danger-block">
                  <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                    <div className="gh-danger-icon"><MdDeleteForever size={17} /></div>
                    <div>
                      <p className="gh-danger-title">Supprimer définitivement le compte</p>
                      <p className="gh-danger-desc">Toutes vos données (commandes, adresses, favoris, points fidélité) seront supprimées de façon permanente et irréversible.</p>
                    </div>
                  </div>
                  <button className="gh-danger-btn" onClick={() => setShowDeleteModal(true)}>
                    <MdDeleteForever size={14} /> Supprimer le compte
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>

      {/* ── DELETE CONFIRMATION MODAL ── */}
      {showDeleteModal && (
        <div className="gh-overlay" onClick={() => { setShowDeleteModal(false); setDeleteConfirm(""); }}>
          <div className="gh-modal" onClick={e => e.stopPropagation()}>
            <div className="gh-modal-top">
              <div className="gh-modal-danger-ico"><MdDeleteForever size={28} /></div>
              <p className="gh-modal-title">Supprimer le compte</p>
              <p className="gh-modal-sub">Cette action est définitive. Toutes vos données seront effacées sans possibilité de récupération.</p>
            </div>
            <div className="gh-modal-body">
              <div className="gh-modal-warn">
                <FiAlertTriangle size={13} style={{ marginRight:6, verticalAlign:"middle" }} />
                Vous perdrez <strong>850 points de fidélité</strong>, vos commandes, adresses et favoris enregistrés.
              </div>
              <div className="gh-field">
                <label>Confirmez en saisissant <strong>SUPPRIMER</strong></label>
                <input
                  type="text"
                  placeholder="SUPPRIMER"
                  value={deleteConfirm}
                  onChange={e => setDeleteConfirm(e.target.value)}
                />
              </div>
            </div>
            <div className="gh-modal-foot">
              <button className="gh-btn-modal-cancel" onClick={() => { setShowDeleteModal(false); setDeleteConfirm(""); }}>
                Annuler
              </button>
              <button className="gh-btn-delete" disabled={deleteConfirm !== "SUPPRIMER"}>
                <MdDeleteForever size={16} /> Supprimer définitivement
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}