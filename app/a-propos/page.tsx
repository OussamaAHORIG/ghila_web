import Navbar from "@/components/Navbar";
import Link from "next/link";

import {
  MdDeliveryDining, MdStorefront, MdOutlineHandshake,
  MdOutlineFoodBank, MdOutlineLocalPharmacy,
  MdLocalCafe, MdOutlineShoppingCart,
  MdLocationCity, MdRecycling, MdOutlineCo2,
} from "react-icons/md";
import {
  FiZap, FiSmartphone, FiCheckCircle, FiMapPin,
  FiClock, FiStar, FiTrendingUp, FiUsers,
} from "react-icons/fi";
import { TbScooter, TbBuildingStore } from "react-icons/tb";

// ─── Unsplash images ──────────────────────────────────────────────────────────
const IMG = {
  hero:        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=85",
  who:         "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80",
  vision1:     "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=700&q=80",
  vision2:     "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=80",
  vision3:     "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=700&q=80",
  restaurant:  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200&q=75",
  supermarket: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&q=75",
  pharma:      "https://images.unsplash.com/photo-1563213126-a4273aed2016?w=200&q=75",
  cafe:        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200&q=75",
  community:   "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80",
};

export default function APropos() {
  return (
    <>
      <Navbar />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        :root {
          --g900:#021a0b; --g800:#0c5827; --g700:#107832; --g600:#169040;
          --g500:#20b574; --g200:#9de8bb; --g100:#d9f7e8; --g50:#f0fbf4;
          --sand:#f9f5ef; --cream:#fffdf9;
          --t1:#0d1a0f; --t2:#3d5244; --t3:#8aa090;
          --border:#e4ece5;
          --r-md:16px; --r-lg:24px; --r-xl:32px;
        }

        .ap-page { font-family:'Plus Jakarta Sans',sans-serif; background:var(--cream); color:var(--t1); overflow-x:hidden; }

        /* ── HERO ── */
        .ap-hero { position:relative; min-height:92vh; display:flex; align-items:center; overflow:hidden; }
        .ap-hero-bg { position:absolute; inset:0; }
        .ap-hero-bg img { width:100%; height:100%; object-fit:cover; }
        .ap-hero-bg-overlay { position:absolute; inset:0; background:linear-gradient(135deg, rgba(2,26,11,.92) 0%, rgba(12,88,39,.82) 55%, rgba(17,122,56,.6) 100%); }
        .ap-hero-orb1 { position:absolute; width:600px; height:600px; border-radius:50%; background:radial-gradient(circle, rgba(32,181,116,.18), transparent 70%); top:-150px; right:-100px; pointer-events:none; z-index:1; }
        .ap-hero-orb2 { position:absolute; width:400px; height:400px; border-radius:50%; background:radial-gradient(circle, rgba(32,181,116,.12), transparent 70%); bottom:-100px; left:60px; pointer-events:none; z-index:1; }
        .ap-hero-grid { position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px); background-size:60px 60px; z-index:1; }
        .ap-hero-inner { max-width:1200px; margin:0 auto; padding:100px 40px 80px; position:relative; z-index:2; display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:center; }
        .ap-hero-tag { display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.2); color:rgba(255,255,255,.85); font-size:12px; font-weight:600; letter-spacing:.6px; text-transform:uppercase; padding:7px 16px; border-radius:99px; margin-bottom:24px; }
        .ap-hero-title { font-family:'Playfair Display',serif; font-size:clamp(40px,5vw,62px); font-weight:900; color:#fff; line-height:1.1; margin-bottom:20px; }
        .ap-hero-title em { font-style:italic; color:var(--g200); }
        .ap-hero-desc { font-size:16px; color:rgba(255,255,255,.65); line-height:1.75; margin-bottom:36px; max-width:480px; }
        .ap-hero-cta { display:inline-flex; align-items:center; gap:10px; background:#fff; color:var(--g800); font-size:14px; font-weight:700; padding:13px 28px; border-radius:99px; text-decoration:none; transition:all .2s; }
        .ap-hero-cta:hover { background:var(--g100); transform:translateY(-2px); box-shadow:0 8px 24px rgba(12,88,39,.3); }
        .ap-hero-visual { display:flex; flex-direction:column; gap:12px; }
        .ap-stat-glass { background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.15); backdrop-filter:blur(10px); border-radius:var(--r-lg); padding:20px 24px; display:flex; align-items:center; gap:16px; animation:floatIn .6s ease both; }
        .ap-stat-glass:nth-child(2) { animation-delay:.15s; margin-left:30px; }
        .ap-stat-glass:nth-child(3) { animation-delay:.3s; }
        .ap-stat-ico { width:46px; height:46px; border-radius:12px; background:rgba(255,255,255,.12); display:flex; align-items:center; justify-content:center; color:#fff; flex-shrink:0; }
        .ap-stat-val { font-size:22px; font-weight:800; font-family:'Playfair Display'; color:#fff; }
        .ap-stat-lbl { font-size:12px; color:rgba(255,255,255,.6); margin-top:1px; }

        /* ── SECTION SHARED ── */
        .ap-section { max-width:1200px; margin:0 auto; padding:80px 40px; }
        .ap-section-eyebrow { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.8px; color:var(--g600); margin-bottom:10px; display:flex; align-items:center; gap:8px; }
        .ap-section-eyebrow::before { content:''; display:block; width:24px; height:2px; background:var(--g600); border-radius:99px; }
        .ap-section-title { font-family:'Playfair Display',serif; font-size:clamp(28px,3.5vw,42px); font-weight:800; color:var(--t1); line-height:1.2; margin-bottom:16px; }
        .ap-section-sub { font-size:15px; color:var(--t3); line-height:1.75; max-width:560px; }

        /* ── QUI SOMMES NOUS ── */
        .ap-who { background:var(--cream); border-bottom:1px solid var(--border); }
        .ap-who-inner { display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center; }
        .ap-who-visual { position:relative; }
        .ap-who-img-wrap { border-radius:var(--r-xl); overflow:hidden; height:420px; border:1px solid var(--border); box-shadow:0 20px 60px rgba(12,88,39,.1); }
        .ap-who-img-wrap img { width:100%; height:100%; object-fit:cover; transition:transform .5s; }
        .ap-who-img-wrap:hover img { transform:scale(1.04); }
        .ap-who-badge { position:absolute; bottom:-20px; right:-20px; background:#fff; border:1px solid var(--border); border-radius:var(--r-lg); padding:16px 20px; box-shadow:0 8px 32px rgba(0,0,0,.08); display:flex; align-items:center; gap:12px; }
        .ap-who-badge-ico { width:40px; height:40px; border-radius:10px; background:var(--g100); display:flex; align-items:center; justify-content:center; color:var(--g800); }
        .ap-who-badge-val { font-size:16px; font-weight:800; color:var(--t1); font-family:'Playfair Display'; }
        .ap-who-badge-lbl { font-size:11px; color:var(--t3); }
        .ap-who-text { display:flex; flex-direction:column; gap:20px; }
        .ap-who-p { font-size:15px; color:var(--t2); line-height:1.8; }
        .ap-who-highlight { background:var(--g50); border-left:3px solid var(--g500); border-radius:0 var(--r-md) var(--r-md) 0; padding:16px 20px; font-size:15px; font-style:italic; color:var(--g800); font-weight:500; }

        /* ── VISION ── */
        .ap-vision { background:var(--sand); border-top:1px solid var(--border); border-bottom:1px solid var(--border); }
        .ap-vision-inner { text-align:center; }
        .ap-vision-inner .ap-section-eyebrow { justify-content:center; }
        .ap-vision-inner .ap-section-eyebrow::before { display:none; }
        .ap-vision-inner .ap-section-sub { margin:0 auto 50px; }
        .ap-vision-cards { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-top:48px; }
        .ap-vision-card { background:#fff; border-radius:var(--r-xl); overflow:hidden; border:1px solid var(--border); text-align:left; transition:all .22s; position:relative; }
        .ap-vision-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg, var(--g800), var(--g500)); transform:scaleX(0); transform-origin:left; transition:transform .3s; z-index:1; }
        .ap-vision-card:hover { transform:translateY(-5px); box-shadow:0 16px 48px rgba(12,88,39,.12); }
        .ap-vision-card:hover::before { transform:scaleX(1); }
        .ap-vision-card-img { height:170px; overflow:hidden; }
        .ap-vision-card-img img { width:100%; height:100%; object-fit:cover; transition:transform .45s; }
        .ap-vision-card:hover .ap-vision-card-img img { transform:scale(1.07); }
        .ap-vision-card-body { padding:26px; }
        .ap-vision-card-ico { width:46px; height:46px; border-radius:12px; background:var(--g50); display:flex; align-items:center; justify-content:center; color:var(--g800); margin-bottom:14px; }
        .ap-vision-card-title { font-size:16px; font-weight:800; color:var(--t1); margin-bottom:8px; }
        .ap-vision-card-desc  { font-size:13.5px; color:var(--t3); line-height:1.7; }

        /* ── CE QUE NOUS LIVRONS ── */
        .ap-deliver { background:var(--cream); border-bottom:1px solid var(--border); }
        .ap-deliver-inner { display:grid; grid-template-columns:1fr 1.2fr; gap:60px; align-items:start; }
        .ap-deliver-list { display:flex; flex-direction:column; gap:12px; margin-top:32px; }
        .ap-deliver-item { display:flex; align-items:stretch; background:#fff; border-radius:var(--r-md); border:1px solid var(--border); overflow:hidden; transition:all .2s; }
        .ap-deliver-item:hover { border-color:var(--g200); box-shadow:0 4px 16px rgba(12,88,39,.07); transform:translateX(5px); }
        .ap-deliver-img { width:72px; flex-shrink:0; overflow:hidden; }
        .ap-deliver-img img { width:72px; height:100%; min-height:72px; object-fit:cover; }
        .ap-deliver-content { padding:14px 16px; }
        .ap-deliver-item-ico { width:26px; height:26px; border-radius:7px; display:flex; align-items:center; justify-content:center; margin-bottom:4px; }
        .ap-deliver-item-title { font-size:14px; font-weight:700; color:var(--t1); margin-bottom:3px; }
        .ap-deliver-item-desc  { font-size:12.5px; color:var(--t3); line-height:1.55; }
        .ap-deliver-highlight { background:linear-gradient(135deg, var(--g900), #0f7832); border-radius:var(--r-xl); padding:40px; color:#fff; }
        .ap-dh-title { font-family:'Playfair Display'; font-size:26px; font-weight:800; margin-bottom:12px; line-height:1.2; }
        .ap-dh-desc  { font-size:14px; color:rgba(255,255,255,.7); line-height:1.7; margin-bottom:28px; }
        .ap-dh-points { display:flex; flex-direction:column; gap:10px; }
        .ap-dh-point { display:flex; align-items:center; gap:10px; font-size:13.5px; color:rgba(255,255,255,.85); }
        .ap-dh-dot { width:22px; height:22px; border-radius:50%; background:rgba(255,255,255,.15); border:1px solid rgba(255,255,255,.25); display:flex; align-items:center; justify-content:center; color:var(--g200); flex-shrink:0; }

        /* ── COMMUNAUTÉ ── */
        .ap-community { background:var(--sand); border-bottom:1px solid var(--border); }
        .ap-community-inner { display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:center; }
        .ap-community-text { display:flex; flex-direction:column; gap:20px; }
        .ap-community-p { font-size:15px; color:var(--t2); line-height:1.8; }
        .ap-pillars { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:8px; }
        .ap-pillar { background:#fff; border-radius:var(--r-md); padding:16px; border:1px solid var(--border); transition:all .2s; }
        .ap-pillar:hover { border-color:var(--g200); box-shadow:0 4px 14px rgba(12,88,39,.07); }
        .ap-pillar-ico { width:36px; height:36px; border-radius:9px; background:var(--g50); display:flex; align-items:center; justify-content:center; color:var(--g800); margin-bottom:10px; }
        .ap-pillar-title { font-size:13px; font-weight:700; color:var(--t1); margin-bottom:3px; }
        .ap-pillar-desc  { font-size:12px; color:var(--t3); line-height:1.5; }
        .ap-community-visual { display:flex; flex-direction:column; gap:12px; }
        .ap-community-photo { border-radius:var(--r-xl); overflow:hidden; height:220px; border:1px solid var(--border); box-shadow:0 12px 36px rgba(12,88,39,.08); }
        .ap-community-photo img { width:100%; height:100%; object-fit:cover; transition:transform .4s; }
        .ap-community-photo:hover img { transform:scale(1.04); }
        .ap-metrics-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
        .ap-metric { background:#fff; border-radius:var(--r-lg); padding:18px; border:1px solid var(--border); text-align:center; }
        .ap-metric-icon { width:30px; height:30px; border-radius:8px; background:var(--g50); display:flex; align-items:center; justify-content:center; color:var(--g800); margin:0 auto 8px; }
        .ap-metric-val { font-family:'Playfair Display'; font-size:28px; font-weight:900; color:var(--g800); }
        .ap-metric-lbl { font-size:11.5px; color:var(--t3); margin-top:3px; line-height:1.4; }
        .ap-metric.featured { background:linear-gradient(135deg, var(--g800), var(--g600)); border-color:transparent; grid-column:span 2; }
        .ap-metric.featured .ap-metric-icon { background:rgba(255,255,255,.15); color:#fff; }
        .ap-metric.featured .ap-metric-val { color:#fff; font-size:20px; }
        .ap-metric.featured .ap-metric-lbl { color:rgba(255,255,255,.65); }

        /* ── DURABILITÉ ── */
        .ap-sustain { background:var(--cream); border-bottom:1px solid var(--border); }
        .ap-sustain-inner { text-align:center; }
        .ap-sustain-inner .ap-section-eyebrow { justify-content:center; }
        .ap-sustain-inner .ap-section-eyebrow::before { display:none; }
        .ap-sustain-inner .ap-section-sub { margin:0 auto 48px; }
        .ap-sustain-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
        .ap-sustain-card { background:var(--sand); border-radius:var(--r-lg); padding:28px 20px; text-align:center; border:1px solid var(--border); transition:all .22s; }
        .ap-sustain-card:hover { background:#fff; box-shadow:0 8px 28px rgba(12,88,39,.08); transform:translateY(-4px); }
        .ap-sustain-ico { width:56px; height:56px; border-radius:16px; background:var(--g100); display:flex; align-items:center; justify-content:center; color:var(--g800); margin:0 auto 14px; }
        .ap-sustain-title { font-size:14px; font-weight:700; color:var(--t1); margin-bottom:6px; }
        .ap-sustain-desc  { font-size:12.5px; color:var(--t3); line-height:1.6; }

        /* ── CTA FINAL ── */
        .ap-cta-section { background:linear-gradient(135deg, var(--g900) 0%, #0c5827 60%, #1a9a48 100%); padding:80px 40px; text-align:center; position:relative; overflow:hidden; }
        .ap-cta-orb { position:absolute; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle, rgba(32,181,116,.15), transparent 70%); top:50%; left:50%; transform:translate(-50%,-50%); }
        .ap-cta-inner { max-width:600px; margin:0 auto; position:relative; z-index:1; }
        .ap-cta-title { font-family:'Playfair Display'; font-size:clamp(30px,4vw,46px); font-weight:900; color:#fff; margin-bottom:14px; line-height:1.15; }
        .ap-cta-desc { font-size:15px; color:rgba(255,255,255,.65); line-height:1.7; margin-bottom:36px; }
        .ap-cta-btns { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }
        .ap-btn-white { display:inline-flex; align-items:center; gap:9px; background:#fff; color:var(--g800); font-size:14px; font-weight:700; padding:13px 28px; border-radius:99px; text-decoration:none; font-family:'Plus Jakarta Sans'; transition:all .2s; }
        .ap-btn-white:hover { background:var(--g100); transform:translateY(-2px); }
        .ap-btn-outline { display:inline-flex; align-items:center; gap:9px; background:transparent; color:#fff; font-size:14px; font-weight:700; padding:13px 28px; border-radius:99px; text-decoration:none; border:1.5px solid rgba(255,255,255,.35); font-family:'Plus Jakarta Sans'; transition:all .2s; }
        .ap-btn-outline:hover { background:rgba(255,255,255,.1); border-color:rgba(255,255,255,.6); }

        @keyframes floatIn { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeUp  { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
        .ap-hero-inner > * { animation:fadeUp .55s ease both; }
        .ap-hero-inner > *:nth-child(2) { animation-delay:.2s; }
        .ap-vision-card { animation:fadeUp .4s ease both; }
        .ap-vision-card:nth-child(2) { animation-delay:.1s; }
        .ap-vision-card:nth-child(3) { animation-delay:.2s; }

        @media (max-width:960px) {
          .ap-hero-inner, .ap-who-inner, .ap-deliver-inner, .ap-community-inner { grid-template-columns:1fr; gap:40px; }
          .ap-hero-inner { padding:80px 24px 60px; }
          .ap-vision-cards { grid-template-columns:1fr; }
          .ap-sustain-grid { grid-template-columns:1fr 1fr; }
          .ap-hero-visual { display:none; }
          .ap-section { padding:60px 24px; }
        }
        @media (max-width:640px) {
          .ap-sustain-grid { grid-template-columns:1fr; }
          .ap-pillars { grid-template-columns:1fr; }
          .ap-cta-section { padding:60px 24px; }
        }
      `}</style>

      <div className="ap-page">

        {/* ── HERO ── */}
        <section className="ap-hero">
          <div className="ap-hero-bg">
            <img src={IMG.hero} alt="GhilaDelivery" />
            <div className="ap-hero-bg-overlay" />
          </div>
          <div className="ap-hero-grid" />
          <div className="ap-hero-orb1" />
          <div className="ap-hero-orb2" />
          <div className="ap-hero-inner">
            <div>
              <div className="ap-hero-tag">
                <FiMapPin size={12} /> Fièrement Marocain · Agadir
              </div>
              <h1 className="ap-hero-title">
                La livraison<br />
                <em>rapide & locale</em><br />
                au Maroc
              </h1>
              <p className="ap-hero-desc">
                GhilaDelivery connecte les habitants du Maroc aux meilleurs restaurants,
                supermarchés et commerces de proximité — en quelques clics, partout, à toute heure.
              </p>
              <Link href="/restaurants" className="ap-hero-cta">
                Commander maintenant <FiTrendingUp size={15} />
              </Link>
            </div>
            <div className="ap-hero-visual">
              <div className="ap-stat-glass">
                <div className="ap-stat-ico"><FiClock size={22} /></div>
                <div>
                  <p className="ap-stat-val">30 min</p>
                  <p className="ap-stat-lbl">Délai de livraison moyen</p>
                </div>
              </div>
              <div className="ap-stat-glass">
                <div className="ap-stat-ico"><MdOutlineFoodBank size={24} /></div>
                <div>
                  <p className="ap-stat-val">+200</p>
                  <p className="ap-stat-lbl">Restaurants & partenaires</p>
                </div>
              </div>
              <div className="ap-stat-glass">
                <div className="ap-stat-ico"><FiMapPin size={22} /></div>
                <div>
                  <p className="ap-stat-val">Tout le Maroc</p>
                  <p className="ap-stat-lbl">Agadir, Casablanca, Marrakech…</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── QUI SOMMES-NOUS ── */}
        <section className="ap-who">
          <div className="ap-section ap-who-inner">
            <div className="ap-who-visual">
              <div className="ap-who-img-wrap">
                <img src={IMG.who} alt="Restaurant marocain GhilaDelivery" />
              </div>
              <div className="ap-who-badge">
                <div className="ap-who-badge-ico"><FiMapPin size={18} /></div>
                <div>
                  <p className="ap-who-badge-val">Basée à Agadir</p>
                  <p className="ap-who-badge-lbl">Active dans tout le Maroc</p>
                </div>
              </div>
            </div>
            <div className="ap-who-text">
              <div>
                <p className="ap-section-eyebrow">Qui sommes-nous</p>
                <h2 className="ap-section-title">La première super app de livraison marocaine</h2>
              </div>
              <p className="ap-who-p">
                GhilaDelivery est née à Agadir avec une ambition claire : rendre la livraison à domicile
                accessible à tous les Marocains. Nous sommes une application 100 % locale, pensée
                pour les habitudes, les goûts et le rythme de vie du Maroc.
              </p>
              <div className="ap-who-highlight">
                Notre mission : vous connecter aux meilleurs commerces de votre ville, vite, simplement,
                et sans stress — que vous commandiez un tajine, des courses ou des produits du quotidien.
              </div>
              <p className="ap-who-p">
                Nous collaborons avec des centaines de restaurants, supermarchés et commerçants locaux
                pour vous offrir le meilleur de votre ville, livré directement à votre porte.
              </p>
            </div>
          </div>
        </section>

        {/* ── NOTRE VISION ── */}
        <section className="ap-vision">
          <div className="ap-section ap-vision-inner">
            <p className="ap-section-eyebrow">Notre vision</p>
            <h2 className="ap-section-title">Un Maroc connecté à ses commerces locaux</h2>
            <p className="ap-section-sub">
              Nous croyons en un Maroc où chacun peut accéder facilement à ses besoins quotidiens,
              soutenir les commerces de proximité et profiter d'un service de qualité — depuis son canapé.
            </p>
            <div className="ap-vision-cards">
              {[
                { img:IMG.vision1, ico:<FiZap size={20}/>,              title:"Rapidité sans compromis",    desc:"Livraison express en moins de 30 minutes. Nos livreurs connaissent votre ville mieux que personne pour vous servir au plus vite." },
                { img:IMG.vision2, ico:<MdOutlineHandshake size={20}/>, title:"100 % local & marocain",     desc:"Nous valorisons les commerçants marocains et créons des emplois locaux. Chaque commande soutient l'économie de votre quartier." },
                { img:IMG.vision3, ico:<FiSmartphone size={20}/>,       title:"Simplicité & accessibilité", desc:"Une interface intuitive en français et en arabe, adaptée à tous les profils. Commander n'a jamais été aussi simple." },
              ].map((card, i) => (
                <div key={i} className="ap-vision-card">
                  <div className="ap-vision-card-img">
                    <img src={card.img} alt={card.title} />
                  </div>
                  <div className="ap-vision-card-body">
                    <div className="ap-vision-card-ico">{card.ico}</div>
                    <p className="ap-vision-card-title">{card.title}</p>
                    <p className="ap-vision-card-desc">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CE QUE NOUS LIVRONS ── */}
        <section className="ap-deliver">
          <div className="ap-section ap-deliver-inner">
            <div>
              <p className="ap-section-eyebrow">Nos services</p>
              <h2 className="ap-section-title">Tout ce dont vous avez besoin, livré</h2>
              <div className="ap-deliver-list">
                {[
                  { img:IMG.restaurant,  ico:<MdOutlineFoodBank size={15}/>,      bg:"#e8f5e9", col:"#1b5e20", title:"Restaurants & Snacks",    desc:"Large sélection de restaurants locaux, fast-foods, plats marocains et cuisines du monde."     },
                  { img:IMG.supermarket, ico:<MdOutlineShoppingCart size={15}/>,  bg:"#fff3e0", col:"#e65100", title:"Supermarchés & Épiceries", desc:"Courses du quotidien livrées rapidement depuis les supermarchés et épiceries de votre ville." },
                  { img:IMG.pharma,      ico:<MdOutlineLocalPharmacy size={15}/>, bg:"#e3f2fd", col:"#0d47a1", title:"Parapharmacie & Santé",    desc:"Produits d'hygiène, de soin et de santé livrés à domicile en toute discrétion."              },
                  { img:IMG.cafe,        ico:<MdLocalCafe size={15}/>,            bg:"#fce4ec", col:"#880e4f", title:"Cafés & Pâtisseries",      desc:"Votre café préféré, vos pâtisseries marocaines et vos douceurs sucrées livrés chauds."        },
                ].map((item, i) => (
                  <div key={i} className="ap-deliver-item">
                    <div className="ap-deliver-img">
                      <img src={item.img} alt={item.title} />
                    </div>
                    <div className="ap-deliver-content">
                      <div className="ap-deliver-item-ico" style={{ background:item.bg, color:item.col }}>{item.ico}</div>
                      <p className="ap-deliver-item-title">{item.title}</p>
                      <p className="ap-deliver-item-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="ap-deliver-highlight">
                <p className="ap-dh-title">Pourquoi choisir GhilaDelivery ?</p>
                <p className="ap-dh-desc">
                  Une application pensée pour le Maroc, par des Marocains. Tout est optimisé
                  pour votre confort et votre satisfaction.
                </p>
                <div className="ap-dh-points">
                  {[
                    "Suivi de commande en temps réel",
                    "Paiement en dirham marocain (MAD)",
                    "Interface disponible en français et en arabe",
                    "Service client disponible 7j/7",
                    "Programme de fidélité exclusif",
                    "Livraison dans toutes les grandes villes du Maroc",
                  ].map((p, i) => (
                    <div key={i} className="ap-dh-point">
                      <div className="ap-dh-dot"><FiCheckCircle size={11} /></div>
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── COMMUNAUTÉ ── */}
        <section className="ap-community">
          <div className="ap-section ap-community-inner">
            <div className="ap-community-text">
              <div>
                <p className="ap-section-eyebrow">Notre communauté</p>
                <h2 className="ap-section-title">Un mouvement local qui fait bouger le Maroc</h2>
              </div>
              <p className="ap-community-p">
                GhilaDelivery, ce n'est pas juste une application. C'est un écosystème qui connecte
                clients, commerçants et livreurs dans une même vision : rendre la vie quotidienne
                plus simple et soutenir l'économie locale.
              </p>
              <div className="ap-pillars">
                {[
                  { ico:<TbBuildingStore size={18}/>, title:"Commerçants", desc:"Nous aidons les petites et moyennes entreprises marocaines à toucher plus de clients."  },
                  { ico:<TbScooter size={18}/>,       title:"Livreurs",    desc:"Conditions de travail équitables et revenus stables pour nos livreurs partenaires."     },
                  { ico:<FiUsers size={18}/>,         title:"Clients",     desc:"Des milliers de familles marocaines font confiance à GhilaDelivery chaque jour."        },
                  { ico:<MdLocationCity size={18}/>,  title:"Villes",      desc:"Présents à Agadir, Casablanca, Marrakech, Rabat et en pleine expansion."               },
                ].map((p, i) => (
                  <div key={i} className="ap-pillar">
                    <div className="ap-pillar-ico">{p.ico}</div>
                    <p className="ap-pillar-title">{p.title}</p>
                    <p className="ap-pillar-desc">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="ap-community-visual">
              <div className="ap-community-photo">
                <img src={IMG.community} alt="Communauté GhilaDelivery" />
              </div>
              <div className="ap-metrics-grid">
                {[
                  { ico:<MdOutlineFoodBank size={15}/>, val:"+200",   lbl:"Restaurants & partenaires" },
                  { ico:<FiClock size={15}/>,           val:"30 min", lbl:"Livraison moyenne"          },
                  { ico:<FiUsers size={15}/>,           val:"+10k",   lbl:"Clients actifs"             },
                  { ico:<FiStar size={15}/>,            val:"7j/7",   lbl:"Service disponible"         },
                ].map((m, i) => (
                  <div key={i} className="ap-metric">
                    <div className="ap-metric-icon">{m.ico}</div>
                    <p className="ap-metric-val">{m.val}</p>
                    <p className="ap-metric-lbl">{m.lbl}</p>
                  </div>
                ))}
                <div className="ap-metric featured">
                  <div className="ap-metric-icon"><FiMapPin size={15}/></div>
                  <p className="ap-metric-val">100 % Marocain</p>
                  <p className="ap-metric-lbl">Conçu, développé et opéré au Maroc</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── DURABILITÉ ── */}
        <section className="ap-sustain">
          <div className="ap-section ap-sustain-inner">
            <p className="ap-section-eyebrow">Durabilité & impact</p>
            <h2 className="ap-section-title">Une livraison responsable</h2>
            <p className="ap-section-sub">
              Nous nous engageons à construire un modèle de livraison plus durable, équitable
              et respectueux de notre environnement et de nos communautés.
            </p>
            <div className="ap-sustain-grid">
              {[
                { ico:<MdOutlineCo2 size={26}/>,   title:"Empreinte carbone réduite", desc:"Optimisation des trajets pour minimiser les émissions de CO₂ lors de chaque livraison."       },
                { ico:<MdRecycling size={26}/>,     title:"Moins de gaspillage",       desc:"Partenariats avec des restaurants pour réduire les invendus et les emballages superflus."      },
                { ico:<TbScooter size={26}/>,       title:"Livreurs bien traités",     desc:"Rémunération équitable, assurance et formation pour tous nos livreurs partenaires."            },
                { ico:<TbBuildingStore size={26}/>, title:"Commerce local soutenu",    desc:"Priorité aux commerçants locaux pour dynamiser les économies de quartier à travers le Maroc." },
              ].map((s, i) => (
                <div key={i} className="ap-sustain-card">
                  <div className="ap-sustain-ico">{s.ico}</div>
                  <p className="ap-sustain-title">{s.title}</p>
                  <p className="ap-sustain-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className="ap-cta-section">
          <div className="ap-cta-orb" />
          <div className="ap-cta-inner">
            <h2 className="ap-cta-title">Prêt à découvrir l'expérience GhilaDelivery ?</h2>
            <p className="ap-cta-desc">
              Rejoignez des milliers de Marocains qui commandent chaque jour avec GhilaDelivery.
              Rapide, local, et fait pour vous.
            </p>
            <div className="ap-cta-btns">
              <Link href="/restaurants" className="ap-btn-white">
                <MdDeliveryDining size={18} /> Commander maintenant
              </Link>
              <Link href="/client/signup" className="ap-btn-outline">
                <FiUsers size={15} /> Créer un compte gratuit
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}