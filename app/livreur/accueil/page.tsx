"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  FiMapPin, FiPackage, FiClock, FiStar, FiTrendingUp,
  FiCheckCircle, FiAlertCircle, FiNavigation, FiPhone,
  FiLogOut, FiSettings, FiUser, FiBell, FiChevronRight,
  FiX, FiCheck, FiAlertTriangle, FiDollarSign,
} from "react-icons/fi";
import {
  MdDeliveryDining, MdOutlineRoute, MdSpeed,
  MdAccessTime, MdOutlineLocalOffer, MdOutlineAssignmentTurnedIn,
} from "react-icons/md";
import { TbRoute, TbScooter, TbCoin } from "react-icons/tb";

// ─── Types ────────────────────────────────────────────────────────────────────

type OrderStatus = "nouveau" | "accepté" | "récupéré" | "livré" | "annulé";

interface DeliveryOrder {
  id: string;
  client_name: string;
  client_phone: string;
  pickup_address: string;
  delivery_address: string;
  city: string;
  distance_km: number;
  items_count: number;
  total_amount: number;
  delivery_fee: number;
  status: OrderStatus;
  created_at: string;
  restaurant_name: string;
  estimated_minutes: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const ORDERS_MOCK: DeliveryOrder[] = [
  {
    id: "CMD-2481",
    client_name: "Fatima Zahra Alami",
    client_phone: "+212 6 61 23 45 67",
    pickup_address: "Rue Ibn Batouta, Hay Mohammadi",
    delivery_address: "12 Bd Hassan II, Appartement 4",
    city: "Agadir",
    distance_km: 2.4,
    items_count: 3,
    total_amount: 145,
    delivery_fee: 15,
    status: "nouveau",
    created_at: "Il y a 2 min",
    restaurant_name: "Pizza Roma",
    estimated_minutes: 18,
  },
  {
    id: "CMD-2480",
    client_name: "Youssef Benmoussa",
    client_phone: "+212 6 77 34 56 78",
    pickup_address: "Centre commercial Souss Massa",
    delivery_address: "Résidence Al Massira, Bloc B",
    city: "Agadir",
    distance_km: 3.8,
    items_count: 5,
    total_amount: 289,
    delivery_fee: 20,
    status: "accepté",
    created_at: "Il y a 8 min",
    restaurant_name: "Burger House",
    estimated_minutes: 25,
  },
  {
    id: "CMD-2479",
    client_name: "Khadija El Ouafi",
    client_phone: "+212 6 55 12 34 90",
    pickup_address: "Marché Central, Agadir",
    delivery_address: "Cité Dakhla, Villa 7",
    city: "Agadir",
    distance_km: 1.9,
    items_count: 2,
    total_amount: 78,
    delivery_fee: 12,
    status: "récupéré",
    created_at: "Il y a 15 min",
    restaurant_name: "GhilaMarket",
    estimated_minutes: 10,
  },
];

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bg: string; border: string }> = {
  nouveau:  { label: "Nouvelle",   color: "#1565c0", bg: "#dbeafe", border: "#93c5fd" },
  accepté:  { label: "Acceptée",   color: "#92400e", bg: "#fef3c7", border: "#fcd34d" },
  récupéré: { label: "En cours",   color: "#0c5827", bg: "#d9f7e8", border: "#9de8bb" },
  livré:    { label: "Livrée",     color: "#166534", bg: "#dcfce7", border: "#86efac" },
  annulé:   { label: "Annulée",    color: "#b91c1c", bg: "#fee2e2", border: "#fca5a5" },
};

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  nouveau:  "accepté",
  accepté:  "récupéré",
  récupéré: "livré",
};

const NEXT_LABEL: Partial<Record<OrderStatus, string>> = {
  nouveau:  "Accepter la commande",
  accepté:  "Commande récupérée",
  récupéré: "Confirmer la livraison",
};

function fmt(p: number) { return p.toFixed(2).replace(".", ",") + " MAD"; }

// ─── Component ────────────────────────────────────────────────────────────────

export default function LivreurDashboard() {
  const [livreurName, setLivreurName] = useState("Karim");
  const [online,      setOnline]      = useState(true);
  const [orders,      setOrders]      = useState<DeliveryOrder[]>(ORDERS_MOCK);
  const [selected,    setSelected]    = useState<DeliveryOrder | null>(null);
  const [tab,         setTab]         = useState<"actif" | "historique">("actif");
  const [confirmModal, setConfirmModal] = useState<{ order: DeliveryOrder; nextStatus: OrderStatus } | null>(null);

  useEffect(() => {
    setLivreurName(localStorage.getItem("livreurName") || "Karim");
  }, []);

  const activeOrders = orders.filter(o => o.status !== "livré" && o.status !== "annulé");
  const historyOrders = orders.filter(o => o.status === "livré" || o.status === "annulé");

  const todayEarnings = orders
    .filter(o => o.status === "livré")
    .reduce((s, o) => s + o.delivery_fee, 0);

  const advanceStatus = (order: DeliveryOrder) => {
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    setConfirmModal({ order, nextStatus: next });
  };

  const confirmAdvance = () => {
    if (!confirmModal) return;
    setOrders(prev => prev.map(o =>
      o.id === confirmModal.order.id ? { ...o, status: confirmModal.nextStatus } : o
    ));
    if (selected?.id === confirmModal.order.id) {
      setSelected(prev => prev ? { ...prev, status: confirmModal.nextStatus } : null);
    }
    setConfirmModal(null);
  };

  const cancelOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: "annulé" } : o));
    if (selected?.id === orderId) setSelected(null);
  };

  const displayOrders = tab === "actif" ? activeOrders : historyOrders;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=DM+Mono:wght@400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{
          --g900:#021a0b; --g800:#0c5827; --g700:#107832; --g600:#169040;
          --g500:#20b574; --g200:#9de8bb; --g100:#d9f7e8; --g50:#f0fbf4;
          --ink:#0a0f0b; --ink2:#2d3b30; --ink3:#6b8070; --ink4:#aabcb0;
          --surface:#f7f9f7; --card:#ffffff; --border:#e4ece5;
          --red:#c0392b; --red-bg:#fef2f2; --red-border:#fca5a5;
          --amber:#d97706; --amber-bg:#fffbeb; --amber-border:#fcd34d;
          --blue:#1d4ed8; --blue-bg:#eff6ff; --blue-border:#93c5fd;
          --r-sm:10px; --r-md:16px; --r-lg:22px; --r-xl:30px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 16px rgba(0,0,0,.04);
          --s2:0 8px 36px rgba(0,0,0,.1),0 2px 8px rgba(0,0,0,.06);
          --s-green:0 8px 32px rgba(12,88,39,.15);
        }
        body{font-family:'DM Sans',sans-serif;background:var(--surface);color:var(--ink);-webkit-font-smoothing:antialiased;min-height:100vh}

        /* ── TOP BAR ── */
        .lv-topbar{background:var(--g900);color:#fff;padding:0 24px;height:60px;display:flex;align-items:center;gap:16px;position:sticky;top:0;z-index:300}
        .lv-logo{display:flex;align-items:center;gap:8px;text-decoration:none;flex-shrink:0}
        .lv-logo-mark{width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,var(--g600),var(--g500));display:flex;align-items:center;justify-content:center}
        .lv-logo-text{font-size:17px;font-weight:800;color:#fff;letter-spacing:-.3px}
        .lv-logo-text span{color:var(--g200)}
        .lv-topbar-center{flex:1;display:flex;justify-content:center}
        .lv-mode-pill{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:6px 16px}
        .lv-status-dot{width:8px;height:8px;border-radius:50%;transition:background .25s;flex-shrink:0}
        .lv-status-dot.on{background:#22c55e;box-shadow:0 0 0 3px rgba(34,197,94,.25)}
        .lv-status-dot.off{background:#6b7280}
        .lv-mode-label{font-size:13px;font-weight:600;color:rgba(255,255,255,.85)}
        .lv-toggle{width:40px;height:22px;border-radius:99px;position:relative;cursor:pointer;border:none;transition:background .25s}
        .lv-toggle.on{background:var(--g500)}
        .lv-toggle.off{background:rgba(255,255,255,.2)}
        .lv-toggle-knob{position:absolute;top:2px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .25s;box-shadow:0 1px 4px rgba(0,0,0,.3)}
        .lv-toggle.on .lv-toggle-knob{transform:translateX(20px)}
        .lv-toggle.off .lv-toggle-knob{transform:translateX(2px)}
        .lv-topbar-right{display:flex;align-items:center;gap:10px}
        .lv-notif-btn{width:34px;height:34px;border-radius:9px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;cursor:pointer;color:rgba(255,255,255,.7);position:relative;transition:all .18s}
        .lv-notif-btn:hover{background:rgba(255,255,255,.15)}
        .lv-notif-badge{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:#ef4444;color:#fff;font-size:8px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid var(--g900)}
        .lv-av-btn{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:5px 14px 5px 5px;cursor:pointer;transition:all .18s}
        .lv-av-btn:hover{background:rgba(255,255,255,.15)}
        .lv-av{width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--g600),var(--g500));color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .lv-av-name{font-size:13px;font-weight:600;color:rgba(255,255,255,.85)}

        /* ── LAYOUT ── */
        .lv-layout{max-width:1320px;margin:0 auto;padding:24px 24px;display:grid;grid-template-columns:1fr 400px;gap:22px;align-items:start}

        /* ── STATS ── */
        .lv-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:22px}
        .lv-stat{background:var(--card);border-radius:var(--r-lg);padding:18px 20px;border:1px solid var(--border);transition:all .2s}
        .lv-stat:hover{border-color:var(--g200);box-shadow:var(--s1)}
        .lv-stat-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
        .lv-stat-ico{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .lv-stat-trend{font-size:11px;font-weight:700;display:flex;align-items:center;gap:3px;padding:3px 7px;border-radius:6px;background:var(--g50);color:var(--g800)}
        .lv-stat-val{font-size:26px;font-weight:800;color:var(--ink);letter-spacing:-.5px;line-height:1}
        .lv-stat-label{font-size:12px;color:var(--ink3);margin-top:4px}

        /* ── ORDERS LEFT PANEL ── */
        .lv-left{display:flex;flex-direction:column;gap:0}
        .lv-panel{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);overflow:hidden;box-shadow:var(--s1)}
        .lv-panel-hd{padding:20px 24px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
        .lv-panel-title{font-size:17px;font-weight:800;color:var(--ink)}
        .lv-panel-sub{font-size:12px;color:var(--ink3);margin-top:2px}
        .lv-tabs{display:flex;background:var(--surface);border-radius:10px;padding:3px}
        .lv-tab{padding:6px 16px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;transition:all .18s;border:none;background:none;color:var(--ink3);font-family:'DM Sans'}
        .lv-tab.on{background:#fff;color:var(--g800);box-shadow:var(--s1)}
        .lv-orders-list{display:flex;flex-direction:column}

        /* ORDER ITEM */
        .lv-order{display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center;padding:18px 24px;border-bottom:1px solid var(--border);cursor:pointer;transition:all .18s;position:relative}
        .lv-order:last-child{border-bottom:none}
        .lv-order:hover{background:var(--surface)}
        .lv-order.selected{background:var(--g50);border-left:3px solid var(--g700)}
        .lv-order-id{font-size:10.5px;font-weight:700;font-family:'DM Mono';color:var(--ink3);margin-bottom:4px;letter-spacing:.3px}
        .lv-order-client{font-size:14px;font-weight:700;color:var(--ink);margin-bottom:3px}
        .lv-order-rest{font-size:12.5px;color:var(--ink3);display:flex;align-items:center;gap:5px;margin-bottom:5px}
        .lv-order-addr{font-size:12px;color:var(--ink3);display:flex;align-items:center;gap:5px}
        .lv-order-meta{display:flex;gap:10px;margin-top:6px;flex-wrap:wrap}
        .lv-order-chip{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:600;padding:3px 9px;border-radius:6px;background:var(--surface);color:var(--ink3);border:1px solid var(--border)}
        .lv-order-right{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
        .lv-order-fee{font-size:17px;font-weight:800;color:var(--g800);font-family:'DM Sans'}
        .lv-order-fee-lbl{font-size:10px;color:var(--ink3)}
        .lv-order-status{font-size:11px;font-weight:700;padding:4px 10px;border-radius:7px}
        .lv-order-time{font-size:11px;color:var(--ink4);display:flex;align-items:center;gap:3px}

        /* PULSE animation for new orders */
        .lv-order.new-pulse{animation:pulseBorder 2s ease infinite}
        @keyframes pulseBorder{0%,100%{box-shadow:inset 3px 0 0 var(--g700),0 0 0 0 rgba(12,88,39,.0)}50%{box-shadow:inset 3px 0 0 var(--g700),0 0 0 4px rgba(12,88,39,.08)}}

        /* EMPTY */
        .lv-empty{padding:48px 24px;text-align:center}
        .lv-empty-ico{width:56px;height:56px;border-radius:15px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;color:var(--ink3)}

        /* ── RIGHT PANEL (detail) ── */
        .lv-right{position:sticky;top:84px;display:flex;flex-direction:column;gap:18px}
        .lv-detail{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);overflow:hidden;box-shadow:var(--s1);animation:fadeUp .3s ease}
        .lv-detail-hd{padding:20px 22px 16px;border-bottom:1px solid var(--border)}
        .lv-detail-order-id{font-size:10.5px;font-weight:700;font-family:'DM Mono';color:var(--ink3);letter-spacing:.4px;margin-bottom:6px}
        .lv-detail-title{font-size:18px;font-weight:800;color:var(--ink)}
        .lv-detail-sub{font-size:13px;color:var(--ink3);margin-top:2px}
        .lv-detail-body{padding:20px 22px;display:flex;flex-direction:column;gap:18px}
        .lv-info-group{display:flex;flex-direction:column;gap:10px}
        .lv-info-row{display:flex;align-items:flex-start;gap:11px;padding:12px 14px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border)}
        .lv-info-ico{width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
        .lv-info-label{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;color:var(--ink3);margin-bottom:3px}
        .lv-info-val{font-size:13.5px;font-weight:600;color:var(--ink);line-height:1.4}
        .lv-route-arrow{display:flex;align-items:center;gap:8px;padding:0 14px}
        .lv-route-line{flex:1;height:1px;background:linear-gradient(90deg,var(--g500),transparent);border-top:1px dashed var(--g200)}
        .lv-route-ico{width:28px;height:28px;border-radius:50%;background:var(--g100);display:flex;align-items:center;justify-content:center;color:var(--g800);flex-shrink:0}
        .lv-section-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--ink3);padding-bottom:8px;border-bottom:1px solid var(--border)}
        .lv-meta-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
        .lv-meta-card{padding:14px;background:var(--surface);border-radius:var(--r-md);border:1px solid var(--border)}
        .lv-meta-card-lbl{font-size:10.5px;color:var(--ink3);margin-bottom:4px;font-weight:600}
        .lv-meta-card-val{font-size:15px;font-weight:800;color:var(--ink)}
        .lv-meta-card-val.green{color:var(--g800)}

        /* Actions */
        .lv-actions{display:flex;flex-direction:column;gap:10px;padding:0 22px 22px}
        .lv-btn-primary{width:100%;padding:13px;border-radius:var(--r-md);background:var(--g800);color:#fff;border:none;font-size:14px;font-weight:700;cursor:pointer;font-family:'DM Sans';display:flex;align-items:center;justify-content:center;gap:8px;transition:all .2s}
        .lv-btn-primary:hover{background:var(--g700);transform:translateY(-1px);box-shadow:var(--s-green)}
        .lv-btn-call{width:100%;padding:11px;border-radius:var(--r-md);background:var(--blue-bg);color:var(--blue);border:1.5px solid var(--blue-border);font-size:13.5px;font-weight:700;cursor:pointer;font-family:'DM Sans';display:flex;align-items:center;justify-content:center;gap:8px;transition:all .18s}
        .lv-btn-call:hover{background:#dbeafe;transform:translateY(-1px)}
        .lv-btn-cancel{width:100%;padding:10px;border-radius:var(--r-md);background:none;color:var(--red);border:none;font-size:13px;font-weight:600;cursor:pointer;font-family:'DM Sans';transition:all .18s}
        .lv-btn-cancel:hover{background:var(--red-bg)}

        /* No selection */
        .lv-no-select{background:var(--card);border-radius:var(--r-xl);border:1px solid var(--border);padding:48px 24px;text-align:center}
        .lv-no-select-ico{width:64px;height:64px;border-radius:18px;background:var(--g50);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;color:var(--g800)}

        /* ── CONFIRM MODAL ── */
        .lv-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:500;display:flex;align-items:center;justify-content:center;padding:20px}
        .lv-modal{background:var(--card);border-radius:var(--r-xl);width:100%;max-width:400px;box-shadow:var(--s2);animation:popIn .22s ease;overflow:hidden}
        @keyframes popIn{from{opacity:0;transform:scale(.95) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
        .lv-modal-hd{padding:24px 22px 18px;text-align:center}
        .lv-modal-ico{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;margin:0 auto 14px}
        .lv-modal-title{font-size:17px;font-weight:800;color:var(--ink);margin-bottom:6px}
        .lv-modal-sub{font-size:13px;color:var(--ink3);line-height:1.6}
        .lv-modal-body{padding:0 22px 20px;display:flex;flex-direction:column;gap:8px}
        .lv-modal-info{background:var(--surface);border-radius:var(--r-md);padding:12px 14px;border:1px solid var(--border);font-size:13px;color:var(--ink2)}
        .lv-modal-ft{display:flex;gap:10px;padding:0 22px 22px}
        .lv-modal-cancel{flex:1;padding:11px;border-radius:var(--r-md);border:1.5px solid var(--border);background:var(--surface);font-size:13.5px;font-weight:600;color:var(--ink2);cursor:pointer;font-family:'DM Sans'}
        .lv-modal-confirm{flex:2;padding:11px;border-radius:var(--r-md);border:none;background:var(--g800);color:#fff;font-size:13.5px;font-weight:700;cursor:pointer;font-family:'DM Sans';display:flex;align-items:center;justify-content:center;gap:7px;transition:background .18s}
        .lv-modal-confirm:hover{background:var(--g700)}
        .lv-modal-confirm.red-btn{background:var(--red)}
        .lv-modal-confirm.red-btn:hover{background:#991b1b}

        /* Offline banner */
        .lv-offline-banner{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:var(--r-md);padding:12px 16px;display:flex;align-items:center;gap:10px;color:rgba(255,255,255,.7);font-size:13px;margin-top:0;animation:slideDown .3s ease}
        @keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}

        /* Animations */
        @keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        .lv-stats .lv-stat{animation:fadeUp .35s ease both}
        .lv-stats .lv-stat:nth-child(1){animation-delay:.05s}
        .lv-stats .lv-stat:nth-child(2){animation-delay:.1s}
        .lv-stats .lv-stat:nth-child(3){animation-delay:.15s}
        .lv-stats .lv-stat:nth-child(4){animation-delay:.2s}
        .lv-panel{animation:fadeUp .3s ease .1s both}
        .lv-right>*{animation:fadeUp .35s ease .2s both}

        @media(max-width:1100px){.lv-layout{grid-template-columns:1fr}.lv-right{position:static}}
        @media(max-width:760px){.lv-layout{padding:14px 16px}.lv-stats{grid-template-columns:1fr 1fr}}
        @media(max-width:480px){.lv-stats{grid-template-columns:1fr 1fr}.lv-topbar{padding:0 16px}}
      `}</style>

      {/* ── TOP BAR ── */}
      <header className="lv-topbar">
        <Link href="/" className="lv-logo">
          <div className="lv-logo-mark"><MdDeliveryDining size={18} color="#fff"/></div>
          <span className="lv-logo-text">Ghila<span>Delivery</span></span>
        </Link>

        {/* Online toggle */}
        <div className="lv-topbar-center">
          <div className="lv-mode-pill">
            <div className={`lv-status-dot ${online ? "on" : "off"}`}/>
            <span className="lv-mode-label">{online ? "En ligne" : "Hors ligne"}</span>
            <button
              className={`lv-toggle ${online ? "on" : "off"}`}
              onClick={() => setOnline(o => !o)}
              aria-label="Basculer le statut"
            >
              <div className="lv-toggle-knob"/>
            </button>
          </div>
        </div>

        <div className="lv-topbar-right">
          <button className="lv-notif-btn">
            <FiBell size={15}/>
            <span className="lv-notif-badge">2</span>
          </button>
          <Link href="/livreur/settings" className="lv-av-btn">
            <div className="lv-av">{livreurName.charAt(0).toUpperCase()}</div>
            <span className="lv-av-name">{livreurName}</span>
          </Link>
        </div>
      </header>

      {/* Offline banner */}
      {!online && (
        <div style={{ background:"var(--g900)", padding:"0 24px 0" }}>
          <div style={{ maxWidth:1320, margin:"0 auto", paddingTop:12, paddingBottom:12 }}>
            <div className="lv-offline-banner">
              <FiAlertCircle size={16}/>
              <span>Vous êtes <strong>hors ligne</strong>. Aucune nouvelle commande ne vous sera assignée.</span>
            </div>
          </div>
        </div>
      )}

      {/* ── LAYOUT ── */}
      <div className="lv-layout">

        {/* LEFT COLUMN */}
        <div className="lv-left">

          {/* STATS */}
          <div className="lv-stats">
            {[
              {
                ico: <TbCoin size={18}/>,
                bg: "#d9f7e8", col: "#0c5827",
                val: fmt(todayEarnings || 47),
                label: "Gains aujourd'hui",
                trend: "+12%",
              },
              {
                ico: <MdOutlineAssignmentTurnedIn size={18}/>,
                bg: "#dbeafe", col: "#1565c0",
                val: String(historyOrders.length || 8),
                label: "Livraisons today",
                trend: "+3",
              },
              {
                ico: <MdAccessTime size={18}/>,
                bg: "#fef9c3", col: "#92400e",
                val: "24 min",
                label: "Temps moyen",
                trend: "−2 min",
              },
              {
                ico: <FiStar size={18}/>,
                bg: "#fce4ec", col: "#b71c6a",
                val: "4.9",
                label: "Note clients",
                trend: "↑ stable",
              },
            ].map((s, i) => (
              <div key={i} className="lv-stat">
                <div className="lv-stat-top">
                  <div className="lv-stat-ico" style={{ background: s.bg, color: s.col }}>{s.ico}</div>
                  <span className="lv-stat-trend"><FiTrendingUp size={10}/>{s.trend}</span>
                </div>
                <p className="lv-stat-val">{s.val}</p>
                <p className="lv-stat-label">{s.label}</p>
              </div>
            ))}
          </div>

          {/* ORDERS LIST */}
          <div className="lv-panel">
            <div className="lv-panel-hd">
              <div>
                <p className="lv-panel-title">Mes commandes</p>
                <p className="lv-panel-sub">
                  {activeOrders.length} commande{activeOrders.length !== 1 ? "s" : ""} active{activeOrders.length !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="lv-tabs">
                <button className={`lv-tab ${tab === "actif" ? "on" : ""}`} onClick={() => setTab("actif")}>
                  Actives {activeOrders.length > 0 && `(${activeOrders.length})`}
                </button>
                <button className={`lv-tab ${tab === "historique" ? "on" : ""}`} onClick={() => setTab("historique")}>
                  Historique
                </button>
              </div>
            </div>

            <div className="lv-orders-list">
              {displayOrders.length === 0 ? (
                <div className="lv-empty">
                  <div className="lv-empty-ico">
                    {tab === "actif" ? <TbScooter size={26}/> : <MdOutlineAssignmentTurnedIn size={26}/>}
                  </div>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)", marginBottom: 5 }}>
                    {tab === "actif" ? "Aucune commande active" : "Aucune livraison effectuée"}
                  </p>
                  <p style={{ fontSize: 13, color: "var(--ink3)" }}>
                    {tab === "actif" ? "Passez en ligne pour recevoir des commandes." : "Vos livraisons terminées apparaîtront ici."}
                  </p>
                </div>
              ) : (
                displayOrders.map(order => {
                  const sc = STATUS_CONFIG[order.status];
                  const isSelected = selected?.id === order.id;
                  const isNew = order.status === "nouveau";
                  return (
                    <div
                      key={order.id}
                      className={`lv-order ${isSelected ? "selected" : ""} ${isNew ? "new-pulse" : ""}`}
                      onClick={() => setSelected(order)}
                    >
                      <div>
                        <p className="lv-order-id">#{order.id}</p>
                        <p className="lv-order-client">{order.client_name}</p>
                        <p className="lv-order-rest">
                          <MdDeliveryDining size={13}/> {order.restaurant_name}
                        </p>
                        <p className="lv-order-addr">
                          <FiMapPin size={11}/> {order.delivery_address}, {order.city}
                        </p>
                        <div className="lv-order-meta">
                          <span className="lv-order-chip"><FiClock size={10}/> {order.estimated_minutes} min</span>
                          <span className="lv-order-chip"><TbRoute size={10}/> {order.distance_km} km</span>
                          <span className="lv-order-chip"><FiPackage size={10}/> {order.items_count} articles</span>
                        </div>
                      </div>
                      <div className="lv-order-right">
                        <div>
                          <p className="lv-order-fee">+{fmt(order.delivery_fee)}</p>
                          <p className="lv-order-fee-lbl">commission</p>
                        </div>
                        <span className="lv-order-status" style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                          {sc.label}
                        </span>
                        <span className="lv-order-time"><FiClock size={10}/> {order.created_at}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lv-right">
          {!selected ? (
            <div className="lv-no-select">
              <div className="lv-no-select-ico"><MdDeliveryDining size={28}/></div>
              <p style={{ fontSize: 16, fontWeight: 800, color: "var(--ink)", marginBottom: 6 }}>
                Sélectionnez une commande
              </p>
              <p style={{ fontSize: 13, color: "var(--ink3)", lineHeight: 1.65 }}>
                Cliquez sur une commande à gauche pour voir les détails, contacter le client ou avancer son statut.
              </p>
            </div>
          ) : (
            <div className="lv-detail">
              {/* Detail header */}
              <div className="lv-detail-hd">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p className="lv-detail-order-id">COMMANDE #{selected.id}</p>
                    <p className="lv-detail-title">{selected.client_name}</p>
                    <p className="lv-detail-sub">{selected.restaurant_name} · {selected.created_at}</p>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    style={{ width: 30, height: 30, borderRadius: 8, background: "var(--surface)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "var(--ink3)" }}
                  >
                    <FiX size={14}/>
                  </button>
                </div>
                {/* Status badge */}
                <div style={{ marginTop: 12 }}>
                  <span
                    style={{
                      fontSize: 12, fontWeight: 700, padding: "5px 12px", borderRadius: 8,
                      background: STATUS_CONFIG[selected.status].bg,
                      color: STATUS_CONFIG[selected.status].color,
                      border: `1px solid ${STATUS_CONFIG[selected.status].border}`,
                    }}
                  >
                    {STATUS_CONFIG[selected.status].label}
                  </span>
                </div>
              </div>

              <div className="lv-detail-body">

                {/* Route */}
                <div>
                  <p className="lv-section-label">Itinéraire</p>
                  <div className="lv-info-group" style={{ marginTop: 10 }}>
                    <div className="lv-info-row">
                      <div className="lv-info-ico" style={{ background: "#d9f7e8", color: "#0c5827" }}>
                        <MdDeliveryDining size={18}/>
                      </div>
                      <div>
                        <p className="lv-info-label">Récupérer chez</p>
                        <p className="lv-info-val">{selected.pickup_address}</p>
                      </div>
                    </div>
                    <div className="lv-route-arrow">
                      <div className="lv-route-line"/>
                      <div className="lv-route-ico"><FiNavigation size={12}/></div>
                      <div className="lv-route-line" style={{ background: "linear-gradient(90deg,transparent,var(--g500))" }}/>
                    </div>
                    <div className="lv-info-row">
                      <div className="lv-info-ico" style={{ background: "#dbeafe", color: "#1565c0" }}>
                        <FiMapPin size={16}/>
                      </div>
                      <div>
                        <p className="lv-info-label">Livrer à</p>
                        <p className="lv-info-val">{selected.delivery_address}</p>
                        <p style={{ fontSize: 11.5, color: "var(--ink3)", marginTop: 2 }}>{selected.city}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Métriques */}
                <div>
                  <p className="lv-section-label">Détails de la course</p>
                  <div className="lv-meta-grid" style={{ marginTop: 10 }}>
                    <div className="lv-meta-card">
                      <p className="lv-meta-card-lbl"><FiClock size={10} style={{ marginRight: 3 }}/>Temps estimé</p>
                      <p className="lv-meta-card-val">{selected.estimated_minutes} min</p>
                    </div>
                    <div className="lv-meta-card">
                      <p className="lv-meta-card-lbl"><TbRoute size={10} style={{ marginRight: 3 }}/>Distance</p>
                      <p className="lv-meta-card-val">{selected.distance_km} km</p>
                    </div>
                    <div className="lv-meta-card">
                      <p className="lv-meta-card-lbl"><FiPackage size={10} style={{ marginRight: 3 }}/>Articles</p>
                      <p className="lv-meta-card-val">{selected.items_count} articles</p>
                    </div>
                    <div className="lv-meta-card">
                      <p className="lv-meta-card-lbl"><TbCoin size={10} style={{ marginRight: 3 }}/>Votre gain</p>
                      <p className="lv-meta-card-val green">+{fmt(selected.delivery_fee)}</p>
                    </div>
                  </div>
                </div>

                {/* Client */}
                <div>
                  <p className="lv-section-label">Client</p>
                  <div className="lv-info-row" style={{ marginTop: 10 }}>
                    <div className="lv-info-ico" style={{ background: "var(--surface)", color: "var(--ink3)" }}>
                      <FiUser size={16}/>
                    </div>
                    <div style={{ flex: 1 }}>
                      <p className="lv-info-label">Nom du client</p>
                      <p className="lv-info-val">{selected.client_name}</p>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--ink3)", display: "flex", alignItems: "center", gap: 4 }}>
                      <FiPhone size={11}/>
                      <span>{selected.client_phone}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Actions */}
              {selected.status !== "livré" && selected.status !== "annulé" && (
                <div className="lv-actions">
                  {NEXT_STATUS[selected.status] && (
                    <button
                      className="lv-btn-primary"
                      onClick={() => advanceStatus(selected)}
                    >
                      {selected.status === "récupéré" ? (
                        <FiCheckCircle size={15}/>
                      ) : (
                        <FiCheck size={15}/>
                      )}
                      {NEXT_LABEL[selected.status]}
                    </button>
                  )}
                  <button
                    className="lv-btn-call"
                    onClick={() => window.open(`tel:${selected.client_phone}`)}
                  >
                    <FiPhone size={14}/> Appeler le client
                  </button>
                  {selected.status === "nouveau" && (
                    <button className="lv-btn-cancel" onClick={() => cancelOrder(selected.id)}>
                      Refuser la commande
                    </button>
                  )}
                </div>
              )}

              {selected.status === "livré" && (
                <div style={{ padding: "0 22px 22px" }}>
                  <div style={{ background: "var(--g50)", border: "1px solid var(--g200)", borderRadius: "var(--r-md)", padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--g100)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--g800)", flexShrink: 0 }}>
                      <FiCheckCircle size={18}/>
                    </div>
                    <div>
                      <p style={{ fontSize: 13.5, fontWeight: 700, color: "var(--g800)" }}>Commande livrée avec succès</p>
                      <p style={{ fontSize: 12, color: "var(--ink3)", marginTop: 2 }}>+{fmt(selected.delivery_fee)} crédités sur votre compte</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Quick earnings summary */}
          <div style={{ background: "var(--card)", borderRadius: "var(--r-xl)", border: "1px solid var(--border)", padding: "20px 22px", boxShadow: "var(--s1)" }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", marginBottom: 14, display: "flex", alignItems: "center", gap: 7 }}>
              <TbCoin size={16} color="var(--g800)"/>
              Résumé financier
            </p>
            {[
              { label: "Livraisons aujourd'hui", val: fmt(todayEarnings || 47) },
              { label: "Cette semaine",          val: fmt(312)                 },
              { label: "Ce mois",                val: fmt(1240)                },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
                <span style={{ fontSize: 13, color: "var(--ink3)" }}>{r.label}</span>
                <span style={{ fontSize: 13.5, fontWeight: 800, color: "var(--g800)", fontFamily: "'DM Mono'" }}>{r.val}</span>
              </div>
            ))}
          </div>

          {/* Logout */}
          <button
            onClick={() => { localStorage.clear(); window.location.href = "/livreur/login"; }}
            style={{ width: "100%", padding: "11px", borderRadius: "var(--r-md)", background: "none", border: "1.5px solid var(--border)", color: "var(--ink3)", fontSize: 13.5, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans'", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all .18s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "var(--red-bg)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--red-border)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--red)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "none"; (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--ink3)"; }}
          >
            <FiLogOut size={14}/> Se déconnecter
          </button>
        </div>
      </div>

      {/* ── CONFIRM MODAL ── */}
      {confirmModal && (
        <div className="lv-overlay" onClick={() => setConfirmModal(null)}>
          <div className="lv-modal" onClick={e => e.stopPropagation()}>
            <div className="lv-modal-hd">
              <div
                className="lv-modal-ico"
                style={{
                  background: confirmModal.nextStatus === "livré" ? "var(--g100)" : "var(--amber-bg)",
                  color: confirmModal.nextStatus === "livré" ? "var(--g800)" : "var(--amber)",
                }}
              >
                {confirmModal.nextStatus === "livré" ? <FiCheckCircle size={24}/> : <FiAlertTriangle size={24}/>}
              </div>
              <p className="lv-modal-title">
                {confirmModal.nextStatus === "accepté"  && "Accepter la commande ?"}
                {confirmModal.nextStatus === "récupéré" && "Commande récupérée ?"}
                {confirmModal.nextStatus === "livré"    && "Confirmer la livraison ?"}
              </p>
              <p className="lv-modal-sub">
                {confirmModal.nextStatus === "accepté"  && "Vous vous engagez à récupérer et livrer cette commande."}
                {confirmModal.nextStatus === "récupéré" && "Confirmez que vous avez bien récupéré la commande auprès du restaurant."}
                {confirmModal.nextStatus === "livré"    && "Confirmez que la commande a bien été remise au client."}
              </p>
            </div>
            <div className="lv-modal-body">
              <div className="lv-modal-info">
                <strong>{confirmModal.order.client_name}</strong> · {confirmModal.order.delivery_address}
              </div>
              <div className="lv-modal-info" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>Votre commission</span>
                <strong style={{ color: "var(--g800)" }}>+{fmt(confirmModal.order.delivery_fee)}</strong>
              </div>
            </div>
            <div className="lv-modal-ft">
              <button className="lv-modal-cancel" onClick={() => setConfirmModal(null)}>Annuler</button>
              <button className="lv-modal-confirm" onClick={confirmAdvance}>
                <FiCheck size={14}/>
                {confirmModal.nextStatus === "livré" ? "Livraison confirmée" : "Confirmer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}