"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FiUser, FiLock, FiBell, FiLogOut, FiSettings,
  FiHome, FiPackage, FiChevronRight, FiCheck,
  FiEye, FiEyeOff, FiAlertTriangle, FiCamera,
  FiPhone, FiMail, FiMapPin, FiX, FiGlobe,
  FiShield, FiTrash2, FiSmartphone,
} from "react-icons/fi";
import {
  MdDeliveryDining, MdOutlineAssignmentTurnedIn,
  MdDeleteForever, MdNotifications, MdLanguage,
  MdDirectionsBike,
} from "react-icons/md";
import { TbCoin, TbRoute, TbScooter } from "react-icons/tb";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LivreurProfile {
  first_name:   string;
  last_name:    string;
  email:        string;
  phone:        string;
  city:         string;
  vehicle_type: "moto" | "velo" | "voiture";
  vehicle_plate: string;
}

interface NotifPrefs {
  new_orders:    boolean;
  order_updates: boolean;
  earnings:      boolean;
  sms:           boolean;
  email_notifs:  boolean;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const MOROCCAN_CITIES = [
  "Agadir","Casablanca","Rabat","Marrakech",
  "Fès","Tanger","Meknès","Oujda","Kénitra","Safi",
];

const SECTIONS = [
  { id:"profile",       icon:<FiUser size={15}/>,          label:"Profil"         },
  { id:"vehicle",       icon:<TbScooter size={15}/>,       label:"Véhicule"       },
  { id:"security",      icon:<FiLock size={15}/>,          label:"Sécurité"       },
  { id:"notifications", icon:<MdNotifications size={15}/>, label:"Notifications"  },
  { id:"language",      icon:<MdLanguage size={15}/>,      label:"Langue"         },
  { id:"danger",        icon:<FiTrash2 size={15}/>,        label:"Zone de danger" },
];

const VEHICLE_OPTIONS = [
  { value:"moto",    label:"Moto / Scooter",  icon:<TbScooter size={20}/>         },
  { value:"velo",    label:"Vélo électrique", icon:<MdDirectionsBike size={20}/>  },
  { value:"voiture", label:"Voiture",         icon:<MdDeliveryDining size={20}/>  },
];

function fmt(p: number) { return p.toFixed(2).replace(".", ",") + " MAD"; }

// ─── Component ────────────────────────────────────────────────────────────────

export default function LivreurSettings() {
  const [livreurName, setLivreurName] = useState("Karim");
  const [section, setSection] = useState("profile");

  // Profile
  const [profile, setProfile] = useState<LivreurProfile>({
    first_name:    "Karim",
    last_name:     "Tahiri",
    email:         "karim.tahiri@email.com",
    phone:         "+212 6 70 12 34 56",
    city:          "Agadir",
    vehicle_type:  "moto",
    vehicle_plate: "12345-أ-1",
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
    new_orders:    true,
    order_updates: true,
    earnings:      true,
    sms:           false,
    email_notifs:  true,
  });
  const [notifSaved, setNotifSaved] = useState(false);

  // Language
  const [lang, setLang] = useState("fr");
  const [langSaved, setLangSaved] = useState(false);

  // Danger
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm,   setDeleteConfirm]   = useState("");

  useEffect(() => {
    setLivreurName(localStorage.getItem("livreurName") || "Karim");
  }, []);

  const saveProfile = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2200);
  };

  const savePassword = () => {
    if (!currentPwd)        { setPwdError("Veuillez saisir votre mot de passe actuel."); return; }
    if (newPwd.length < 8)  { setPwdError("Le mot de passe doit contenir au moins 8 caractères."); return; }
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
    if (p.length < 6)  return { label:"Faible", color:"#ef4444", pct:25 };
    if (p.length < 10) return { label:"Moyen",  color:"#f59e0b", pct:60 };
    return               { label:"Fort",   color:"#22c55e", pct:100 };
  };
  const strength = pwdStrength(newPwd);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=DM+Mono:wght@400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{
          --g900:#021a0b;--g800:#0c5827;--g700:#107832;--g600:#169040;
          --g500:#20b574;--g200:#9de8bb;--g100:#d9f7e8;--g50:#f0fbf4;
          --ink:#0a0f0b;--ink2:#2d3b30;--ink3:#6b8070;--ink4:#aabcb0;
          --surface:#f7f9f7;--card:#ffffff;--border:#e4ece5;
          --red:#c0392b;--red-bg:#fef2f2;--red-border:#fca5a5;
          --blue:#1d4ed8;--blue-bg:#eff6ff;--blue-border:#93c5fd;
          --r-sm:10px;--r-md:16px;--r-lg:22px;--r-xl:28px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 16px rgba(0,0,0,.04);
          --s2:0 8px 36px rgba(0,0,0,.1);
        }
        body{font-family:'DM Sans',sans-serif;background:var(--surface);color:var(--ink);-webkit-font-smoothing:antialiased}

        /* ── TOP BAR ── */
        .st-top{background:var(--g900);height:60px;display:flex;align-items:center;padding:0 24px;gap:16px;position:sticky;top:0;z-index:200}
        .st-logo{display:flex;align-items:center;gap:8px;text-decoration:none}
        .st-logo-mark{width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,var(--g600),var(--g500));display:flex;align-items:center;justify-content:center}
        .st-logo-txt{font-size:17px;font-weight:800;color:#fff;letter-spacing:-.3px}
        .st-logo-txt span{color:var(--g200)}
        .st-top-right{margin-left:auto;display:flex;align-items:center;gap:10px}
        .st-back{display:flex;align-items:center;gap:7px;padding:7px 14px;border-radius:99px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.75);font-size:13px;font-weight:600;text-decoration:none;transition:all .18s;font-family:'DM Sans'}
        .st-back:hover{background:rgba(255,255,255,.15)}
        .st-av-btn{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:5px 14px 5px 5px;cursor:pointer}
        .st-av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--g600),var(--g500));color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}
        .st-av-name{font-size:13px;font-weight:600;color:rgba(255,255,255,.85)}

        /* ── LAYOUT ── */
        .st-layout{max-width:1100px;margin:0 auto;padding:28px 24px;display:grid;grid-template-columns:220px 1fr;gap:22px;align-items:start}

        /* ── SETTINGS NAV ── */
        .st-nav{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);padding:10px;box-shadow:var(--s1);position:sticky;top:80px}
        .st-nav-section{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--ink3);padding:8px 12px 5px;font-family:'DM Sans'}
        .st-nav-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--r-sm);font-size:13.5px;font-weight:500;color:var(--ink2);cursor:pointer;transition:all .17s;border:none;background:none;width:100%;text-align:left;font-family:'DM Sans'}
        .st-nav-item svg{opacity:.6;flex-shrink:0}
        .st-nav-item:hover{background:var(--g50);color:var(--g800)}
        .st-nav-item:hover svg{opacity:1}
        .st-nav-item.on{background:var(--g100);color:var(--g800);font-weight:700}
        .st-nav-item.on svg{opacity:1}
        .st-nav-item.danger{color:var(--red)}
        .st-nav-item.danger svg{opacity:.8}
        .st-nav-item.danger:hover{background:var(--red-bg)}
        .st-nav-item.danger.on{background:var(--red-bg);color:var(--red)}
        .st-nav-divider{height:1px;background:var(--border);margin:8px 0}

        /* ── PANEL ── */
        .st-panel{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);overflow:hidden;box-shadow:var(--s1);animation:fadeUp .28s ease both}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .st-panel-hd{padding:22px 26px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:14px}
        .st-panel-hd-ico{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--g50);color:var(--g800);flex-shrink:0}
        .st-panel-hd-ico.red{background:var(--red-bg);color:var(--red)}
        .st-panel-title{font-size:17px;font-weight:800;color:var(--ink)}
        .st-panel-sub{font-size:12px;color:var(--ink3);margin-top:2px}
        .st-panel-body{padding:26px;display:flex;flex-direction:column;gap:22px}
        .st-panel-foot{padding:14px 26px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:10px;background:var(--surface)}

        /* ── AVATAR CARD ── */
        .st-av-card{display:flex;align-items:center;gap:18px;padding:18px 20px;background:var(--g50);border-radius:var(--r-lg);border:1.5px solid var(--g200)}
        .st-av-lg{width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,var(--g800),var(--g500));color:#fff;font-size:24px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;position:relative}
        .st-av-edit{position:absolute;bottom:0;right:0;width:22px;height:22px;border-radius:50%;background:var(--g800);color:#fff;display:flex;align-items:center;justify-content:center;border:2px solid var(--card);cursor:pointer}
        .st-av-card-info p{font-size:15px;font-weight:700;color:var(--ink)}
        .st-av-card-info span{font-size:12px;color:var(--ink3)}
        .st-rating-tag{display:inline-flex;align-items:center;gap:5px;margin-top:6px;background:var(--g100);color:var(--g800);padding:3px 10px;border-radius:99px;font-size:11px;font-weight:700}

        /* ── SECTION LABEL ── */
        .st-slabel{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--ink3);padding-bottom:10px;border-bottom:1px solid var(--border)}

        /* ── FORM ── */
        .st-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .st-field{display:flex;flex-direction:column;gap:6px}
        .st-field label{font-size:11px;font-weight:700;color:var(--ink2);text-transform:uppercase;letter-spacing:.4px}
        .st-wrap{position:relative;display:flex;align-items:center}
        .st-ico{position:absolute;left:12px;color:var(--ink3);pointer-events:none}
        .st-ico-r{position:absolute;right:12px;color:var(--ink3);cursor:pointer;transition:color .15s}
        .st-ico-r:hover{color:var(--ink)}
        .st-field input,.st-field select{width:100%;padding:10px 13px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface);font-size:13.5px;font-family:'DM Sans';color:var(--ink);outline:none;transition:border-color .2s,box-shadow .2s}
        .st-field input.il{padding-left:38px}
        .st-field input.ir{padding-right:38px}
        .st-field input:focus,.st-field select:focus{border-color:var(--g700);box-shadow:0 0 0 3px rgba(12,88,39,.1)}
        .st-field input::placeholder{color:var(--ink4)}
        .st-hint{font-size:11px;color:var(--ink3);margin-top:3px}

        /* Vehicle picker */
        .st-vehicle-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
        .st-vehicle-opt{padding:16px 12px;border-radius:var(--r-lg);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;text-align:center;transition:all .18s;display:flex;flex-direction:column;align-items:center;gap:8px}
        .st-vehicle-opt:hover{border-color:var(--g200);background:var(--g50)}
        .st-vehicle-opt.on{border-color:var(--g800);background:var(--g50)}
        .st-vehicle-ico{width:46px;height:46px;border-radius:12px;background:var(--card);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink3);transition:all .18s}
        .st-vehicle-opt.on .st-vehicle-ico{background:var(--g100);border-color:var(--g200);color:var(--g800)}
        .st-vehicle-name{font-size:13px;font-weight:700;color:var(--ink2)}
        .st-vehicle-opt.on .st-vehicle-name{color:var(--g800)}

        /* Password strength */
        .st-str-bar{height:4px;background:var(--border);border-radius:99px;overflow:hidden;margin-top:7px}
        .st-str-fill{height:100%;border-radius:99px;transition:width .3s,background .3s}
        .st-str-lbl{font-size:11px;font-weight:600;margin-top:4px}

        /* Toggle */
        .st-toggle-row{display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--border);gap:16px}
        .st-toggle-row:last-child{border-bottom:none;padding-bottom:0}
        .st-toggle-info p{font-size:13.5px;font-weight:600;color:var(--ink)}
        .st-toggle-info span{font-size:12px;color:var(--ink3);margin-top:2px;display:block;line-height:1.4}
        .st-toggle{width:44px;height:24px;border-radius:99px;position:relative;cursor:pointer;border:none;transition:background .22s;flex-shrink:0}
        .st-toggle.on{background:var(--g800)}
        .st-toggle.off{background:var(--border)}
        .st-toggle-knob{position:absolute;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .22s;box-shadow:0 1px 4px rgba(0,0,0,.2)}
        .st-toggle.on .st-toggle-knob{transform:translateX(23px)}
        .st-toggle.off .st-toggle-knob{transform:translateX(3px)}

        /* Language cards */
        .st-lang-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
        .st-lang-card{padding:16px;border-radius:var(--r-lg);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;transition:all .18s;display:flex;align-items:center;gap:12px}
        .st-lang-card:hover{border-color:var(--g200);background:var(--g50)}
        .st-lang-card.on{border-color:var(--g800);background:var(--g50)}
        .st-lang-flag{width:38px;height:38px;border-radius:10px;background:var(--card);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}
        .st-lang-name{font-size:14px;font-weight:700;color:var(--ink)}
        .st-lang-sub{font-size:11.5px;color:var(--ink3);margin-top:1px}
        .st-lang-card.on .st-lang-name{color:var(--g800)}

        /* Sessions */
        .st-session{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface)}
        .st-session-left{display:flex;gap:11px;align-items:center}
        .st-session-ico{width:34px;height:34px;border-radius:9px;background:var(--card);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink2);flex-shrink:0}
        .st-session-name{font-size:13px;font-weight:600;color:var(--ink)}
        .st-session-meta{font-size:11.5px;color:var(--ink3);margin-top:1px}
        .st-current-tag{font-size:10.5px;font-weight:700;background:var(--g100);color:var(--g800);padding:3px 10px;border-radius:99px}
        .st-revoke-btn{font-size:12px;font-weight:600;color:var(--red);background:none;border:none;cursor:pointer;font-family:'DM Sans';padding:4px 8px;border-radius:6px;transition:background .15s}
        .st-revoke-btn:hover{background:var(--red-bg)}

        /* Danger */
        .st-danger-block{border:1.5px solid var(--red-border);border-radius:var(--r-lg);padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
        .st-danger-block+.st-danger-block{margin-top:14px}
        .st-danger-ico{width:38px;height:38px;border-radius:10px;background:var(--red-bg);display:flex;align-items:center;justify-content:center;color:var(--red);flex-shrink:0}
        .st-danger-title{font-size:13.5px;font-weight:700;color:var(--red);margin-bottom:4px}
        .st-danger-desc{font-size:12.5px;color:var(--ink2);line-height:1.55}
        .st-danger-btn{padding:9px 16px;border-radius:var(--r-sm);background:var(--red-bg);color:var(--red);border:1.5px solid var(--red-border);font-size:12.5px;font-weight:700;font-family:'DM Sans';cursor:pointer;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;gap:6px;transition:all .18s}
        .st-danger-btn:hover{background:var(--red);color:#fff;border-color:var(--red)}

        /* Buttons */
        .st-btn-cancel{padding:10px 20px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--card);font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer;font-family:'DM Sans';transition:all .18s}
        .st-btn-cancel:hover{background:var(--surface)}
        .st-btn-save{padding:10px 22px;border-radius:var(--r-sm);border:none;background:var(--g800);color:#fff;font-size:13px;font-weight:700;font-family:'DM Sans';cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:background .18s}
        .st-btn-save:hover{background:var(--g700)}
        .st-btn-save.saved{background:#16a34a;pointer-events:none}
        .st-btn-save:disabled{background:var(--border);color:var(--ink3);cursor:not-allowed}
        .st-error{font-size:12px;color:var(--red);display:flex;align-items:center;gap:5px;margin-top:2px}

        /* Modal */
        .st-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:400;display:flex;align-items:center;justify-content:center;padding:20px}
        .st-modal{background:var(--card);border-radius:var(--r-xl);width:100%;max-width:420px;box-shadow:var(--s2);animation:popIn .22s ease;overflow:hidden}
        @keyframes popIn{from{opacity:0;transform:scale(.96) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
        .st-modal-top{padding:28px 24px 18px;text-align:center}
        .st-modal-ico{width:54px;height:54px;border-radius:15px;background:var(--red-bg);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;color:var(--red)}
        .st-modal-title{font-size:17px;font-weight:800;color:var(--ink);margin-bottom:6px}
        .st-modal-sub{font-size:13px;color:var(--ink3);line-height:1.6}
        .st-modal-body{padding:0 24px 18px;display:flex;flex-direction:column;gap:11px}
        .st-modal-warn{background:var(--red-bg);border:1px solid var(--red-border);border-radius:var(--r-sm);padding:12px 14px;font-size:12.5px;color:var(--red);line-height:1.55}
        .st-modal-foot{display:flex;gap:10px;padding:0 24px 24px}
        .st-modal-cancel{flex:1;padding:11px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface);font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer;font-family:'DM Sans'}
        .st-modal-delete{flex:2;padding:11px;border-radius:var(--r-sm);border:none;background:var(--red);color:#fff;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans';display:flex;align-items:center;justify-content:center;gap:7px;transition:background .18s}
        .st-modal-delete:hover{background:#991b1b}
        .st-modal-delete:disabled{background:var(--border);color:var(--ink3);cursor:not-allowed}

        @media(max-width:900px){.st-layout{grid-template-columns:1fr}.st-nav{position:static;display:flex;flex-wrap:wrap;gap:4px;padding:10px}.st-nav-section,.st-nav-divider{display:none}}
        @media(max-width:600px){.st-layout{padding:14px 16px}.st-row{grid-template-columns:1fr}.st-vehicle-grid{grid-template-columns:1fr 1fr}.st-lang-grid{grid-template-columns:1fr 1fr}}
      `}</style>

      {/* ── TOP BAR ── */}
      <header className="st-top">
        <Link href="/" className="st-logo">
          <div className="st-logo-mark"><MdDeliveryDining size={18} color="#fff"/></div>
          <span className="st-logo-txt">Ghila<span>Delivery</span></span>
        </Link>

        <div className="st-top-right">
          <Link href="/livreur/accueil" className="st-back">
            <MdDeliveryDining size={14}/> Tableau de bord
          </Link>
          <div className="st-av-btn">
            <div className="st-av">{livreurName.charAt(0).toUpperCase()}</div>
            <span className="st-av-name">{livreurName}</span>
          </div>
        </div>
      </header>

      {/* ── LAYOUT ── */}
      <div className="st-layout">

        {/* Settings nav */}
        <nav className="st-nav">
          <p className="st-nav-section">Mon compte</p>
          {SECTIONS.map((s, i) => (
            <div key={s.id}>
              {i === SECTIONS.length - 1 && <div className="st-nav-divider"/>}
              <button
                className={`st-nav-item ${section === s.id ? "on" : ""} ${s.id === "danger" ? "danger" : ""}`}
                onClick={() => setSection(s.id)}
              >
                {s.icon} <span>{s.label}</span>
              </button>
            </div>
          ))}
        </nav>

        {/* ══ PROFIL ══ */}
        {section === "profile" && (
          <div className="st-panel">
            <div className="st-panel-hd">
              <div className="st-panel-hd-ico"><FiUser size={18}/></div>
              <div>
                <p className="st-panel-title">Informations personnelles</p>
                <p className="st-panel-sub">Gérez votre profil de livreur.</p>
              </div>
            </div>
            <div className="st-panel-body">

              {/* Avatar card */}
              <div className="st-av-card">
                <div className="st-av-lg">
                  {profile.first_name.charAt(0).toUpperCase()}
                  <div className="st-av-edit"><FiCamera size={11}/></div>
                </div>
                <div className="st-av-card-info">
                  <p>{profile.first_name} {profile.last_name}</p>
                  <span>{profile.email}</span>
                  <div className="st-rating-tag">⭐ 4.9 · Livreur actif</div>
                </div>
              </div>

              {/* Identité */}
              <div>
                <p className="st-slabel">Identité</p>
                <div className="st-row" style={{ marginTop: 14 }}>
                  <div className="st-field">
                    <label>Prénom</label>
                    <input type="text" value={profile.first_name} onChange={e => setProfile(p => ({ ...p, first_name: e.target.value }))} placeholder="Votre prénom"/>
                  </div>
                  <div className="st-field">
                    <label>Nom de famille</label>
                    <input type="text" value={profile.last_name} onChange={e => setProfile(p => ({ ...p, last_name: e.target.value }))} placeholder="Votre nom"/>
                  </div>
                </div>
              </div>

              {/* Coordonnées */}
              <div>
                <p className="st-slabel">Coordonnées</p>
                <div className="st-row" style={{ marginTop: 14 }}>
                  <div className="st-field">
                    <label>Adresse e-mail</label>
                    <div className="st-wrap">
                      <FiMail size={14} className="st-ico"/>
                      <input type="email" className="il" value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} placeholder="exemple@email.com"/>
                    </div>
                  </div>
                  <div className="st-field">
                    <label>Téléphone</label>
                    <div className="st-wrap">
                      <FiPhone size={14} className="st-ico"/>
                      <input type="tel" className="il" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} placeholder="+212 6XX XX XX XX"/>
                    </div>
                    <p className="st-hint">Format marocain : +212 6XX XX XX XX</p>
                  </div>
                </div>
              </div>

              {/* Localisation */}
              <div>
                <p className="st-slabel">Zone de livraison</p>
                <div className="st-field" style={{ marginTop: 14, maxWidth: 260 }}>
                  <label>Ville principale</label>
                  <select value={profile.city} onChange={e => setProfile(p => ({ ...p, city: e.target.value }))}>
                    {MOROCCAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

            </div>
            <div className="st-panel-foot">
              <button className="st-btn-cancel">Annuler</button>
              <button className={`st-btn-save ${profileSaved ? "saved" : ""}`} onClick={saveProfile}>
                {profileSaved ? <><FiCheck size={14}/> Enregistré</> : "Enregistrer"}
              </button>
            </div>
          </div>
        )}

        {/* ══ VÉHICULE ══ */}
        {section === "vehicle" && (
          <div className="st-panel">
            <div className="st-panel-hd">
              <div className="st-panel-hd-ico"><TbScooter size={18}/></div>
              <div>
                <p className="st-panel-title">Mon véhicule</p>
                <p className="st-panel-sub">Informations sur votre moyen de livraison.</p>
              </div>
            </div>
            <div className="st-panel-body">

              <div>
                <p className="st-slabel">Type de véhicule</p>
                <div className="st-vehicle-grid" style={{ marginTop: 14 }}>
                  {VEHICLE_OPTIONS.map(v => (
                    <div
                      key={v.value}
                      className={`st-vehicle-opt ${profile.vehicle_type === v.value ? "on" : ""}`}
                      onClick={() => setProfile(p => ({ ...p, vehicle_type: v.value as LivreurProfile["vehicle_type"] }))}
                    >
                      <div className="st-vehicle-ico">{v.icon}</div>
                      <p className="st-vehicle-name">{v.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="st-slabel">Immatriculation</p>
                <div className="st-field" style={{ marginTop: 14, maxWidth: 300 }}>
                  <label>Numéro de plaque</label>
                  <input
                    type="text"
                    value={profile.vehicle_plate}
                    onChange={e => setProfile(p => ({ ...p, vehicle_plate: e.target.value }))}
                    placeholder="Ex : 12345-أ-1"
                  />
                  <p className="st-hint">Format marocain — utilisé pour la vérification.</p>
                </div>
              </div>

              <div>
                <p className="st-slabel">Documents</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
                  {[
                    { label:"Permis de conduire",       status:"Vérifié",   color:"var(--g800)", bg:"var(--g100)" },
                    { label:"Carte grise du véhicule",  status:"Vérifié",   color:"var(--g800)", bg:"var(--g100)" },
                    { label:"Assurance responsabilité", status:"Expiré bientôt", color:"#92400e", bg:"#fef3c7" },
                  ].map((doc, i) => (
                    <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"13px 16px", background:"var(--surface)", borderRadius:"var(--r-sm)", border:"1.5px solid var(--border)" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        <div style={{ width:34, height:34, borderRadius:9, background:"var(--card)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--ink3)" }}>
                          <FiPackage size={15}/>
                        </div>
                        <p style={{ fontSize:13.5, fontWeight:600, color:"var(--ink)" }}>{doc.label}</p>
                      </div>
                      <span style={{ fontSize:11, fontWeight:700, background:doc.bg, color:doc.color, padding:"3px 10px", borderRadius:6 }}>{doc.status}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
            <div className="st-panel-foot">
              <button className={`st-btn-save ${profileSaved ? "saved" : ""}`} onClick={saveProfile}>
                {profileSaved ? <><FiCheck size={14}/> Enregistré</> : "Enregistrer"}
              </button>
            </div>
          </div>
        )}

        {/* ══ SÉCURITÉ ══ */}
        {section === "security" && (
          <div className="st-panel">
            <div className="st-panel-hd">
              <div className="st-panel-hd-ico"><FiLock size={18}/></div>
              <div>
                <p className="st-panel-title">Sécurité du compte</p>
                <p className="st-panel-sub">Modifiez votre mot de passe et gérez vos sessions.</p>
              </div>
            </div>
            <div className="st-panel-body">

              <div>
                <p className="st-slabel">Changer le mot de passe</p>
                <div style={{ display:"flex", flexDirection:"column", gap:14, marginTop:14 }}>
                  <div className="st-field">
                    <label>Mot de passe actuel</label>
                    <div className="st-wrap">
                      <input type={showCurrent?"text":"password"} className="ir" placeholder="Votre mot de passe actuel" value={currentPwd} onChange={e => setCurrentPwd(e.target.value)}/>
                      <span className="st-ico-r" onClick={() => setShowCurrent(s => !s)}>
                        {showCurrent ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
                      </span>
                    </div>
                  </div>
                  <div className="st-field">
                    <label>Nouveau mot de passe</label>
                    <div className="st-wrap">
                      <input type={showNew?"text":"password"} className="ir" placeholder="Minimum 8 caractères" value={newPwd} onChange={e => setNewPwd(e.target.value)}/>
                      <span className="st-ico-r" onClick={() => setShowNew(s => !s)}>
                        {showNew ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
                      </span>
                    </div>
                    {strength && (
                      <>
                        <div className="st-str-bar"><div className="st-str-fill" style={{ width:`${strength.pct}%`, background:strength.color }}/></div>
                        <span className="st-str-lbl" style={{ color:strength.color }}>{strength.label}</span>
                      </>
                    )}
                  </div>
                  <div className="st-field">
                    <label>Confirmer le nouveau mot de passe</label>
                    <div className="st-wrap">
                      <input type={showConfirm?"text":"password"} className="ir" placeholder="Répétez le mot de passe" value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)}/>
                      <span className="st-ico-r" onClick={() => setShowConfirm(s => !s)}>
                        {showConfirm ? <FiEyeOff size={15}/> : <FiEye size={15}/>}
                      </span>
                    </div>
                  </div>
                  {pwdError && <p className="st-error"><FiAlertTriangle size={13}/> {pwdError}</p>}
                </div>
              </div>

              <div>
                <p className="st-slabel">Sessions actives</p>
                <div style={{ display:"flex", flexDirection:"column", gap:10, marginTop:14 }}>
                  {[
                    { device:"Chrome — Android",   loc:"Agadir, Maroc", time:"Maintenant", current:true,  mobile:true  },
                    { device:"Safari — iPhone 14",  loc:"Agadir, Maroc", time:"Il y a 3h", current:false, mobile:true  },
                  ].map((s, i) => (
                    <div key={i} className="st-session">
                      <div className="st-session-left">
                        <div className="st-session-ico">
                          {s.mobile ? <FiSmartphone size={15}/> : <FiGlobe size={15}/>}
                        </div>
                        <div>
                          <p className="st-session-name">{s.device}</p>
                          <p className="st-session-meta">{s.loc} · {s.time}</p>
                        </div>
                      </div>
                      {s.current
                        ? <span className="st-current-tag">Session actuelle</span>
                        : <button className="st-revoke-btn">Révoquer</button>
                      }
                    </div>
                  ))}
                </div>
              </div>

            </div>
            <div className="st-panel-foot">
              <button className="st-btn-cancel" onClick={() => { setCurrentPwd(""); setNewPwd(""); setConfirmPwd(""); setPwdError(""); }}>Annuler</button>
              <button
                className={`st-btn-save ${pwdSaved ? "saved" : ""}`}
                onClick={savePassword}
                disabled={!currentPwd || !newPwd || !confirmPwd}
              >
                {pwdSaved ? <><FiCheck size={14}/> Mis à jour</> : "Mettre à jour"}
              </button>
            </div>
          </div>
        )}

        {/* ══ NOTIFICATIONS ══ */}
        {section === "notifications" && (
          <div className="st-panel">
            <div className="st-panel-hd">
              <div className="st-panel-hd-ico"><MdNotifications size={18}/></div>
              <div>
                <p className="st-panel-title">Préférences de notifications</p>
                <p className="st-panel-sub">Choisissez les alertes à recevoir.</p>
              </div>
            </div>
            <div className="st-panel-body">

              <div>
                <p className="st-slabel">Alertes livraison</p>
                <div style={{ marginTop: 14 }}>
                  {([
                    { key:"new_orders",    label:"Nouvelles commandes",   desc:"Recevez une alerte dès qu'une nouvelle commande est disponible près de vous."    },
                    { key:"order_updates", label:"Mises à jour commandes", desc:"Notifications sur les changements de statut de vos commandes en cours."         },
                    { key:"earnings",      label:"Gains et paiements",     desc:"Confirmations de paiement et résumés de vos gains quotidiens."                  },
                  ] as { key: keyof NotifPrefs; label: string; desc: string }[]).map(item => (
                    <div key={item.key} className="st-toggle-row">
                      <div className="st-toggle-info">
                        <p>{item.label}</p>
                        <span>{item.desc}</span>
                      </div>
                      <button className={`st-toggle ${notifs[item.key] ? "on" : "off"}`} onClick={() => setNotifs(n => ({ ...n, [item.key]: !n[item.key] }))}>
                        <div className="st-toggle-knob"/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="st-slabel">Canaux de communication</p>
                <div style={{ marginTop: 14 }}>
                  {([
                    { key:"email_notifs", label:"Notifications par e-mail", desc:"Résumés et alertes envoyés à votre adresse e-mail." },
                    { key:"sms",          label:"Notifications par SMS",    desc:"Alertes importantes via votre opérateur (Maroc Telecom, Orange, Inwi)." },
                  ] as { key: keyof NotifPrefs; label: string; desc: string }[]).map(item => (
                    <div key={item.key} className="st-toggle-row">
                      <div className="st-toggle-info">
                        <p>{item.label}</p>
                        <span>{item.desc}</span>
                      </div>
                      <button className={`st-toggle ${notifs[item.key] ? "on" : "off"}`} onClick={() => setNotifs(n => ({ ...n, [item.key]: !n[item.key] }))}>
                        <div className="st-toggle-knob"/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>
            <div className="st-panel-foot">
              <button className={`st-btn-save ${notifSaved ? "saved" : ""}`} onClick={saveNotifs}>
                {notifSaved ? <><FiCheck size={14}/> Enregistré</> : "Sauvegarder"}
              </button>
            </div>
          </div>
        )}

        {/* ══ LANGUE ══ */}
        {section === "language" && (
          <div className="st-panel">
            <div className="st-panel-hd">
              <div className="st-panel-hd-ico"><MdLanguage size={18}/></div>
              <div>
                <p className="st-panel-title">Langue d'affichage</p>
                <p className="st-panel-sub">Choisissez la langue de votre interface livreur.</p>
              </div>
            </div>
            <div className="st-panel-body">

              <div>
                <p className="st-slabel">Langue</p>
                <div className="st-lang-grid" style={{ marginTop: 14 }}>
                  {[
                    { code:"fr", name:"Français",  sub:"Interface principale", flag:"🇫🇷" },
                    { code:"ar", name:"العربية",   sub:"اللغة العربية",        flag:"🇲🇦" },
                  ].map(l => (
                    <div key={l.code} className={`st-lang-card ${lang === l.code ? "on" : ""}`} onClick={() => setLang(l.code)}>
                      <div className="st-lang-flag">{l.flag}</div>
                      <div>
                        <p className="st-lang-name">{l.name}</p>
                        <p className="st-lang-sub">{l.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="st-slabel">Devise</p>
                <div style={{ marginTop:14, padding:"14px 16px", background:"var(--g50)", border:"1.5px solid var(--g200)", borderRadius:"var(--r-md)", display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:38, height:38, borderRadius:10, background:"var(--g100)", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--g800)", flexShrink:0 }}>
                    <TbCoin size={18}/>
                  </div>
                  <div>
                    <p style={{ fontSize:14, fontWeight:700, color:"var(--ink)" }}>MAD — Dirham marocain (د.م.)</p>
                    <p style={{ fontSize:12, color:"var(--ink3)", marginTop:2 }}>Devise unique — application disponible uniquement au Maroc.</p>
                  </div>
                </div>
              </div>

            </div>
            <div className="st-panel-foot">
              <button className={`st-btn-save ${langSaved ? "saved" : ""}`} onClick={saveLang}>
                {langSaved ? <><FiCheck size={14}/> Appliqué</> : "Appliquer"}
              </button>
            </div>
          </div>
        )}

        {/* ══ DANGER ══ */}
        {section === "danger" && (
          <div className="st-panel">
            <div className="st-panel-hd">
              <div className="st-panel-hd-ico red"><FiShield size={18}/></div>
              <div>
                <p className="st-panel-title">Zone de danger</p>
                <p className="st-panel-sub">Actions irréversibles — procédez avec prudence.</p>
              </div>
            </div>
            <div className="st-panel-body">

              <div className="st-danger-block">
                <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                  <div className="st-danger-ico"><FiLogOut size={17}/></div>
                  <div>
                    <p className="st-danger-title">Se déconnecter de tous les appareils</p>
                    <p className="st-danger-desc">Toutes vos sessions actives seront fermées. Vous devrez vous reconnecter sur chaque appareil.</p>
                  </div>
                </div>
                <button className="st-danger-btn" onClick={() => { localStorage.clear(); window.location.href = "/livreur/login"; }}>
                  <FiLogOut size={13}/> Déconnecter partout
                </button>
              </div>

              <div className="st-danger-block">
                <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                  <div className="st-danger-ico"><MdDeleteForever size={17}/></div>
                  <div>
                    <p className="st-danger-title">Supprimer définitivement le compte</p>
                    <p className="st-danger-desc">Toutes vos données (historique, gains, documents) seront supprimées de façon permanente. Cette action est irréversible.</p>
                  </div>
                </div>
                <button className="st-danger-btn" onClick={() => setShowDeleteModal(true)}>
                  <MdDeleteForever size={14}/> Supprimer le compte
                </button>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* ── DELETE MODAL ── */}
      {showDeleteModal && (
        <div className="st-overlay" onClick={() => { setShowDeleteModal(false); setDeleteConfirm(""); }}>
          <div className="st-modal" onClick={e => e.stopPropagation()}>
            <div className="st-modal-top">
              <div className="st-modal-ico"><MdDeleteForever size={28}/></div>
              <p className="st-modal-title">Supprimer le compte livreur</p>
              <p className="st-modal-sub">Cette action est définitive. Tout votre historique, vos gains et vos documents seront effacés.</p>
            </div>
            <div className="st-modal-body">
              <div className="st-modal-warn">
                <FiAlertTriangle size={13} style={{ marginRight:6, verticalAlign:"middle" }}/>
                Votre historique de livraisons et vos gains en attente seront perdus définitivement.
              </div>
              <div className="st-field">
                <label>Confirmez en saisissant <strong>SUPPRIMER</strong></label>
                <input type="text" placeholder="SUPPRIMER" value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)}/>
              </div>
            </div>
            <div className="st-modal-foot">
              <button className="st-modal-cancel" onClick={() => { setShowDeleteModal(false); setDeleteConfirm(""); }}>Annuler</button>
              <button className="st-modal-delete" disabled={deleteConfirm !== "SUPPRIMER"}>
                <MdDeleteForever size={16}/> Supprimer définitivement
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}