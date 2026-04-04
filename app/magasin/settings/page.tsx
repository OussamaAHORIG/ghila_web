"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FiUser, FiLock, FiBell, FiLogOut, FiSettings,
  FiCheck, FiEye, FiEyeOff, FiAlertTriangle, FiCamera,
  FiPhone, FiMail, FiMapPin, FiX, FiGlobe,
  FiShield, FiTrash2, FiClock, FiSmartphone,
  FiPlus, FiMinus,
} from "react-icons/fi";
import {
  MdStorefront, MdDeleteForever, MdNotifications, MdLanguage,
  MdRestaurant, MdOutlineSchedule, MdOutlineDeliveryDining,
  MdOutlinePayment, MdOutlinePhoto,
} from "react-icons/md";
import { TbCoin, TbReceipt } from "react-icons/tb";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ShopProfile {
  shop_name:     string;
  owner_name:    string;
  email:         string;
  phone:         string;
  address:       string;
  city:          string;
  category:      string;
  description:   string;
  min_order:     number;
  prep_time:     number;
}

interface NotifPrefs {
  new_orders:     boolean;
  order_updates:  boolean;
  daily_report:   boolean;
  sms:            boolean;
  email_notifs:   boolean;
}

interface Schedule {
  day:   string;
  open:  boolean;
  from:  string;
  to:    string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const MOROCCAN_CITIES = [
  "Agadir","Casablanca","Rabat","Marrakech",
  "Fès","Tanger","Meknès","Oujda","Kénitra","Safi",
];

const CATEGORIES = [
  "Restaurant","Pizza","Burger","Sandwicherie","Pâtisserie",
  "Café","Supermarché","Épicerie","Parapharmacie","Autre",
];

const DEFAULT_SCHEDULE: Schedule[] = [
  { day:"Lundi",    open:true,  from:"08:00", to:"22:00" },
  { day:"Mardi",    open:true,  from:"08:00", to:"22:00" },
  { day:"Mercredi", open:true,  from:"08:00", to:"22:00" },
  { day:"Jeudi",    open:true,  from:"08:00", to:"22:00" },
  { day:"Vendredi", open:true,  from:"08:00", to:"23:00" },
  { day:"Samedi",   open:true,  from:"09:00", to:"23:00" },
  { day:"Dimanche", open:false, from:"10:00", to:"20:00" },
];

const SECTIONS = [
  { id:"profile",       icon:<FiUser size={15}/>,            label:"Profil du magasin"  },
  { id:"schedule",      icon:<MdOutlineSchedule size={15}/>, label:"Horaires"           },
  { id:"delivery",      icon:<MdOutlineDeliveryDining size={15}/>, label:"Livraison"   },
  { id:"payment",       icon:<MdOutlinePayment size={15}/>,  label:"Paiements"          },
  { id:"security",      icon:<FiLock size={15}/>,            label:"Sécurité"           },
  { id:"notifications", icon:<MdNotifications size={15}/>,   label:"Notifications"      },
  { id:"language",      icon:<MdLanguage size={15}/>,        label:"Langue"             },
  { id:"danger",        icon:<FiTrash2 size={15}/>,          label:"Zone de danger"     },
];

function fmt(p: number) { return p.toFixed(2).replace(".", ",") + " MAD"; }

// ─── Component ────────────────────────────────────────────────────────────────

export default function MagasinSettings() {
  const [shopName, setShopName] = useState("Pizza Roma");
  const [section,  setSection]  = useState("profile");

  // Profile
  const [profile, setProfile] = useState<ShopProfile>({
    shop_name:   "Pizza Roma",
    owner_name:  "Mohamed Rachidi",
    email:       "contact@pizzaroma.ma",
    phone:       "+212 5 28 34 56 78",
    address:     "12 Rue Ibn Rochd, Hay Mohammadi",
    city:        "Agadir",
    category:    "Pizza",
    description: "La meilleure pizza artisanale d'Agadir, cuite au feu de bois.",
    min_order:   50,
    prep_time:   20,
  });
  const [profileSaved, setProfileSaved] = useState(false);

  // Schedule
  const [schedule, setSchedule] = useState<Schedule[]>(DEFAULT_SCHEDULE);
  const [schedSaved, setSchedSaved] = useState(false);

  // Delivery
  const [deliveryZones, setDeliveryZones] = useState([
    { label:"Zone 1 — 0 à 3 km",   fee:10 },
    { label:"Zone 2 — 3 à 6 km",   fee:15 },
    { label:"Zone 3 — 6 à 10 km",  fee:20 },
  ]);
  const [minOrder,     setMinOrder]     = useState(50);
  const [freeDelivery, setFreeDelivery] = useState(false);
  const [freeAbove,    setFreeAbove]    = useState(200);
  const [delivSaved,   setDelivSaved]   = useState(false);

  // Payment
  const [payments, setPayments] = useState({ carte:true, especes:true, cmi:false });
  const [paySaved,  setPaySaved]  = useState(false);

  // Security
  const [currentPwd,  setCurrentPwd]  = useState("");
  const [newPwd,      setNewPwd]      = useState("");
  const [confirmPwd,  setConfirmPwd]  = useState("");
  const [showC, setShowC] = useState(false);
  const [showN, setShowN] = useState(false);
  const [showK, setShowK] = useState(false);
  const [pwdSaved, setPwdSaved] = useState(false);
  const [pwdError, setPwdError] = useState("");

  // Notifications
  const [notifs, setNotifs] = useState<NotifPrefs>({
    new_orders:    true,
    order_updates: true,
    daily_report:  true,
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
    setShopName(localStorage.getItem("shopName") || "Pizza Roma");
  }, []);

  const saveFn = (setter: (v: boolean) => void) => {
    setter(true);
    setTimeout(() => setter(false), 2200);
  };

  const savePassword = () => {
    if (!currentPwd)           { setPwdError("Saisissez votre mot de passe actuel."); return; }
    if (newPwd.length < 8)     { setPwdError("Minimum 8 caractères requis."); return; }
    if (newPwd !== confirmPwd) { setPwdError("Les mots de passe ne correspondent pas."); return; }
    setPwdError("");
    setPwdSaved(true);
    setCurrentPwd(""); setNewPwd(""); setConfirmPwd("");
    setTimeout(() => setPwdSaved(false), 2200);
  };

  const pwdStrength = (p: string) => {
    if (!p) return null;
    if (p.length < 6)  return { label:"Faible", color:"#ef4444", pct:25 };
    if (p.length < 10) return { label:"Moyen",  color:"#f59e0b", pct:60 };
    return               { label:"Fort",   color:"#22c55e", pct:100 };
  };
  const strength = pwdStrength(newPwd);

  const toggleScheduleDay = (i: number) => {
    setSchedule(prev => prev.map((d, idx) => idx===i ? { ...d, open: !d.open } : d));
  };

  const updateSchedule = (i: number, field: "from"|"to", val: string) => {
    setSchedule(prev => prev.map((d, idx) => idx===i ? { ...d, [field]: val } : d));
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{
          --ink:#0c0e0d;--ink2:#2c3830;--ink3:#687870;--ink4:#b0bdb8;
          --surface:#f3f6f4;--card:#ffffff;--border:#e2ebe4;
          --g900:#021a0b;--g800:#0c5827;--g700:#107832;--g600:#169040;
          --g500:#20b574;--g200:#9de8bb;--g100:#d9f7e8;--g50:#f0fbf4;
          --amber:#d97706;--amber-bg:#fffbeb;--amber-border:#fcd34d;
          --red:#dc2626;--red-bg:#fef2f2;--red-border:#fca5a5;
          --blue:#1d4ed8;--blue-bg:#eff6ff;--blue-border:#93c5fd;
          --r-sm:10px;--r-md:14px;--r-lg:20px;--r-xl:26px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 16px rgba(0,0,0,.04);
          --s2:0 8px 36px rgba(0,0,0,.1);
        }
        body{font-family:'Sora',sans-serif;background:var(--surface);color:var(--ink);-webkit-font-smoothing:antialiased}

        /* TOPBAR */
        .ms-top{background:var(--g900);height:62px;display:flex;align-items:center;padding:0 24px;gap:14px;position:sticky;top:0;z-index:200}
        .ms-logo{display:flex;align-items:center;gap:9px;text-decoration:none;flex-shrink:0}
        .ms-logo-mark{width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,var(--g600),var(--g500));display:flex;align-items:center;justify-content:center}
        .ms-logo-txt{font-size:17px;font-weight:800;color:#fff;letter-spacing:-.3px}
        .ms-logo-txt span{color:var(--g200)}
        .ms-top-right{margin-left:auto;display:flex;align-items:center;gap:9px}
        .ms-back{display:flex;align-items:center;gap:7px;padding:7px 14px;border-radius:99px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.75);font-size:13px;font-weight:600;text-decoration:none;font-family:'Sora';transition:all .18s}
        .ms-back:hover{background:rgba(255,255,255,.15)}
        .ms-av-btn{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:5px 14px 5px 5px}
        .ms-av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--g600),var(--g500));color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}
        .ms-av-nm{font-size:13px;font-weight:600;color:rgba(255,255,255,.85)}

        /* LAYOUT */
        .ms-layout{max-width:1060px;margin:0 auto;padding:26px 24px;display:grid;grid-template-columns:220px 1fr;gap:22px;align-items:start}

        /* NAV */
        .ms-nav{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);padding:10px;box-shadow:var(--s1);position:sticky;top:80px}
        .ms-nav-sec{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.7px;color:var(--ink3);padding:8px 12px 5px}
        .ms-ni{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--r-sm);font-size:13px;font-weight:500;color:var(--ink2);cursor:pointer;transition:all .17s;border:none;background:none;width:100%;text-align:left;font-family:'Sora'}
        .ms-ni svg{opacity:.6;flex-shrink:0}
        .ms-ni:hover{background:var(--g50);color:var(--g800)}
        .ms-ni:hover svg{opacity:1}
        .ms-ni.on{background:var(--g100);color:var(--g800);font-weight:700}
        .ms-ni.on svg{opacity:1}
        .ms-ni.danger{color:var(--red)}
        .ms-ni.danger:hover{background:var(--red-bg)}
        .ms-ni.danger.on{background:var(--red-bg);color:var(--red)}
        .ms-nd{height:1px;background:var(--border);margin:8px 0}

        /* PANEL */
        .ms-panel{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);overflow:hidden;box-shadow:var(--s1);animation:fadeUp .28s ease both}
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .ms-panel-hd{padding:22px 26px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:14px}
        .ms-hd-ico{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--g50);color:var(--g800);flex-shrink:0}
        .ms-hd-ico.red{background:var(--red-bg);color:var(--red)}
        .ms-panel-title{font-size:17px;font-weight:800;color:var(--ink)}
        .ms-panel-sub{font-size:12px;color:var(--ink3);margin-top:2px}
        .ms-panel-body{padding:26px;display:flex;flex-direction:column;gap:22px}
        .ms-panel-foot{padding:14px 26px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:10px;background:var(--surface)}

        /* SHOP CARD */
        .ms-shop-card{display:flex;align-items:center;gap:18px;padding:18px 20px;background:var(--g50);border-radius:var(--r-lg);border:1.5px solid var(--g200)}
        .ms-shop-av{width:64px;height:64px;border-radius:16px;background:linear-gradient(135deg,var(--g800),var(--g500));color:#fff;font-size:26px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;position:relative}
        .ms-shop-av-edit{position:absolute;bottom:-4px;right:-4px;width:22px;height:22px;border-radius:50%;background:var(--g800);color:#fff;display:flex;align-items:center;justify-content:center;border:2px solid var(--card);cursor:pointer}
        .ms-shop-name{font-size:15px;font-weight:700;color:var(--ink)}
        .ms-shop-city{font-size:12px;color:var(--ink3)}
        .ms-open-tag{display:inline-flex;align-items:center;gap:5px;margin-top:6px;background:var(--g100);color:var(--g800);padding:3px 10px;border-radius:99px;font-size:11px;font-weight:700}
        .ms-open-dot{width:6px;height:6px;border-radius:50%;background:#22c55e}

        /* FORM */
        .ms-slbl{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--ink3);padding-bottom:10px;border-bottom:1px solid var(--border)}
        .ms-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .ms-field{display:flex;flex-direction:column;gap:6px}
        .ms-field label{font-size:11px;font-weight:700;color:var(--ink2);text-transform:uppercase;letter-spacing:.4px}
        .ms-wrap{position:relative;display:flex;align-items:center}
        .ms-ico{position:absolute;left:12px;color:var(--ink3);pointer-events:none}
        .ms-ico-r{position:absolute;right:12px;color:var(--ink3);cursor:pointer;transition:color .15s}
        .ms-ico-r:hover{color:var(--ink)}
        .ms-field input,.ms-field select,.ms-field textarea{width:100%;padding:10px 13px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface);font-size:13.5px;font-family:'Sora';color:var(--ink);outline:none;transition:border-color .2s,box-shadow .2s;resize:none}
        .ms-field input.il,.ms-field select.il{padding-left:38px}
        .ms-field input.ir{padding-right:38px}
        .ms-field input:focus,.ms-field select:focus,.ms-field textarea:focus{border-color:var(--g700);box-shadow:0 0 0 3px rgba(12,88,39,.1)}
        .ms-field input::placeholder,.ms-field textarea::placeholder{color:var(--ink4)}
        .ms-hint{font-size:11px;color:var(--ink3);margin-top:3px}

        /* COUNTER */
        .ms-counter{display:flex;align-items:center;gap:10px}
        .ms-cnt-btn{width:32px;height:32px;border-radius:8px;border:1.5px solid var(--border);background:var(--surface);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--ink2);transition:all .18s;flex-shrink:0}
        .ms-cnt-btn:hover{background:var(--g50);border-color:var(--g200);color:var(--g800)}
        .ms-cnt-val{font-size:15px;font-weight:800;color:var(--ink);min-width:40px;text-align:center;font-family:'JetBrains Mono'}

        /* SCHEDULE */
        .ms-sched-row{display:grid;grid-template-columns:90px 1fr auto auto auto;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid var(--border)}
        .ms-sched-row:last-child{border-bottom:none}
        .ms-sched-day{font-size:13px;font-weight:600;color:var(--ink2)}
        .ms-sched-time{display:flex;align-items:center;gap:7px;font-size:13px;color:var(--ink3)}
        .ms-sched-time input{padding:7px 10px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface);font-size:12.5px;font-family:'Sora';color:var(--ink);outline:none;width:85px;transition:border-color .2s}
        .ms-sched-time input:focus{border-color:var(--g700)}
        .ms-sched-time input:disabled{opacity:.4;cursor:not-allowed}
        .ms-closed-tag{font-size:11px;font-weight:700;color:var(--ink3);padding:4px 10px;background:var(--surface);border:1px solid var(--border);border-radius:6px}

        /* TOGGLE */
        .ms-tgl-row{display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-bottom:1px solid var(--border);gap:16px}
        .ms-tgl-row:last-child{border-bottom:none;padding-bottom:0}
        .ms-tgl-info p{font-size:13.5px;font-weight:600;color:var(--ink)}
        .ms-tgl-info span{font-size:12px;color:var(--ink3);margin-top:2px;display:block;line-height:1.4}
        .ms-tgl{width:44px;height:24px;border-radius:99px;position:relative;cursor:pointer;border:none;transition:background .22s;flex-shrink:0}
        .ms-tgl.on{background:var(--g800)}
        .ms-tgl.off{background:var(--border)}
        .ms-tgl-knob{position:absolute;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .22s;box-shadow:0 1px 4px rgba(0,0,0,.2)}
        .ms-tgl.on .ms-tgl-knob{transform:translateX(23px)}
        .ms-tgl.off .ms-tgl-knob{transform:translateX(3px)}

        /* PAYMENT CARDS */
        .ms-pay-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
        .ms-pay-card{padding:16px 14px;border-radius:var(--r-lg);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;transition:all .18s;text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px}
        .ms-pay-card:hover{border-color:var(--g200);background:var(--g50)}
        .ms-pay-card.on{border-color:var(--g800);background:var(--g50)}
        .ms-pay-ico{width:44px;height:44px;border-radius:12px;background:var(--card);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:20px}
        .ms-pay-name{font-size:13px;font-weight:700;color:var(--ink2)}
        .ms-pay-card.on .ms-pay-name{color:var(--g800)}

        /* DELIVERY ZONE */
        .ms-zone-row{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:var(--surface);border-radius:var(--r-sm);border:1.5px solid var(--border);gap:12px}
        .ms-zone-lbl{font-size:13px;font-weight:600;color:var(--ink);flex:1}

        /* PASSWORD STRENGTH */
        .ms-str-bar{height:4px;background:var(--border);border-radius:99px;overflow:hidden;margin-top:7px}
        .ms-str-fill{height:100%;border-radius:99px;transition:width .3s,background .3s}
        .ms-str-lbl{font-size:11px;font-weight:600;margin-top:4px}

        /* LANG */
        .ms-lang-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
        .ms-lang-card{padding:16px;border-radius:var(--r-lg);border:1.5px solid var(--border);background:var(--surface);cursor:pointer;transition:all .18s;display:flex;align-items:center;gap:12px}
        .ms-lang-card:hover{border-color:var(--g200);background:var(--g50)}
        .ms-lang-card.on{border-color:var(--g800);background:var(--g50)}
        .ms-lang-flag{width:38px;height:38px;border-radius:10px;background:var(--card);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}
        .ms-lang-name{font-size:14px;font-weight:700;color:var(--ink)}
        .ms-lang-card.on .ms-lang-name{color:var(--g800)}
        .ms-lang-sub{font-size:11.5px;color:var(--ink3);margin-top:1px}

        /* SESSION */
        .ms-session{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface)}
        .ms-session-ico{width:34px;height:34px;border-radius:9px;background:var(--card);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;color:var(--ink2);flex-shrink:0}
        .ms-curr-tag{font-size:10.5px;font-weight:700;background:var(--g100);color:var(--g800);padding:3px 10px;border-radius:99px}
        .ms-rev-btn{font-size:12px;font-weight:600;color:var(--red);background:none;border:none;cursor:pointer;font-family:'Sora';padding:4px 8px;border-radius:6px;transition:background .15s}
        .ms-rev-btn:hover{background:var(--red-bg)}

        /* DANGER */
        .ms-danger-block{border:1.5px solid var(--red-border);border-radius:var(--r-lg);padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
        .ms-danger-block+.ms-danger-block{margin-top:14px}
        .ms-danger-ico{width:38px;height:38px;border-radius:10px;background:var(--red-bg);display:flex;align-items:center;justify-content:center;color:var(--red);flex-shrink:0}
        .ms-danger-title{font-size:13.5px;font-weight:700;color:var(--red);margin-bottom:4px}
        .ms-danger-desc{font-size:12.5px;color:var(--ink2);line-height:1.55}
        .ms-danger-btn{padding:9px 16px;border-radius:var(--r-sm);background:var(--red-bg);color:var(--red);border:1.5px solid var(--red-border);font-size:12.5px;font-weight:700;font-family:'Sora';cursor:pointer;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;gap:6px;transition:all .18s}
        .ms-danger-btn:hover{background:var(--red);color:#fff;border-color:var(--red)}

        /* BUTTONS */
        .ms-btn-cancel{padding:10px 20px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--card);font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer;font-family:'Sora';transition:all .18s}
        .ms-btn-cancel:hover{background:var(--surface)}
        .ms-btn-save{padding:10px 22px;border-radius:var(--r-sm);border:none;background:var(--g800);color:#fff;font-size:13px;font-weight:700;font-family:'Sora';cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:background .18s}
        .ms-btn-save:hover{background:var(--g700)}
        .ms-btn-save.saved{background:#16a34a;pointer-events:none}
        .ms-btn-save:disabled{background:var(--border);color:var(--ink3);cursor:not-allowed}
        .ms-error{font-size:12px;color:var(--red);display:flex;align-items:center;gap:5px;margin-top:2px}

        /* MODAL */
        .ms-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:400;display:flex;align-items:center;justify-content:center;padding:20px}
        .ms-modal{background:var(--card);border-radius:var(--r-xl);width:100%;max-width:420px;box-shadow:var(--s2);animation:popIn .22s ease;overflow:hidden}
        @keyframes popIn{from{opacity:0;transform:scale(.96) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
        .ms-modal-top{padding:28px 24px 18px;text-align:center}
        .ms-modal-ico{width:54px;height:54px;border-radius:15px;background:var(--red-bg);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;color:var(--red)}
        .ms-modal-title{font-size:17px;font-weight:800;color:var(--ink);margin-bottom:6px}
        .ms-modal-sub{font-size:13px;color:var(--ink3);line-height:1.6}
        .ms-modal-body{padding:0 24px 18px;display:flex;flex-direction:column;gap:11px}
        .ms-modal-warn{background:var(--red-bg);border:1px solid var(--red-border);border-radius:var(--r-sm);padding:12px 14px;font-size:12.5px;color:var(--red);line-height:1.55}
        .ms-modal-ft{display:flex;gap:10px;padding:0 24px 24px}
        .ms-modal-cancel{flex:1;padding:11px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface);font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer;font-family:'Sora'}
        .ms-modal-delete{flex:2;padding:11px;border-radius:var(--r-sm);border:none;background:var(--red);color:#fff;font-size:13px;font-weight:700;cursor:pointer;font-family:'Sora';display:flex;align-items:center;justify-content:center;gap:7px;transition:background .18s}
        .ms-modal-delete:hover{background:#991b1b}
        .ms-modal-delete:disabled{background:var(--border);color:var(--ink3);cursor:not-allowed}

        /* INFO BOX */
        .ms-info-box{background:var(--g50);border:1.5px solid var(--g200);border-radius:var(--r-md);padding:14px 16px;display:flex;align-items:center;gap:12px}
        .ms-info-box-ico{width:36px;height:36px;border-radius:10px;background:var(--g100);display:flex;align-items:center;justify-content:center;color:var(--g800);flex-shrink:0}

        @media(max-width:900px){.ms-layout{grid-template-columns:1fr}.ms-nav{position:static;display:flex;flex-wrap:wrap;gap:4px;padding:10px}.ms-nav-sec,.ms-nd{display:none}}
        @media(max-width:600px){.ms-layout{padding:14px 16px}.ms-row{grid-template-columns:1fr}.ms-pay-grid{grid-template-columns:1fr 1fr}.ms-sched-row{grid-template-columns:80px 1fr auto}}
      `}</style>

      {/* TOPBAR */}
      <header className="ms-top">
        <Link href="/" className="ms-logo">
          <div className="ms-logo-mark"><MdStorefront size={18} color="#fff"/></div>
          <span className="ms-logo-txt">Ghila<span>Delivery</span></span>
        </Link>
        <div className="ms-top-right">
          <Link href="/magasin/accueil" className="ms-back">
            <MdStorefront size={14}/> Tableau de bord
          </Link>
          <div className="ms-av-btn">
            <div className="ms-av">{shopName.charAt(0).toUpperCase()}</div>
            <span className="ms-av-nm">{shopName}</span>
          </div>
        </div>
      </header>

      {/* LAYOUT */}
      <div className="ms-layout">

        {/* NAV */}
        <nav className="ms-nav">
          <p className="ms-nav-sec">Paramètres</p>
          {SECTIONS.map((s, i) => (
            <div key={s.id}>
              {i === SECTIONS.length - 1 && <div className="ms-nd"/>}
              <button
                className={`ms-ni ${section===s.id?"on":""} ${s.id==="danger"?"danger":""}`}
                onClick={() => setSection(s.id)}
              >
                {s.icon}<span>{s.label}</span>
              </button>
            </div>
          ))}
        </nav>

        {/* ══ PROFIL ══ */}
        {section === "profile" && (
          <div className="ms-panel">
            <div className="ms-panel-hd">
              <div className="ms-hd-ico"><MdStorefront size={18}/></div>
              <div>
                <p className="ms-panel-title">Profil du magasin</p>
                <p className="ms-panel-sub">Informations visibles par les clients sur l'application.</p>
              </div>
            </div>
            <div className="ms-panel-body">

              {/* Shop card */}
              <div className="ms-shop-card">
                <div className="ms-shop-av">
                  {profile.shop_name.charAt(0).toUpperCase()}
                  <div className="ms-shop-av-edit"><FiCamera size={11}/></div>
                </div>
                <div>
                  <p className="ms-shop-name">{profile.shop_name}</p>
                  <p className="ms-shop-city">{profile.category} · {profile.city}</p>
                  <div className="ms-open-tag"><div className="ms-open-dot"/>Ouvert maintenant</div>
                </div>
              </div>

              {/* Identité */}
              <div>
                <p className="ms-slbl">Informations du magasin</p>
                <div className="ms-row" style={{ marginTop:14 }}>
                  <div className="ms-field">
                    <label>Nom du magasin</label>
                    <input type="text" value={profile.shop_name} onChange={e => setProfile(p=>({...p, shop_name:e.target.value}))} placeholder="Nom affiché aux clients"/>
                  </div>
                  <div className="ms-field">
                    <label>Catégorie</label>
                    <select value={profile.category} onChange={e => setProfile(p=>({...p, category:e.target.value}))}>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="ms-field" style={{ marginTop:14 }}>
                  <label>Description (visible sur votre page)</label>
                  <textarea rows={3} value={profile.description} onChange={e => setProfile(p=>({...p, description:e.target.value}))} placeholder="Décrivez votre magasin en quelques mots…"/>
                </div>
              </div>

              {/* Responsable */}
              <div>
                <p className="ms-slbl">Responsable</p>
                <div className="ms-row" style={{ marginTop:14 }}>
                  <div className="ms-field">
                    <label>Nom du responsable</label>
                    <input type="text" value={profile.owner_name} onChange={e => setProfile(p=>({...p, owner_name:e.target.value}))}/>
                  </div>
                  <div className="ms-field">
                    <label>Téléphone</label>
                    <div className="ms-wrap">
                      <FiPhone size={14} className="ms-ico"/>
                      <input type="tel" className="il" value={profile.phone} onChange={e => setProfile(p=>({...p, phone:e.target.value}))} placeholder="+212 5XX XX XX XX"/>
                    </div>
                  </div>
                </div>
                <div className="ms-field" style={{ marginTop:14 }}>
                  <label>Adresse e-mail</label>
                  <div className="ms-wrap">
                    <FiMail size={14} className="ms-ico"/>
                    <input type="email" className="il" value={profile.email} onChange={e => setProfile(p=>({...p, email:e.target.value}))}/>
                  </div>
                </div>
              </div>

              {/* Adresse */}
              <div>
                <p className="ms-slbl">Adresse du magasin</p>
                <div className="ms-field" style={{ marginTop:14 }}>
                  <label>Adresse complète</label>
                  <div className="ms-wrap">
                    <FiMapPin size={14} className="ms-ico"/>
                    <input type="text" className="il" value={profile.address} onChange={e => setProfile(p=>({...p, address:e.target.value}))} placeholder="Rue, quartier…"/>
                  </div>
                </div>
                <div className="ms-field" style={{ marginTop:14, maxWidth:260 }}>
                  <label>Ville</label>
                  <select value={profile.city} onChange={e => setProfile(p=>({...p, city:e.target.value}))}>
                    {MOROCCAN_CITIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>

            </div>
            <div className="ms-panel-foot">
              <button className="ms-btn-cancel">Annuler</button>
              <button className={`ms-btn-save ${profileSaved?"saved":""}`} onClick={() => saveFn(setProfileSaved)}>
                {profileSaved ? <><FiCheck size={14}/>Enregistré</> : "Enregistrer"}
              </button>
            </div>
          </div>
        )}

        {/* ══ HORAIRES ══ */}
        {section === "schedule" && (
          <div className="ms-panel">
            <div className="ms-panel-hd">
              <div className="ms-hd-ico"><MdOutlineSchedule size={18}/></div>
              <div>
                <p className="ms-panel-title">Horaires d'ouverture</p>
                <p className="ms-panel-sub">Définissez vos jours et heures de service.</p>
              </div>
            </div>
            <div className="ms-panel-body">
              <div>
                <p className="ms-slbl">Planning hebdomadaire</p>
                <div style={{ marginTop:14 }}>
                  {schedule.map((day, i) => (
                    <div key={day.day} className="ms-sched-row">
                      <p className="ms-sched-day">{day.day}</p>
                      <div className="ms-sched-time">
                        <input type="time" value={day.from} disabled={!day.open} onChange={e => updateSchedule(i,"from",e.target.value)}/>
                        <span style={{ color:"var(--ink4)" }}>→</span>
                        <input type="time" value={day.to} disabled={!day.open} onChange={e => updateSchedule(i,"to",e.target.value)}/>
                      </div>
                      {!day.open && <span className="ms-closed-tag">Fermé</span>}
                      <button
                        className={`ms-tgl ${day.open?"on":"off"}`}
                        onClick={() => toggleScheduleDay(i)}
                        style={{ marginLeft:"auto" }}
                      >
                        <div className="ms-tgl-knob"/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="ms-panel-foot">
              <button className="ms-btn-cancel">Réinitialiser</button>
              <button className={`ms-btn-save ${schedSaved?"saved":""}`} onClick={() => saveFn(setSchedSaved)}>
                {schedSaved ? <><FiCheck size={14}/>Enregistré</> : "Sauvegarder"}
              </button>
            </div>
          </div>
        )}

        {/* ══ LIVRAISON ══ */}
        {section === "delivery" && (
          <div className="ms-panel">
            <div className="ms-panel-hd">
              <div className="ms-hd-ico"><MdOutlineDeliveryDining size={18}/></div>
              <div>
                <p className="ms-panel-title">Paramètres de livraison</p>
                <p className="ms-panel-sub">Frais de livraison, commande minimum et temps de préparation.</p>
              </div>
            </div>
            <div className="ms-panel-body">

              {/* Zones */}
              <div>
                <p className="ms-slbl">Zones et frais de livraison</p>
                <div style={{ display:"flex", flexDirection:"column", gap:9, marginTop:14 }}>
                  {deliveryZones.map((zone, i) => (
                    <div key={i} className="ms-zone-row">
                      <p className="ms-zone-lbl">{zone.label}</p>
                      <div className="ms-counter">
                        <button className="ms-cnt-btn" onClick={() => setDeliveryZones(z => z.map((v,j) => j===i ? {...v, fee:Math.max(0,v.fee-5)} : v))}><FiMinus size={12}/></button>
                        <span className="ms-cnt-val">{zone.fee} MAD</span>
                        <button className="ms-cnt-btn" onClick={() => setDeliveryZones(z => z.map((v,j) => j===i ? {...v, fee:v.fee+5} : v))}><FiPlus size={12}/></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Commande min */}
              <div>
                <p className="ms-slbl">Commande minimum</p>
                <div style={{ marginTop:14, display:"flex", alignItems:"center", gap:14 }}>
                  <div className="ms-counter">
                    <button className="ms-cnt-btn" onClick={() => setMinOrder(v => Math.max(0, v-10))}><FiMinus size={12}/></button>
                    <span className="ms-cnt-val">{minOrder} MAD</span>
                    <button className="ms-cnt-btn" onClick={() => setMinOrder(v => v+10)}><FiPlus size={12}/></button>
                  </div>
                  <p className="ms-hint">Les clients ne peuvent pas commander en dessous de ce montant.</p>
                </div>
              </div>

              {/* Temps de prépa */}
              <div>
                <p className="ms-slbl">Temps de préparation estimé</p>
                <div style={{ marginTop:14, display:"flex", alignItems:"center", gap:14 }}>
                  <div className="ms-counter">
                    <button className="ms-cnt-btn" onClick={() => setProfile(p => ({...p, prep_time:Math.max(5,p.prep_time-5)}))}><FiMinus size={12}/></button>
                    <span className="ms-cnt-val">{profile.prep_time} min</span>
                    <button className="ms-cnt-btn" onClick={() => setProfile(p => ({...p, prep_time:p.prep_time+5}))}><FiPlus size={12}/></button>
                  </div>
                  <p className="ms-hint">Affiché aux clients lors de la commande.</p>
                </div>
              </div>

              {/* Livraison gratuite */}
              <div>
                <p className="ms-slbl">Livraison gratuite</p>
                <div style={{ marginTop:14 }}>
                  <div className="ms-tgl-row">
                    <div className="ms-tgl-info">
                      <p>Activer la livraison gratuite</p>
                      <span>Offrez la livraison à partir d'un certain montant.</span>
                    </div>
                    <button className={`ms-tgl ${freeDelivery?"on":"off"}`} onClick={() => setFreeDelivery(v=>!v)}>
                      <div className="ms-tgl-knob"/>
                    </button>
                  </div>
                  {freeDelivery && (
                    <div style={{ marginTop:12, display:"flex", alignItems:"center", gap:14 }}>
                      <div className="ms-counter">
                        <button className="ms-cnt-btn" onClick={() => setFreeAbove(v => Math.max(50,v-25))}><FiMinus size={12}/></button>
                        <span className="ms-cnt-val">{freeAbove} MAD</span>
                        <button className="ms-cnt-btn" onClick={() => setFreeAbove(v => v+25)}><FiPlus size={12}/></button>
                      </div>
                      <p className="ms-hint">Livraison gratuite à partir de ce montant.</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
            <div className="ms-panel-foot">
              <button className="ms-btn-cancel">Annuler</button>
              <button className={`ms-btn-save ${delivSaved?"saved":""}`} onClick={() => saveFn(setDelivSaved)}>
                {delivSaved ? <><FiCheck size={14}/>Enregistré</> : "Enregistrer"}
              </button>
            </div>
          </div>
        )}

        {/* ══ PAIEMENTS ══ */}
        {section === "payment" && (
          <div className="ms-panel">
            <div className="ms-panel-hd">
              <div className="ms-hd-ico"><MdOutlinePayment size={18}/></div>
              <div>
                <p className="ms-panel-title">Modes de paiement</p>
                <p className="ms-panel-sub">Choisissez les modes de paiement acceptés.</p>
              </div>
            </div>
            <div className="ms-panel-body">

              <div>
                <p className="ms-slbl">Paiements acceptés</p>
                <div className="ms-pay-grid" style={{ marginTop:14 }}>
                  {([
                    { key:"carte",   label:"Carte bancaire", icon:"💳" },
                    { key:"especes", label:"Espèces",        icon:"💵" },
                    { key:"cmi",     label:"CMI Maroc",      icon:"🇲🇦" },
                  ] as { key: keyof typeof payments; label: string; icon: string }[]).map(p => (
                    <div
                      key={p.key}
                      className={`ms-pay-card ${payments[p.key]?"on":""}`}
                      onClick={() => setPayments(prev => ({...prev, [p.key]:!prev[p.key]}))}
                    >
                      <div className="ms-pay-ico">{p.icon}</div>
                      <p className="ms-pay-name">{p.label}</p>
                      {payments[p.key] && <FiCheck size={14} color="var(--g800)"/>}
                    </div>
                  ))}
                </div>
              </div>

              <div className="ms-info-box">
                <div className="ms-info-box-ico"><TbCoin size={18}/></div>
                <div>
                  <p style={{ fontSize:13.5, fontWeight:700, color:"var(--g800)" }}>Devise unique : MAD</p>
                  <p style={{ fontSize:12, color:"var(--ink3)", marginTop:2 }}>Tous les paiements sont en Dirham marocain (د.م.) — non modifiable.</p>
                </div>
              </div>

            </div>
            <div className="ms-panel-foot">
              <button className={`ms-btn-save ${paySaved?"saved":""}`} onClick={() => saveFn(setPaySaved)}>
                {paySaved ? <><FiCheck size={14}/>Enregistré</> : "Enregistrer"}
              </button>
            </div>
          </div>
        )}

        {/* ══ SÉCURITÉ ══ */}
        {section === "security" && (
          <div className="ms-panel">
            <div className="ms-panel-hd">
              <div className="ms-hd-ico"><FiLock size={18}/></div>
              <div>
                <p className="ms-panel-title">Sécurité du compte</p>
                <p className="ms-panel-sub">Mot de passe et sessions actives.</p>
              </div>
            </div>
            <div className="ms-panel-body">

              <div>
                <p className="ms-slbl">Changer le mot de passe</p>
                <div style={{ display:"flex", flexDirection:"column", gap:14, marginTop:14 }}>
                  <div className="ms-field">
                    <label>Mot de passe actuel</label>
                    <div className="ms-wrap">
                      <input type={showC?"text":"password"} className="ir" placeholder="Mot de passe actuel" value={currentPwd} onChange={e=>setCurrentPwd(e.target.value)}/>
                      <span className="ms-ico-r" onClick={()=>setShowC(s=>!s)}>{showC?<FiEyeOff size={15}/>:<FiEye size={15}/>}</span>
                    </div>
                  </div>
                  <div className="ms-field">
                    <label>Nouveau mot de passe</label>
                    <div className="ms-wrap">
                      <input type={showN?"text":"password"} className="ir" placeholder="Minimum 8 caractères" value={newPwd} onChange={e=>setNewPwd(e.target.value)}/>
                      <span className="ms-ico-r" onClick={()=>setShowN(s=>!s)}>{showN?<FiEyeOff size={15}/>:<FiEye size={15}/>}</span>
                    </div>
                    {strength && (
                      <>
                        <div className="ms-str-bar"><div className="ms-str-fill" style={{width:`${strength.pct}%`,background:strength.color}}/></div>
                        <span className="ms-str-lbl" style={{color:strength.color}}>{strength.label}</span>
                      </>
                    )}
                  </div>
                  <div className="ms-field">
                    <label>Confirmer le nouveau mot de passe</label>
                    <div className="ms-wrap">
                      <input type={showK?"text":"password"} className="ir" placeholder="Répétez le mot de passe" value={confirmPwd} onChange={e=>setConfirmPwd(e.target.value)}/>
                      <span className="ms-ico-r" onClick={()=>setShowK(s=>!s)}>{showK?<FiEyeOff size={15}/>:<FiEye size={15}/>}</span>
                    </div>
                  </div>
                  {pwdError && <p className="ms-error"><FiAlertTriangle size={13}/>{pwdError}</p>}
                </div>
              </div>

              <div>
                <p className="ms-slbl">Sessions actives</p>
                <div style={{ display:"flex", flexDirection:"column", gap:10, marginTop:14 }}>
                  {[
                    { device:"Chrome — Windows 11",  loc:"Agadir, Maroc", time:"Maintenant", current:true  },
                    { device:"Safari — iPhone 15",   loc:"Agadir, Maroc", time:"Il y a 2h",  current:false },
                  ].map((s, i) => (
                    <div key={i} className="ms-session">
                      <div style={{ display:"flex", gap:11, alignItems:"center" }}>
                        <div className="ms-session-ico">
                          {s.current ? <FiGlobe size={15}/> : <FiSmartphone size={15}/>}
                        </div>
                        <div>
                          <p style={{ fontSize:13, fontWeight:600, color:"var(--ink)" }}>{s.device}</p>
                          <p style={{ fontSize:11.5, color:"var(--ink3)", marginTop:1 }}>{s.loc} · {s.time}</p>
                        </div>
                      </div>
                      {s.current
                        ? <span className="ms-curr-tag">Session actuelle</span>
                        : <button className="ms-rev-btn">Révoquer</button>
                      }
                    </div>
                  ))}
                </div>
              </div>

            </div>
            <div className="ms-panel-foot">
              <button className="ms-btn-cancel" onClick={() => {setCurrentPwd("");setNewPwd("");setConfirmPwd("");setPwdError("");}}>Annuler</button>
              <button className={`ms-btn-save ${pwdSaved?"saved":""}`} onClick={savePassword} disabled={!currentPwd||!newPwd||!confirmPwd}>
                {pwdSaved ? <><FiCheck size={14}/>Mis à jour</> : "Mettre à jour"}
              </button>
            </div>
          </div>
        )}

        {/* ══ NOTIFICATIONS ══ */}
        {section === "notifications" && (
          <div className="ms-panel">
            <div className="ms-panel-hd">
              <div className="ms-hd-ico"><MdNotifications size={18}/></div>
              <div>
                <p className="ms-panel-title">Notifications</p>
                <p className="ms-panel-sub">Gérez les alertes reçues pour votre magasin.</p>
              </div>
            </div>
            <div className="ms-panel-body">
              <div>
                <p className="ms-slbl">Alertes commandes</p>
                <div style={{ marginTop:14 }}>
                  {([
                    { key:"new_orders",    label:"Nouvelles commandes",    desc:"Alerte sonore et visuelle dès qu'une commande arrive sur votre tableau de bord." },
                    { key:"order_updates", label:"Mises à jour de statut", desc:"Notifications sur les changements de statut (livreur assigné, commande récupérée…)" },
                    { key:"daily_report",  label:"Rapport quotidien",      desc:"Résumé journalier de votre chiffre d'affaires et du nombre de commandes." },
                  ] as {key:keyof NotifPrefs;label:string;desc:string}[]).map(item => (
                    <div key={item.key} className="ms-tgl-row">
                      <div className="ms-tgl-info"><p>{item.label}</p><span>{item.desc}</span></div>
                      <button className={`ms-tgl ${notifs[item.key]?"on":"off"}`} onClick={()=>setNotifs(n=>({...n,[item.key]:!n[item.key]}))}>
                        <div className="ms-tgl-knob"/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="ms-slbl">Canaux</p>
                <div style={{ marginTop:14 }}>
                  {([
                    { key:"email_notifs", label:"E-mail",  desc:"Alertes envoyées à votre adresse e-mail professionnelle." },
                    { key:"sms",          label:"SMS",     desc:"Messages SMS via Maroc Telecom, Orange ou Inwi." },
                  ] as {key:keyof NotifPrefs;label:string;desc:string}[]).map(item => (
                    <div key={item.key} className="ms-tgl-row">
                      <div className="ms-tgl-info"><p>{item.label}</p><span>{item.desc}</span></div>
                      <button className={`ms-tgl ${notifs[item.key]?"on":"off"}`} onClick={()=>setNotifs(n=>({...n,[item.key]:!n[item.key]}))}>
                        <div className="ms-tgl-knob"/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="ms-panel-foot">
              <button className={`ms-btn-save ${notifSaved?"saved":""}`} onClick={()=>saveFn(setNotifSaved)}>
                {notifSaved ? <><FiCheck size={14}/>Enregistré</> : "Sauvegarder"}
              </button>
            </div>
          </div>
        )}

        {/* ══ LANGUE ══ */}
        {section === "language" && (
          <div className="ms-panel">
            <div className="ms-panel-hd">
              <div className="ms-hd-ico"><MdLanguage size={18}/></div>
              <div>
                <p className="ms-panel-title">Langue</p>
                <p className="ms-panel-sub">Interface du tableau de bord magasin.</p>
              </div>
            </div>
            <div className="ms-panel-body">
              <div>
                <p className="ms-slbl">Langue d'affichage</p>
                <div className="ms-lang-grid" style={{ marginTop:14 }}>
                  {[
                    { code:"fr", name:"Français",  sub:"Interface principale", flag:"🇫🇷" },
                    { code:"ar", name:"العربية",   sub:"اللغة العربية",        flag:"🇲🇦" },
                  ].map(l => (
                    <div key={l.code} className={`ms-lang-card ${lang===l.code?"on":""}`} onClick={()=>setLang(l.code)}>
                      <div className="ms-lang-flag">{l.flag}</div>
                      <div>
                        <p className="ms-lang-name">{l.name}</p>
                        <p className="ms-lang-sub">{l.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ms-info-box">
                <div className="ms-info-box-ico"><TbCoin size={18}/></div>
                <div>
                  <p style={{ fontSize:13.5, fontWeight:700, color:"var(--g800)" }}>MAD — Dirham marocain (د.م.)</p>
                  <p style={{ fontSize:12, color:"var(--ink3)", marginTop:2 }}>Devise unique, application disponible uniquement au Maroc.</p>
                </div>
              </div>
            </div>
            <div className="ms-panel-foot">
              <button className={`ms-btn-save ${langSaved?"saved":""}`} onClick={()=>saveFn(setLangSaved)}>
                {langSaved ? <><FiCheck size={14}/>Appliqué</> : "Appliquer"}
              </button>
            </div>
          </div>
        )}

        {/* ══ DANGER ══ */}
        {section === "danger" && (
          <div className="ms-panel">
            <div className="ms-panel-hd">
              <div className="ms-hd-ico red"><FiShield size={18}/></div>
              <div>
                <p className="ms-panel-title">Zone de danger</p>
                <p className="ms-panel-sub">Actions irréversibles — procédez avec prudence.</p>
              </div>
            </div>
            <div className="ms-panel-body">
              <div className="ms-danger-block">
                <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                  <div className="ms-danger-ico"><FiLogOut size={17}/></div>
                  <div>
                    <p className="ms-danger-title">Se déconnecter de tous les appareils</p>
                    <p className="ms-danger-desc">Toutes vos sessions actives seront fermées. Vous devrez vous reconnecter sur chaque appareil.</p>
                  </div>
                </div>
                <button className="ms-danger-btn" onClick={()=>{localStorage.clear();window.location.href="/magasin/login";}}>
                  <FiLogOut size={13}/> Déconnecter partout
                </button>
              </div>
              <div className="ms-danger-block">
                <div style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                  <div className="ms-danger-ico"><MdDeleteForever size={17}/></div>
                  <div>
                    <p className="ms-danger-title">Supprimer définitivement le compte</p>
                    <p className="ms-danger-desc">Votre magasin, historique, catalogue et données seront supprimés de façon permanente et irréversible.</p>
                  </div>
                </div>
                <button className="ms-danger-btn" onClick={()=>setShowDeleteModal(true)}>
                  <MdDeleteForever size={14}/> Supprimer le compte
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <div className="ms-overlay" onClick={()=>{setShowDeleteModal(false);setDeleteConfirm("");}}>
          <div className="ms-modal" onClick={e=>e.stopPropagation()}>
            <div className="ms-modal-top">
              <div className="ms-modal-ico"><MdDeleteForever size={28}/></div>
              <p className="ms-modal-title">Supprimer le compte magasin</p>
              <p className="ms-modal-sub">Cette action est définitive. Tout votre catalogue, historique et données seront effacés.</p>
            </div>
            <div className="ms-modal-body">
              <div className="ms-modal-warn">
                <FiAlertTriangle size={13} style={{marginRight:6,verticalAlign:"middle"}}/>
                Votre catalogue produits, historique commandes et données financières seront perdus définitivement.
              </div>
              <div className="ms-field">
                <label>Confirmez en saisissant <strong>SUPPRIMER</strong></label>
                <input type="text" placeholder="SUPPRIMER" value={deleteConfirm} onChange={e=>setDeleteConfirm(e.target.value)}/>
              </div>
            </div>
            <div className="ms-modal-ft">
              <button className="ms-modal-cancel" onClick={()=>{setShowDeleteModal(false);setDeleteConfirm("");}}>Annuler</button>
              <button className="ms-modal-delete" disabled={deleteConfirm!=="SUPPRIMER"}>
                <MdDeleteForever size={16}/> Supprimer définitivement
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}