"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FiPackage, FiBell, FiSettings, FiLogOut, FiClock,
  FiCheckCircle, FiXCircle, FiAlertCircle, FiTrendingUp,
  FiStar, FiX, FiCheck, FiEye, FiPrinter,
  FiChevronRight, FiAlertTriangle, FiDollarSign,
  FiShoppingBag,
} from "react-icons/fi";
import {
  MdStorefront, MdOutlineAssignmentTurnedIn, MdDeliveryDining,
  MdOutlineRestaurantMenu, MdAccessTime, MdOutlineLocalOffer,
  MdOutlinePause, MdOutlinePlayArrow, MdRestaurant,
} from "react-icons/md";
import { TbCoin, TbChartBar, TbReceipt } from "react-icons/tb";

// ─── Types ────────────────────────────────────────────────────────────────────

type OrderStatus = "nouveau" | "préparation" | "prêt" | "annulé";

interface StoreOrder {
  id:           string;
  client_name:  string;
  client_phone: string;
  items:        { name: string; qty: number; price: number }[];
  total:        number;
  status:       OrderStatus;
  payment:      "carte" | "espèces" | "cmi";
  created_at:   string;
  note?:        string;
  delivery_fee: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_ORDERS: StoreOrder[] = [
  {
    id: "CMD-3021",
    client_name: "Fatima Zahra",
    client_phone: "+212 6 61 23 45 67",
    items: [
      { name: "Pizza Margherita", qty: 1, price: 75 },
      { name: "Coca-Cola 33cl",   qty: 2, price: 14 },
    ],
    total: 103,
    status: "nouveau",
    payment: "carte",
    created_at: "Il y a 1 min",
    delivery_fee: 15,
  },
  {
    id: "CMD-3020",
    client_name: "Youssef Ben.",
    client_phone: "+212 6 77 34 56 78",
    items: [
      { name: "Burger Classic",  qty: 2, price: 65 },
      { name: "Frites maison",   qty: 2, price: 22 },
      { name: "Jus d'orange",    qty: 1, price: 18 },
    ],
    total: 192,
    status: "préparation",
    payment: "espèces",
    created_at: "Il y a 7 min",
    note: "Sans oignons sur les burgers svp",
    delivery_fee: 15,
  },
  {
    id: "CMD-3019",
    client_name: "Khadija Alami",
    client_phone: "+212 6 55 12 34 90",
    items: [
      { name: "Tajine poulet",   qty: 1, price: 90 },
      { name: "Salade fraîche",  qty: 1, price: 28 },
    ],
    total: 118,
    status: "prêt",
    payment: "cmi",
    created_at: "Il y a 14 min",
    delivery_fee: 12,
  },
  {
    id: "CMD-3018",
    client_name: "Amine Tahiri",
    client_phone: "+212 6 88 90 12 34",
    items: [
      { name: "Msemen × 6",      qty: 1, price: 24 },
      { name: "Thé à la menthe", qty: 2, price: 16 },
    ],
    total: 56,
    status: "annulé",
    payment: "carte",
    created_at: "Il y a 22 min",
    delivery_fee: 10,
  },
];

const STATUS_CFG: Record<OrderStatus, { label: string; color: string; bg: string; border: string; icon: React.ReactNode }> = {
  nouveau:     { label:"Nouvelle",    color:"#1d4ed8", bg:"#eff6ff", border:"#93c5fd", icon:<FiBell size={12}/> },
  préparation: { label:"En cours",   color:"#92400e", bg:"#fffbeb", border:"#fcd34d", icon:<MdAccessTime size={12}/> },
  prêt:        { label:"Prête",      color:"#065f46", bg:"#d1fae5", border:"#6ee7b7", icon:<FiCheckCircle size={12}/> },
  annulé:      { label:"Annulée",    color:"#b91c1c", bg:"#fee2e2", border:"#fca5a5", icon:<FiXCircle size={12}/> },
};

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  nouveau:     "préparation",
  préparation: "prêt",
};

const NEXT_LABEL: Partial<Record<OrderStatus, string>> = {
  nouveau:     "Commencer la préparation",
  préparation: "Marquer comme prête",
};

function fmt(p: number) { return p.toFixed(2).replace(".", ",") + " MAD"; }

// ─── Component ────────────────────────────────────────────────────────────────

export default function MagasinAccueil() {
  const [shopName,   setShopName]   = useState("Pizza Roma");
  const [orders,     setOrders]     = useState<StoreOrder[]>(MOCK_ORDERS);
  const [selected,   setSelected]   = useState<StoreOrder | null>(null);
  const [tab,        setTab]        = useState<"actif" | "historique">("actif");
  const [isOpen,     setIsOpen]     = useState(true);
  const [filterSt,   setFilterSt]   = useState<"all" | OrderStatus>("all");
  const [confirmModal, setConfirmModal] = useState<{ order: StoreOrder; next: OrderStatus } | null>(null);
  const [cancelModal,  setCancelModal]  = useState<StoreOrder | null>(null);

  useEffect(() => {
    setShopName(localStorage.getItem("shopName") || "Pizza Roma");
  }, []);

  const activeOrders  = orders.filter(o => o.status !== "annulé" && o.status !== "prêt");
  const historyOrders = orders.filter(o => o.status === "prêt"   || o.status === "annulé");

  const displayOrders = (tab === "actif" ? activeOrders : historyOrders)
    .filter(o => filterSt === "all" || o.status === filterSt);

  const todayRevenue  = orders.filter(o => o.status !== "annulé").reduce((s, o) => s + o.total, 0);
  const avgPrep       = 12; // mock

  const advanceStatus = (order: StoreOrder) => {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    setConfirmModal({ order, next });
  };

  const confirmAdvance = () => {
    if (!confirmModal) return;
    setOrders(prev => prev.map(o =>
      o.id === confirmModal.order.id ? { ...o, status: confirmModal.next } : o
    ));
    if (selected?.id === confirmModal.order.id) {
      setSelected(prev => prev ? { ...prev, status: confirmModal.next } : null);
    }
    setConfirmModal(null);
  };

  const confirmCancel = () => {
    if (!cancelModal) return;
    setOrders(prev => prev.map(o =>
      o.id === cancelModal.id ? { ...o, status: "annulé" } : o
    ));
    if (selected?.id === cancelModal.id) setSelected(null);
    setCancelModal(null);
  };

  const paymentLabel: Record<string, string> = { carte:"Carte bancaire", espèces:"Espèces", cmi:"CMI" };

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
          --emerald:#065f46;--emerald-bg:#d1fae5;--emerald-border:#6ee7b7;
          --r-sm:10px;--r-md:14px;--r-lg:20px;--r-xl:26px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 16px rgba(0,0,0,.04);
          --s2:0 8px 36px rgba(0,0,0,.1),0 2px 8px rgba(0,0,0,.05);
          --s-g:0 8px 32px rgba(12,88,39,.15);
        }
        body{font-family:'Sora',sans-serif;background:var(--surface);color:var(--ink);-webkit-font-smoothing:antialiased}

        /* ── TOPBAR ── */
        .mg-top{background:var(--g900);height:62px;display:flex;align-items:center;padding:0 24px;gap:16px;position:sticky;top:0;z-index:300;border-bottom:1px solid rgba(255,255,255,.06)}
        .mg-logo{display:flex;align-items:center;gap:9px;text-decoration:none;flex-shrink:0}
        .mg-logo-mark{width:34px;height:34px;border-radius:9px;background:linear-gradient(135deg,var(--g600),var(--g500));display:flex;align-items:center;justify-content:center}
        .mg-logo-txt{font-size:17px;font-weight:800;color:#fff;letter-spacing:-.3px}
        .mg-logo-txt span{color:var(--g200)}
        .mg-shop-pill{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:5px 14px 5px 7px;margin-left:8px}
        .mg-shop-ico{width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,var(--g600),var(--g500));display:flex;align-items:center;justify-content:center}
        .mg-shop-name{font-size:13px;font-weight:600;color:rgba(255,255,255,.85)}
        .mg-top-center{flex:1;display:flex;justify-content:center}
        .mg-status-toggle{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:6px 16px;cursor:pointer;transition:all .2s}
        .mg-status-toggle:hover{background:rgba(255,255,255,.13)}
        .mg-status-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
        .mg-status-dot.open{background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.25)}
        .mg-status-dot.closed{background:#ef4444;box-shadow:0 0 0 3px rgba(239,68,68,.25)}
        .mg-status-txt{font-size:13px;font-weight:600;color:rgba(255,255,255,.85)}
        .mg-top-right{margin-left:auto;display:flex;align-items:center;gap:8px}
        .mg-ib{width:36px;height:36px;border-radius:9px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;cursor:pointer;color:rgba(255,255,255,.65);position:relative;transition:all .18s;text-decoration:none}
        .mg-ib:hover{background:rgba(255,255,255,.15)}
        .mg-nbdg{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:#ef4444;color:#fff;font-size:8px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid var(--g900)}
        .mg-av-btn{display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:5px 14px 5px 5px;text-decoration:none}
        .mg-av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--g600),var(--g500));color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}
        .mg-av-name{font-size:13px;font-weight:600;color:rgba(255,255,255,.8)}

        /* ── CLOSED BANNER ── */
        .mg-closed-banner{background:#7f1d1d;border-bottom:1px solid #991b1b;padding:10px 24px;display:flex;align-items:center;justify-content:center;gap:10px;color:#fca5a5;font-size:13px;font-weight:600;animation:slideDown .3s ease}
        @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}

        /* ── LAYOUT ── */
        .mg-layout{max-width:1360px;margin:0 auto;padding:22px 24px;display:grid;grid-template-columns:1fr 420px;gap:22px;align-items:start}

        /* ── LEFT ── */
        .mg-left{display:flex;flex-direction:column;gap:20px}

        /* STATS */
        .mg-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
        .mg-stat{background:var(--card);border-radius:var(--r-lg);padding:18px 20px;border:1px solid var(--border);transition:all .2s;animation:fadeUp .35s ease both}
        .mg-stat:nth-child(1){animation-delay:.04s}
        .mg-stat:nth-child(2){animation-delay:.08s}
        .mg-stat:nth-child(3){animation-delay:.12s}
        .mg-stat:nth-child(4){animation-delay:.16s}
        .mg-stat:hover{border-color:var(--g200);box-shadow:var(--s1)}
        .mg-stat-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
        .mg-stat-ico{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .mg-stat-badge{font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:6px;display:flex;align-items:center;gap:3px}
        .mg-stat-val{font-size:24px;font-weight:800;color:var(--ink);letter-spacing:-.5px;line-height:1}
        .mg-stat-lbl{font-size:12px;color:var(--ink3);margin-top:4px}

        /* ORDERS PANEL */
        .mg-panel{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);overflow:hidden;box-shadow:var(--s1);animation:fadeUp .32s ease .2s both}
        .mg-panel-hd{padding:18px 22px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:14px;flex-wrap:wrap}
        .mg-panel-title{font-size:16px;font-weight:800;color:var(--ink)}
        .mg-panel-sub{font-size:11.5px;color:var(--ink3);margin-top:1px}
        .mg-tabs{display:flex;background:var(--surface);border-radius:9px;padding:3px;margin-left:auto}
        .mg-tab{padding:6px 14px;border-radius:7px;font-size:12.5px;font-weight:600;cursor:pointer;transition:all .18s;border:none;background:none;color:var(--ink3);font-family:'Sora'}
        .mg-tab.on{background:#fff;color:var(--g800);box-shadow:var(--s1)}
        .mg-filters{display:flex;gap:7px;padding:14px 22px;border-bottom:1px solid var(--border);overflow-x:auto;-ms-overflow-style:none;scrollbar-width:none}
        .mg-filters::-webkit-scrollbar{display:none}
        .mg-filter{padding:6px 13px;border-radius:99px;font-size:12px;font-weight:600;cursor:pointer;border:1.5px solid var(--border);background:var(--card);color:var(--ink3);white-space:nowrap;transition:all .18s;font-family:'Sora'}
        .mg-filter:hover{border-color:var(--g200);color:var(--g800)}
        .mg-filter.on{background:var(--g800);border-color:var(--g800);color:#fff}

        /* ORDER ROWS */
        .mg-order{display:grid;grid-template-columns:1fr auto;gap:14px;align-items:center;padding:16px 22px;border-bottom:1px solid var(--border);cursor:pointer;transition:all .18s;position:relative}
        .mg-order:last-child{border-bottom:none}
        .mg-order:hover{background:var(--surface)}
        .mg-order.sel{background:var(--g50);border-left:3px solid var(--g700)}
        .mg-order.pulse-new{animation:pulseNew 2.2s ease infinite}
        @keyframes pulseNew{0%,100%{box-shadow:inset 3px 0 0 var(--blue),0 0 0 0 rgba(29,78,216,0)}50%{box-shadow:inset 3px 0 0 var(--blue),0 0 0 4px rgba(29,78,216,.08)}}
        .mg-order-id{font-size:10px;font-weight:700;font-family:'JetBrains Mono';color:var(--ink3);letter-spacing:.4px;margin-bottom:3px}
        .mg-order-client{font-size:14px;font-weight:700;color:var(--ink);margin-bottom:2px}
        .mg-order-items{font-size:12px;color:var(--ink3);margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:320px}
        .mg-order-meta{display:flex;gap:7px;flex-wrap:wrap}
        .mg-chip{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:600;padding:3px 8px;border-radius:6px;background:var(--surface);color:var(--ink3);border:1px solid var(--border)}
        .mg-order-right{display:flex;flex-direction:column;align-items:flex-end;gap:5px}
        .mg-order-amount{font-size:16px;font-weight:800;color:var(--ink);font-family:'JetBrains Mono'}
        .mg-order-st{font-size:11px;font-weight:700;padding:3px 9px;border-radius:6px;display:flex;align-items:center;gap:4px}
        .mg-order-time{font-size:11px;color:var(--ink4);display:flex;align-items:center;gap:3px}

        /* EMPTY */
        .mg-empty{padding:50px 22px;text-align:center}
        .mg-empty-ico{width:54px;height:54px;border-radius:14px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;color:var(--ink3)}

        /* ── RIGHT ── */
        .mg-right{position:sticky;top:84px;display:flex;flex-direction:column;gap:18px}

        /* DETAIL */
        .mg-detail{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);overflow:hidden;box-shadow:var(--s1);animation:fadeUp .3s ease}
        .mg-detail-hd{padding:18px 20px 14px;border-bottom:1px solid var(--border)}
        .mg-detail-oid{font-size:10px;font-weight:700;font-family:'JetBrains Mono';color:var(--ink3);letter-spacing:.5px;margin-bottom:5px}
        .mg-detail-client{font-size:16px;font-weight:800;color:var(--ink)}
        .mg-detail-sub{font-size:12px;color:var(--ink3);margin-top:2px}
        .mg-detail-body{padding:18px 20px;display:flex;flex-direction:column;gap:16px}
        .mg-sec-lbl{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--ink3);padding-bottom:8px;border-bottom:1px solid var(--border)}

        /* Items list */
        .mg-items{display:flex;flex-direction:column;gap:7px;margin-top:10px}
        .mg-item-row{display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:var(--surface);border-radius:var(--r-sm);border:1px solid var(--border)}
        .mg-item-left{display:flex;align-items:center;gap:9px}
        .mg-item-qty{width:24px;height:24px;border-radius:6px;background:var(--g100);color:var(--g800);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-family:'JetBrains Mono'}
        .mg-item-name{font-size:13px;font-weight:600;color:var(--ink)}
        .mg-item-price{font-size:13px;font-weight:700;color:var(--ink);font-family:'JetBrains Mono'}
        .mg-order-note{background:var(--amber-bg);border:1px solid var(--amber-border);border-radius:var(--r-sm);padding:10px 13px;font-size:12.5px;color:var(--amber);line-height:1.55;display:flex;gap:8px}
        .mg-total-row{display:flex;justify-content:space-between;padding:10px 12px;border-radius:var(--r-sm);background:var(--g50);border:1px solid var(--g200)}
        .mg-total-label{font-size:13px;font-weight:700;color:var(--g800)}
        .mg-total-val{font-size:15px;font-weight:800;color:var(--g800);font-family:'JetBrains Mono'}
        .mg-payment-row{display:flex;justify-content:space-between;font-size:12.5px;color:var(--ink3);padding:0 2px}

        /* Meta grid */
        .mg-meta-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:10px}
        .mg-meta-card{padding:12px 14px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border)}
        .mg-meta-lbl{font-size:10px;color:var(--ink3);font-weight:600;margin-bottom:3px}
        .mg-meta-val{font-size:14px;font-weight:800;color:var(--ink)}
        .mg-meta-val.green{color:var(--g800)}

        /* Actions */
        .mg-actions{display:flex;flex-direction:column;gap:9px;padding:0 20px 20px}
        .mg-btn-primary{width:100%;padding:12px;border-radius:var(--r-md);background:var(--g800);color:#fff;border:none;font-size:13.5px;font-weight:700;font-family:'Sora';cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:all .2s}
        .mg-btn-primary:hover{background:var(--g700);transform:translateY(-1px);box-shadow:var(--s-g)}
        .mg-btn-secondary{width:100%;padding:10px;border-radius:var(--r-md);border:1.5px solid var(--border);background:var(--card);font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer;font-family:'Sora';display:flex;align-items:center;justify-content:center;gap:7px;transition:all .18s}
        .mg-btn-secondary:hover{background:var(--surface)}
        .mg-btn-danger{width:100%;padding:10px;border-radius:var(--r-md);background:none;border:none;font-size:13px;font-weight:600;color:var(--red);cursor:pointer;font-family:'Sora';transition:all .18s}
        .mg-btn-danger:hover{background:var(--red-bg)}
        .mg-btn-done{display:flex;align-items:center;gap:8px;padding:14px 20px;background:var(--emerald-bg);border:1.5px solid var(--emerald-border);border-radius:var(--r-md);color:var(--emerald);font-size:13px;font-weight:700}

        /* No selection */
        .mg-no-sel{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);padding:44px 22px;text-align:center;box-shadow:var(--s1)}
        .mg-no-sel-ico{width:60px;height:60px;border-radius:16px;background:var(--g50);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;color:var(--g800)}

        /* Quick stats right */
        .mg-quick{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);padding:18px 20px;box-shadow:var(--s1)}
        .mg-quick-title{font-size:13px;font-weight:700;color:var(--ink);margin-bottom:14px;display:flex;align-items:center;gap:7px}
        .mg-quick-row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:13px}
        .mg-quick-row:last-child{border-bottom:none}
        .mg-quick-lbl{color:var(--ink3)}
        .mg-quick-val{font-weight:800;color:var(--ink);font-family:'JetBrains Mono'}
        .mg-quick-val.green{color:var(--g800)}

        /* CONFIRM MODAL */
        .mg-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:500;display:flex;align-items:center;justify-content:center;padding:20px}
        .mg-modal{background:var(--card);border-radius:var(--r-xl);width:100%;max-width:400px;box-shadow:var(--s2);animation:popIn .22s ease;overflow:hidden}
        @keyframes popIn{from{opacity:0;transform:scale(.95) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
        .mg-modal-top{padding:26px 22px 16px;text-align:center}
        .mg-modal-ico{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;margin:0 auto 14px}
        .mg-modal-title{font-size:16px;font-weight:800;color:var(--ink);margin-bottom:6px}
        .mg-modal-sub{font-size:13px;color:var(--ink3);line-height:1.6}
        .mg-modal-body{padding:0 22px 16px;display:flex;flex-direction:column;gap:8px}
        .mg-modal-info{background:var(--surface);border-radius:var(--r-sm);padding:11px 14px;font-size:13px;color:var(--ink2);border:1px solid var(--border)}
        .mg-modal-ft{display:flex;gap:10px;padding:0 22px 22px}
        .mg-modal-cancel{flex:1;padding:11px;border-radius:var(--r-sm);border:1.5px solid var(--border);background:var(--surface);font-size:13px;font-weight:600;color:var(--ink2);cursor:pointer;font-family:'Sora'}
        .mg-modal-confirm{flex:2;padding:11px;border-radius:var(--r-sm);border:none;background:var(--g800);color:#fff;font-size:13px;font-weight:700;cursor:pointer;font-family:'Sora';display:flex;align-items:center;justify-content:center;gap:7px;transition:background .18s}
        .mg-modal-confirm:hover{background:var(--g700)}
        .mg-modal-confirm.red{background:var(--red)}
        .mg-modal-confirm.red:hover{background:#991b1b}

        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}

        @media(max-width:1100px){.mg-layout{grid-template-columns:1fr}.mg-right{position:static}}
        @media(max-width:760px){.mg-layout{padding:14px 16px}.mg-stats{grid-template-columns:1fr 1fr}}
        @media(max-width:480px){.mg-stats{grid-template-columns:1fr 1fr}.mg-top{padding:0 14px}}
      `}</style>

      {/* ── TOPBAR ── */}
      <header className="mg-top">
        <Link href="/" className="mg-logo">
          <div className="mg-logo-mark"><MdStorefront size={18} color="#fff"/></div>
          <span className="mg-logo-txt">Ghila<span>Delivery</span></span>
        </Link>

        <div className="mg-shop-pill">
          <div className="mg-shop-ico"><MdRestaurant size={14} color="#fff"/></div>
          <span className="mg-shop-name">{shopName}</span>
        </div>

        <div className="mg-top-center">
          <div className="mg-status-toggle" onClick={() => setIsOpen(o => !o)}>
            <div className={`mg-status-dot ${isOpen ? "open" : "closed"}`}/>
            <span className="mg-status-txt">
              {isOpen ? "Ouvert · Accepte des commandes" : "Fermé · Commandes suspendues"}
            </span>
            {isOpen ? <MdOutlinePause size={14} color="rgba(255,255,255,.6)"/> : <MdOutlinePlayArrow size={14} color="rgba(255,255,255,.6)"/>}
          </div>
        </div>

        <div className="mg-top-right">
          <button className="mg-ib">
            <FiBell size={15}/>
            <span className="mg-nbdg">3</span>
          </button>
          <Link href="/magasin/settings" className="mg-ib">
            <FiSettings size={15}/>
          </Link>
          <Link href="/magasin/settings" className="mg-av-btn">
            <div className="mg-av">{shopName.charAt(0).toUpperCase()}</div>
            <span className="mg-av-name">{shopName}</span>
          </Link>
        </div>
      </header>

      {/* Closed banner */}
      {!isOpen && (
        <div className="mg-closed-banner">
          <FiAlertCircle size={15}/>
          Votre magasin est <strong>fermé</strong>. Aucune nouvelle commande ne sera acceptée. Cliquez sur le statut pour rouvrir.
        </div>
      )}

      {/* ── LAYOUT ── */}
      <div className="mg-layout">

        {/* ── LEFT ── */}
        <div className="mg-left">

          {/* STATS */}
          <div className="mg-stats">
            {[
              { ico:<TbCoin size={18}/>,                  bg:"#d9f7e8", col:"#0c5827", val:fmt(todayRevenue), lbl:"Chiffre d'affaires", badge:"+8%", badgeBg:"#d9f7e8", badgeCol:"#0c5827" },
              { ico:<MdOutlineAssignmentTurnedIn size={18}/>, bg:"#dbeafe", col:"#1d4ed8", val:String(orders.filter(o=>o.status!=="annulé").length), lbl:"Commandes today", badge:"+3",   badgeBg:"#dbeafe", badgeCol:"#1d4ed8" },
              { ico:<MdAccessTime size={18}/>,             bg:"#fffbeb", col:"#d97706", val:`${avgPrep} min`,  lbl:"Temps prépa moyen", badge:"stable",                                    badgeBg:"#f3f4f6", badgeCol:"#6b7280" },
              { ico:<FiStar size={18}/>,                   bg:"#fce7f3", col:"#9d174d", val:"4.8",             lbl:"Note clients",      badge:"↑ 0.1",                                     badgeBg:"#fce7f3", badgeCol:"#9d174d" },
            ].map((s, i) => (
              <div key={i} className="mg-stat">
                <div className="mg-stat-top">
                  <div className="mg-stat-ico" style={{ background:s.bg, color:s.col }}>{s.ico}</div>
                  <span className="mg-stat-badge" style={{ background:s.badgeBg, color:s.badgeCol }}>
                    <FiTrendingUp size={9}/>{s.badge}
                  </span>
                </div>
                <p className="mg-stat-val">{s.val}</p>
                <p className="mg-stat-lbl">{s.lbl}</p>
              </div>
            ))}
          </div>

          {/* ORDERS PANEL */}
          <div className="mg-panel">
            <div className="mg-panel-hd">
              <div>
                <p className="mg-panel-title">Commandes</p>
                <p className="mg-panel-sub">
                  {activeOrders.length} commande{activeOrders.length !== 1 ? "s" : ""} active{activeOrders.length !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="mg-tabs" style={{ marginLeft:"auto" }}>
                <button className={`mg-tab ${tab==="actif"?"on":""}`} onClick={() => setTab("actif")}>
                  Actives {activeOrders.length > 0 && `(${activeOrders.length})`}
                </button>
                <button className={`mg-tab ${tab==="historique"?"on":""}`} onClick={() => setTab("historique")}>
                  Historique
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="mg-filters">
              <button className={`mg-filter ${filterSt==="all"?"on":""}`} onClick={() => setFilterSt("all")}>Toutes</button>
              {(["nouveau","préparation","prêt","annulé"] as OrderStatus[]).map(s => (
                <button key={s} className={`mg-filter ${filterSt===s?"on":""}`} onClick={() => setFilterSt(s)}>
                  {STATUS_CFG[s].label}
                </button>
              ))}
            </div>

            {/* Orders list */}
            {displayOrders.length === 0 ? (
              <div className="mg-empty">
                <div className="mg-empty-ico"><FiPackage size={24}/></div>
                <p style={{ fontSize:15, fontWeight:700, color:"var(--ink)", marginBottom:5 }}>
                  {tab==="actif" ? "Aucune commande active" : "Aucune commande dans l'historique"}
                </p>
                <p style={{ fontSize:13, color:"var(--ink3)" }}>
                  {tab==="actif" ? "Les nouvelles commandes apparaîtront ici en temps réel." : "Vos commandes terminées seront listées ici."}
                </p>
              </div>
            ) : (
              <div>
                {displayOrders.map(order => {
                  const sc = STATUS_CFG[order.status];
                  const isSel = selected?.id === order.id;
                  const isNew = order.status === "nouveau";
                  const itemsPreview = order.items.map(i => `${i.qty}× ${i.name}`).join(", ");
                  return (
                    <div
                      key={order.id}
                      className={`mg-order ${isSel?"sel":""} ${isNew?"pulse-new":""}`}
                      onClick={() => setSelected(order)}
                    >
                      <div style={{ minWidth:0 }}>
                        <p className="mg-order-id">#{order.id}</p>
                        <p className="mg-order-client">{order.client_name}</p>
                        <p className="mg-order-items">{itemsPreview}</p>
                        <div className="mg-order-meta">
                          <span className="mg-chip"><FiClock size={9}/> {order.created_at}</span>
                          <span className="mg-chip"><FiPackage size={9}/> {order.items.length} article{order.items.length>1?"s":""}</span>
                          <span className="mg-chip">{paymentLabel[order.payment]}</span>
                          {order.note && <span className="mg-chip" style={{ color:"var(--amber)", background:"var(--amber-bg)", borderColor:"var(--amber-border)" }}><FiAlertTriangle size={9}/> Note</span>}
                        </div>
                      </div>
                      <div className="mg-order-right">
                        <p className="mg-order-amount">{fmt(order.total)}</p>
                        <span className="mg-order-st" style={{ background:sc.bg, color:sc.color, border:`1px solid ${sc.border}` }}>
                          {sc.icon} {sc.label}
                        </span>
                        <span className="mg-order-time"><FiClock size={9}/> {order.created_at}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* ── RIGHT ── */}
        <div className="mg-right">

          {!selected ? (
            <div className="mg-no-sel">
              <div className="mg-no-sel-ico"><MdOutlineRestaurantMenu size={28}/></div>
              <p style={{ fontSize:16, fontWeight:800, color:"var(--ink)", marginBottom:6 }}>Sélectionnez une commande</p>
              <p style={{ fontSize:13, color:"var(--ink3)", lineHeight:1.65 }}>
                Cliquez sur une commande pour voir ses détails, gérer sa préparation et avancer son statut.
              </p>
            </div>
          ) : (
            <div className="mg-detail">
              {/* Header */}
              <div className="mg-detail-hd">
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div>
                    <p className="mg-detail-oid">COMMANDE #{selected.id}</p>
                    <p className="mg-detail-client">{selected.client_name}</p>
                    <p className="mg-detail-sub">{selected.created_at} · {paymentLabel[selected.payment]}</p>
                  </div>
                  <button onClick={() => setSelected(null)} style={{ width:28,height:28,borderRadius:7,background:"var(--surface)",border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",color:"var(--ink3)" }}>
                    <FiX size={13}/>
                  </button>
                </div>
                <div style={{ marginTop:10 }}>
                  <span style={{ fontSize:11.5, fontWeight:700, padding:"4px 11px", borderRadius:7, background:STATUS_CFG[selected.status].bg, color:STATUS_CFG[selected.status].color, border:`1px solid ${STATUS_CFG[selected.status].border}`, display:"inline-flex", alignItems:"center", gap:5 }}>
                    {STATUS_CFG[selected.status].icon} {STATUS_CFG[selected.status].label}
                  </span>
                </div>
              </div>

              <div className="mg-detail-body">

                {/* Items */}
                <div>
                  <p className="mg-sec-lbl">Articles commandés</p>
                  <div className="mg-items">
                    {selected.items.map((item, i) => (
                      <div key={i} className="mg-item-row">
                        <div className="mg-item-left">
                          <div className="mg-item-qty">{item.qty}</div>
                          <p className="mg-item-name">{item.name}</p>
                        </div>
                        <p className="mg-item-price">{fmt(item.price * item.qty)}</p>
                      </div>
                    ))}
                    {selected.note && (
                      <div className="mg-order-note">
                        <FiAlertTriangle size={14} style={{ flexShrink:0, marginTop:1 }}/>
                        <span><strong>Note client :</strong> {selected.note}</span>
                      </div>
                    )}
                    <div className="mg-total-row">
                      <span className="mg-total-label">Total commande</span>
                      <span className="mg-total-val">{fmt(selected.total)}</span>
                    </div>
                    <div className="mg-payment-row">
                      <span>Frais de livraison</span>
                      <span style={{ fontWeight:600, color:"var(--ink2)" }}>{fmt(selected.delivery_fee)}</span>
                    </div>
                    <div className="mg-payment-row">
                      <span>Mode de paiement</span>
                      <span style={{ fontWeight:600, color:"var(--ink2)" }}>{paymentLabel[selected.payment]}</span>
                    </div>
                  </div>
                </div>

                {/* Métriques */}
                <div>
                  <p className="mg-sec-lbl">Informations</p>
                  <div className="mg-meta-grid">
                    <div className="mg-meta-card">
                      <p className="mg-meta-lbl"><FiClock size={9} style={{ marginRight:3 }}/>Reçue</p>
                      <p className="mg-meta-val">{selected.created_at}</p>
                    </div>
                    <div className="mg-meta-card">
                      <p className="mg-meta-lbl"><FiPackage size={9} style={{ marginRight:3 }}/>Articles</p>
                      <p className="mg-meta-val">{selected.items.length} article{selected.items.length>1?"s":""}</p>
                    </div>
                    <div className="mg-meta-card">
                      <p className="mg-meta-lbl"><TbCoin size={9} style={{ marginRight:3 }}/>Votre part</p>
                      <p className="mg-meta-val green">{fmt(selected.total - selected.delivery_fee)}</p>
                    </div>
                    <div className="mg-meta-card">
                      <p className="mg-meta-lbl"><MdDeliveryDining size={9} style={{ marginRight:3 }}/>Livraison</p>
                      <p className="mg-meta-val">{fmt(selected.delivery_fee)}</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Actions */}
              {selected.status !== "prêt" && selected.status !== "annulé" ? (
                <div className="mg-actions">
                  {NEXT_STATUS[selected.status] && (
                    <button className="mg-btn-primary" onClick={() => advanceStatus(selected)}>
                      <FiCheck size={15}/>
                      {NEXT_LABEL[selected.status]}
                    </button>
                  )}
                  <button className="mg-btn-secondary">
                    <FiPrinter size={14}/> Imprimer le ticket
                  </button>
                  {selected.status === "nouveau" && (
                    <button className="mg-btn-danger" onClick={() => setCancelModal(selected)}>
                      Refuser la commande
                    </button>
                  )}
                </div>
              ) : selected.status === "prêt" ? (
                <div style={{ padding:"0 20px 20px" }}>
                  <div className="mg-btn-done">
                    <FiCheckCircle size={18}/>
                    <div>
                      <p style={{ fontSize:13.5, fontWeight:700 }}>Commande prête</p>
                      <p style={{ fontSize:11.5, opacity:.75, marginTop:2 }}>En attente du livreur GhilaDelivery</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ padding:"0 20px 20px" }}>
                  <div style={{ background:"var(--red-bg)", border:"1.5px solid var(--red-border)", borderRadius:"var(--r-md)", padding:"12px 16px", display:"flex", alignItems:"center", gap:10 }}>
                    <FiXCircle size={18} color="var(--red)"/>
                    <p style={{ fontSize:13, fontWeight:700, color:"var(--red)" }}>Commande annulée</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quick summary */}
          <div className="mg-quick">
            <p className="mg-quick-title"><TbChartBar size={16} color="var(--g800)"/> Résumé du jour</p>
            {[
              { lbl:"Commandes reçues",   val:String(orders.length),                                                    green:false },
              { lbl:"Commandes livrées",  val:String(historyOrders.filter(o=>o.status==="prêt").length),                green:false },
              { lbl:"Commandes annulées", val:String(orders.filter(o=>o.status==="annulé").length),                     green:false },
              { lbl:"CA aujourd'hui",     val:fmt(todayRevenue),                                                        green:true  },
              { lbl:"Votre part nette",   val:fmt(todayRevenue - orders.reduce((s,o)=>s+o.delivery_fee,0)),             green:true  },
            ].map((r, i) => (
              <div key={i} className="mg-quick-row">
                <span className="mg-quick-lbl">{r.lbl}</span>
                <span className={`mg-quick-val ${r.green?"green":""}`}>{r.val}</span>
              </div>
            ))}
          </div>

          {/* Logout */}
          <button
            onClick={() => { localStorage.clear(); window.location.href = "/magasin/login"; }}
            style={{ width:"100%", padding:11, borderRadius:"var(--r-md)", background:"none", border:"1.5px solid var(--border)", color:"var(--ink3)", fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'Sora'", display:"flex", alignItems:"center", justifyContent:"center", gap:8, transition:"all .18s" }}
            onMouseEnter={e => { const b = e.currentTarget; b.style.background="var(--red-bg)"; b.style.borderColor="var(--red-border)"; b.style.color="var(--red)"; }}
            onMouseLeave={e => { const b = e.currentTarget; b.style.background="none"; b.style.borderColor="var(--border)"; b.style.color="var(--ink3)"; }}
          >
            <FiLogOut size={14}/> Se déconnecter
          </button>

        </div>
      </div>

      {/* ── CONFIRM MODAL ── */}
      {confirmModal && (
        <div className="mg-overlay" onClick={() => setConfirmModal(null)}>
          <div className="mg-modal" onClick={e => e.stopPropagation()}>
            <div className="mg-modal-top">
              <div className="mg-modal-ico" style={{ background: confirmModal.next==="prêt" ? "var(--emerald-bg)" : "var(--amber-bg)", color: confirmModal.next==="prêt" ? "var(--emerald)" : "var(--amber)" }}>
                {confirmModal.next === "prêt" ? <FiCheckCircle size={24}/> : <MdRestaurant size={24}/>}
              </div>
              <p className="mg-modal-title">
                {confirmModal.next === "préparation" && "Commencer la préparation ?"}
                {confirmModal.next === "prêt"        && "Marquer comme prête ?"}
              </p>
              <p className="mg-modal-sub">
                {confirmModal.next === "préparation" && "La commande passera en statut 'En cours'. Le client sera notifié."}
                {confirmModal.next === "prêt"        && "La commande est prête. Un livreur GhilaDelivery sera assigné."}
              </p>
            </div>
            <div className="mg-modal-body">
              <div className="mg-modal-info">
                <strong>{confirmModal.order.client_name}</strong> · {confirmModal.order.items.length} article{confirmModal.order.items.length>1?"s":""} · {fmt(confirmModal.order.total)}
              </div>
            </div>
            <div className="mg-modal-ft">
              <button className="mg-modal-cancel" onClick={() => setConfirmModal(null)}>Annuler</button>
              <button className="mg-modal-confirm" onClick={confirmAdvance}>
                <FiCheck size={14}/>
                {confirmModal.next === "prêt" ? "Confirmer — Prête" : "Commencer"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── CANCEL MODAL ── */}
      {cancelModal && (
        <div className="mg-overlay" onClick={() => setCancelModal(null)}>
          <div className="mg-modal" onClick={e => e.stopPropagation()}>
            <div className="mg-modal-top">
              <div className="mg-modal-ico" style={{ background:"var(--red-bg)", color:"var(--red)" }}>
                <FiXCircle size={24}/>
              </div>
              <p className="mg-modal-title">Refuser la commande ?</p>
              <p className="mg-modal-sub">Le client sera notifié de l'annulation. Cette action est irréversible.</p>
            </div>
            <div className="mg-modal-body">
              <div className="mg-modal-info">
                <strong>{cancelModal.client_name}</strong> · {fmt(cancelModal.total)}
              </div>
            </div>
            <div className="mg-modal-ft">
              <button className="mg-modal-cancel" onClick={() => setCancelModal(null)}>Retour</button>
              <button className="mg-modal-confirm red" onClick={confirmCancel}>
                <FiXCircle size={14}/> Refuser la commande
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}