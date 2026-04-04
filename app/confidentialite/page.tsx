import Navbar from "@/components/Navbar";
import Link from "next/link";

import {
  FiShield, FiUser, FiTruck, FiBarChart2, FiMail,
  FiChevronRight, FiCheck, FiEye, FiEdit, FiTrash2,
  FiDownload, FiSlash, FiBell, FiLock, FiGlobe,
  FiAlertTriangle, FiClock, FiUsers,
} from "react-icons/fi";
import {
  MdOutlinePrivacyTip, MdOutlineGavel, MdOutlineBusinessCenter,
  MdOutlineDeliveryDining, MdOutlineSecurity, MdOutlineBarChart,
  MdOutlineCampaign, MdOutlinePersonSearch, MdStorefront,
  MdOutlineTrendingUp, MdOutlineAccountBalance, MdOutlineWork,
} from "react-icons/md";
import { TbDatabaseSearch, TbFileDescription, TbBuildingStore } from "react-icons/tb";

// ─── Data ─────────────────────────────────────────────────────────────────────

const SECTIONS = [
  { id:"portee",         label:"Portée"                     },
  { id:"droits",         label:"Vos droits"                 },
  { id:"utilisateurs",   label:"Utilisateurs"               },
  { id:"livreurs",       label:"Livreurs"                   },
  { id:"partenaires",    label:"Partenaires"                },
  { id:"investisseurs",  label:"Investisseurs"              },
  { id:"candidats",      label:"Candidats"                  },
  { id:"securite",       label:"Sécurité & transferts"      },
  { id:"definitions",    label:"Définitions"                },
];

const RIGHTS = [
  { ico:<FiEye size={18}/>,       title:"Droit d'accès",               desc:"Accéder à vos données personnelles pour savoir quelles données sont traitées et les opérations effectuées." },
  { ico:<FiEdit size={18}/>,      title:"Droit de rectification",       desc:"Corriger toute inexactitude concernant vos données personnelles à tout moment." },
  { ico:<FiTrash2 size={18}/>,    title:"Droit à l'effacement",         desc:"Demander l'effacement de vos données personnelles, dans la mesure permise par la loi." },
  { ico:<FiDownload size={18}/>,  title:"Droit à la portabilité",       desc:"Demander une copie de vos données pour les transférer à un autre prestataire." },
  { ico:<FiSlash size={18}/>,     title:"Droit d'opposition",           desc:"Vous opposer au traitement de vos données, notamment à des fins de profilage." },
  { ico:<FiBell size={18}/>,      title:"Droit de désabonnement",       desc:"Vous désabonner des communications marketing via e-mail ou le lien fourni." },
];

export default function Confidentialite() {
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
          --r-sm:10px; --r-md:16px; --r-lg:24px; --r-xl:32px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 16px rgba(0,0,0,.04);
          --s2:0 8px 32px rgba(0,0,0,.08);
        }

        *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; }
        body { font-family:'Plus Jakarta Sans',sans-serif; background:var(--cream); color:var(--t1); }

        /* ── HERO ── */
        .cp-hero {
          background:linear-gradient(145deg, var(--g900) 0%, #0c5827 50%, #117a38 100%);
          padding:72px 40px 80px; position:relative; overflow:hidden;
        }
        .cp-hero-grid { position:absolute; inset:0; background-image:linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px); background-size:60px 60px; }
        .cp-hero-orb { position:absolute; width:500px; height:500px; border-radius:50%; background:radial-gradient(circle, rgba(32,181,116,.15), transparent 70%); top:-120px; right:-80px; pointer-events:none; }
        .cp-hero-inner { max-width:820px; margin:0 auto; position:relative; z-index:1; }
        .cp-hero-tag { display:inline-flex; align-items:center; gap:8px; background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.18); color:rgba(255,255,255,.8); font-size:11.5px; font-weight:600; letter-spacing:.5px; text-transform:uppercase; padding:6px 15px; border-radius:99px; margin-bottom:20px; }
        .cp-hero-title { font-family:'Playfair Display',serif; font-size:clamp(32px,5vw,52px); font-weight:900; color:#fff; line-height:1.1; margin-bottom:14px; }
        .cp-hero-title em { font-style:italic; color:var(--g200); }
        .cp-hero-desc { font-size:15px; color:rgba(255,255,255,.6); line-height:1.75; max-width:540px; margin-bottom:28px; }
        .cp-hero-meta { display:flex; gap:20px; flex-wrap:wrap; }
        .cp-hero-chip { display:flex; align-items:center; gap:7px; font-size:12px; font-weight:600; color:rgba(255,255,255,.65); }
        .cp-hero-chip svg { color:var(--g200); }

        /* ── LAYOUT ── */
        .cp-layout { max-width:1180px; margin:0 auto; padding:48px 40px; display:grid; grid-template-columns:240px 1fr; gap:36px; align-items:start; }

        /* ── SIDEBAR NAV ── */
        .cp-nav { background:#fff; border-radius:var(--r-xl); border:1px solid var(--border); padding:12px; box-shadow:var(--s1); position:sticky; top:88px; }
        .cp-nav-label { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.7px; color:var(--t3); padding:8px 12px 5px; }
        .cp-nav-item { display:flex; align-items:center; justify-content:space-between; padding:10px 13px; border-radius:var(--r-sm); font-size:13px; font-weight:500; color:var(--t2); text-decoration:none; transition:all .17s; }
        .cp-nav-item:hover { background:var(--g50); color:var(--g800); }
        .cp-nav-item.active { background:var(--g100); color:var(--g800); font-weight:700; }
        .cp-nav-contact { margin:10px 8px 4px; padding:12px 14px; background:linear-gradient(135deg, var(--g800), var(--g600)); border-radius:var(--r-md); }
        .cp-nav-contact p { font-size:12px; font-weight:700; color:#fff; margin-bottom:3px; }
        .cp-nav-contact a { font-size:11px; color:var(--g200); text-decoration:none; }

        /* ── CONTENT ── */
        .cp-content { display:flex; flex-direction:column; gap:28px; }

        /* ── CARD ── */
        .cp-card { background:#fff; border-radius:var(--r-xl); border:1px solid var(--border); overflow:hidden; box-shadow:var(--s1); }
        .cp-card-hd { padding:22px 28px; border-bottom:1px solid var(--border); display:flex; align-items:center; gap:14px; }
        .cp-card-hd-ico { width:44px; height:44px; border-radius:13px; background:var(--g50); display:flex; align-items:center; justify-content:center; color:var(--g800); flex-shrink:0; }
        .cp-card-title { font-size:18px; font-weight:800; color:var(--t1); font-family:'Playfair Display'; }
        .cp-card-sub { font-size:12px; color:var(--t3); margin-top:2px; }
        .cp-card-body { padding:26px 28px; display:flex; flex-direction:column; gap:20px; }

        /* Text */
        .cp-p { font-size:14.5px; color:var(--t2); line-height:1.8; }
        .cp-p strong { color:var(--t1); font-weight:700; }
        .cp-highlight { background:var(--g50); border-left:3px solid var(--g500); border-radius:0 var(--r-sm) var(--r-sm) 0; padding:14px 18px; font-size:14px; font-style:italic; color:var(--g800); font-weight:500; line-height:1.65; }
        .cp-slabel { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px; color:var(--t3); padding-bottom:10px; border-bottom:1px solid var(--border); }

        /* Rights grid */
        .cp-rights-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; }
        .cp-right-card { padding:16px 18px; border-radius:var(--r-md); border:1.5px solid var(--border); background:var(--sand); transition:all .2s; }
        .cp-right-card:hover { border-color:var(--g200); background:var(--g50); box-shadow:0 4px 14px rgba(12,88,39,.07); }
        .cp-right-ico { width:36px; height:36px; border-radius:10px; background:#fff; border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--g800); margin-bottom:10px; }
        .cp-right-title { font-size:13.5px; font-weight:700; color:var(--t1); margin-bottom:5px; }
        .cp-right-desc { font-size:12px; color:var(--t3); line-height:1.55; }

        /* Purposes */
        .cp-purpose { display:flex; gap:13px; align-items:flex-start; padding:13px 16px; border-radius:var(--r-md); border:1px solid var(--border); background:var(--sand); }
        .cp-purpose-ico { width:34px; height:34px; border-radius:9px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .cp-purpose-title { font-size:13.5px; font-weight:700; color:var(--t1); margin-bottom:3px; }
        .cp-purpose-desc  { font-size:12.5px; color:var(--t3); line-height:1.55; }

        /* Points list */
        .cp-points { display:flex; flex-direction:column; gap:9px; }
        .cp-point { display:flex; align-items:flex-start; gap:10px; font-size:14px; color:var(--t2); line-height:1.6; }
        .cp-point-dot { width:20px; height:20px; border-radius:50%; background:var(--g100); border:1px solid var(--g200); display:flex; align-items:center; justify-content:center; color:var(--g800); flex-shrink:0; margin-top:2px; }

        /* Data types */
        .cp-data-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
        .cp-data-item { padding:12px 14px; border-radius:var(--r-sm); background:var(--sand); border:1px solid var(--border); }
        .cp-data-tag { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.4px; color:var(--g700); margin-bottom:4px; }
        .cp-data-val { font-size:13px; color:var(--t1); font-weight:600; }

        /* Retention banner */
        .cp-retention { background:linear-gradient(135deg, var(--g900), #0f7832); border-radius:var(--r-lg); padding:22px 24px; display:flex; align-items:center; gap:16px; }
        .cp-retention-ico { width:46px; height:46px; border-radius:12px; background:rgba(255,255,255,.12); display:flex; align-items:center; justify-content:center; color:#fff; flex-shrink:0; }
        .cp-retention-title { font-size:15px; font-weight:700; color:#fff; margin-bottom:3px; }
        .cp-retention-sub { font-size:12.5px; color:rgba(255,255,255,.65); line-height:1.55; }

        /* Contact banner */
        .cp-contact-banner { background:var(--g50); border:1.5px solid var(--g200); border-radius:var(--r-lg); padding:20px 24px; display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap; }
        .cp-contact-title { font-size:15px; font-weight:700; color:var(--g800); margin-bottom:4px; }
        .cp-contact-desc { font-size:13px; color:var(--t2); }
        .cp-contact-link { display:inline-flex; align-items:center; gap:8px; background:var(--g800); color:#fff; font-size:13px; font-weight:700; padding:10px 20px; border-radius:99px; text-decoration:none; transition:all .2s; font-family:'Plus Jakarta Sans'; white-space:nowrap; }
        .cp-contact-link:hover { background:var(--g700); transform:translateY(-1px); }

        /* Definitions */
        .cp-def { padding:13px 16px; border-radius:var(--r-sm); border:1px solid var(--border); }
        .cp-def:nth-child(even) { background:var(--sand); }
        .cp-def-term { font-size:13.5px; font-weight:700; color:var(--g800); margin-bottom:3px; }
        .cp-def-desc { font-size:12.5px; color:var(--t3); line-height:1.55; }

        /* Section anchor offset */
        .cp-anchor { scroll-margin-top:96px; }

        @media(max-width:960px) { .cp-layout { grid-template-columns:1fr } .cp-nav { position:static } }
        @media(max-width:640px) {
          .cp-layout { padding:28px 20px }
          .cp-hero { padding:52px 20px 60px }
          .cp-rights-grid, .cp-data-grid { grid-template-columns:1fr }
          .cp-card-body { padding:20px }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="cp-hero">
        <div className="cp-hero-grid" />
        <div className="cp-hero-orb" />
        <div className="cp-hero-inner">
          <div className="cp-hero-tag">
            <FiShield size={12} /> Politique de confidentialité
          </div>
          <h1 className="cp-hero-title">
            Vos données, <em>notre responsabilité</em>
          </h1>
          <p className="cp-hero-desc">
            GhilaDelivery s'engage à protéger vos données personnelles conformément au RGPD
            et à la Loi marocaine n° 2013-450 relative à la protection des données.
          </p>
          <div className="cp-hero-meta">
            <span className="cp-hero-chip"><FiClock size={13}/> Dernière mise à jour : Janvier 2025</span>
            <span className="cp-hero-chip"><FiGlobe size={13}/> GhilaDelivery SARL — Agadir, Maroc</span>
            <span className="cp-hero-chip"><FiMail size={13}/> privacy@ghiladelivery.ma</span>
          </div>
        </div>
      </section>

      {/* ── LAYOUT ── */}
      <div className="cp-layout">

        {/* ── SIDEBAR ── */}
        <nav className="cp-nav">
          <p className="cp-nav-label">Navigation</p>
          {SECTIONS.map(s => (
            <a key={s.id} href={`#${s.id}`} className="cp-nav-item">
              {s.label} <FiChevronRight size={13}/>
            </a>
          ))}
          <div className="cp-nav-contact">
            <p>Une question ?</p>
            <a href="mailto:privacy@ghiladelivery.ma">privacy@ghiladelivery.ma</a>
          </div>
        </nav>

        {/* ── CONTENT ── */}
        <div className="cp-content">

          {/* ── 1. PORTÉE ── */}
          <div id="portee" className="cp-card cp-anchor">
            <div className="cp-card-hd">
              <div className="cp-card-hd-ico"><MdOutlinePrivacyTip size={22}/></div>
              <div>
                <p className="cp-card-title">Portée & Objectif</p>
                <p className="cp-card-sub">Section 1 — Notre engagement envers votre vie privée</p>
              </div>
            </div>
            <div className="cp-card-body">
              <div className="cp-highlight">
                GhilaDelivery s'engage à respecter la vie privée de ses utilisateurs, livreurs, partenaires,
                investisseurs, candidats, prospects et visiteurs — et à protéger leurs données personnelles.
              </div>
              <p className="cp-p">
                Cette politique de confidentialité fournit des informations sur le traitement des données personnelles
                en conformité avec la <strong>Loi n° 2013-450</strong> et le <strong>Règlement Général sur la Protection des Données (RGPD)</strong>.
              </p>
              <p className="cp-p">
                Vous pouvez exercer vos droits via notre site web : <strong>Nous contacter → Politiques</strong>,
                ou depuis l'application : <strong>Aide → Sans rapport avec une commande → Politiques</strong>.
              </p>
              <div className="cp-contact-banner">
                <div>
                  <p className="cp-contact-title">Correspondant à la Protection des Données</p>
                  <p className="cp-contact-desc">Pour toute question relative à cette politique de confidentialité</p>
                </div>
                <a href="mailto:privacy@ghiladelivery.ma" className="cp-contact-link">
                  <FiMail size={14}/> privacy@ghiladelivery.ma
                </a>
              </div>
            </div>
          </div>

          {/* ── 2. VOS DROITS ── */}
          <div id="droits" className="cp-card cp-anchor">
            <div className="cp-card-hd">
              <div className="cp-card-hd-ico"><FiShield size={22}/></div>
              <div>
                <p className="cp-card-title">Vos Droits</p>
                <p className="cp-card-sub">Section 2 — Droits relatifs à vos données personnelles</p>
              </div>
            </div>
            <div className="cp-card-body">
              <p className="cp-p">
                Vous pouvez exercer vos droits <strong>gratuitement à tout moment</strong> en écrivant à
                <strong> privacy@ghiladelivery.ma</strong> ou via le formulaire disponible sur notre site.
              </p>
              <p className="cp-slabel">Vos droits disponibles</p>
              <div className="cp-rights-grid">
                {RIGHTS.map((r, i) => (
                  <div key={i} className="cp-right-card">
                    <div className="cp-right-ico">{r.ico}</div>
                    <p className="cp-right-title">{r.title}</p>
                    <p className="cp-right-desc">{r.desc}</p>
                  </div>
                ))}
              </div>
              <div className="cp-highlight">
                Vous pouvez à tout moment vous opposer au profilage en envoyant un e-mail à
                privacy@ghiladelivery.ma. La désactivation des notifications push désactivera également
                les notifications de statut de commande.
              </div>
            </div>
          </div>

          {/* ── 3. UTILISATEURS ── */}
          <div id="utilisateurs" className="cp-card cp-anchor">
            <div className="cp-card-hd">
              <div className="cp-card-hd-ico"><FiUser size={22}/></div>
              <div>
                <p className="cp-card-title">Informations pour les Utilisateurs</p>
                <p className="cp-card-sub">Section 3 — Clients de la plateforme GhilaDelivery</p>
              </div>
            </div>
            <div className="cp-card-body">
              <p className="cp-slabel">Finalités du traitement</p>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {[
                  { ico:<MdOutlineGavel size={17}/>,       bg:"#fef2f2", col:"#dc2626", title:"Finalités légales",                 desc:"Prévention des fraudes, conformité aux réglementations, traitement des demandes et défense des actions en justice." },
                  { ico:<MdOutlineBusinessCenter size={17}/>, bg:"#eff6ff", col:"#1d4ed8", title:"Finalités contractuelles",      desc:"Création de compte, localisation des partenaires, traitement des paiements, service client, envoi des reçus." },
                  { ico:<FiLock size={17}/>,               bg:"#f0fdf4", col:"#16a34a", title:"Finalités de sécurité",             desc:"Prévention et détection des activités malveillantes, surveillance des fraudes." },
                  { ico:<MdOutlineBarChart size={17}/>,    bg:"#fafaf0", col:"#d97706", title:"Finalités statistiques",            desc:"Analyse des tendances et comportements d'achat pour améliorer les services." },
                  { ico:<MdOutlineCampaign size={17}/>,    bg:"#fdf4ff", col:"#9333ea", title:"Finalités marketing",               desc:"Offres, promotions, programme de fidélité, communications personnalisées." },
                ].map((p, i) => (
                  <div key={i} className="cp-purpose">
                    <div className="cp-purpose-ico" style={{ background:p.bg, color:p.col }}>{p.ico}</div>
                    <div>
                      <p className="cp-purpose-title">{p.title}</p>
                      <p className="cp-purpose-desc">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="cp-slabel" style={{ marginTop:4 }}>Données collectées</p>
              <div className="cp-data-grid">
                {[
                  { tag:"Identité",    val:"Nom, adresse e-mail, téléphone"              },
                  { tag:"Paiement",    val:"Détails carte bancaire"                      },
                  { tag:"Localisation",val:"Adresse de livraison, géolocalisation"       },
                  { tag:"Navigation",  val:"Adresse IP, navigateur, système d'exploitation" },
                  { tag:"Cookies",     val:"Navigation et statistiques"                  },
                  { tag:"Commandes",   val:"Historique et incidents de commandes"        },
                ].map((d, i) => (
                  <div key={i} className="cp-data-item">
                    <p className="cp-data-tag">{d.tag}</p>
                    <p className="cp-data-val">{d.val}</p>
                  </div>
                ))}
              </div>
              <div className="cp-retention">
                <div className="cp-retention-ico"><FiClock size={22}/></div>
                <div>
                  <p className="cp-retention-title">Conservation des données — max. 15 ans</p>
                  <p className="cp-retention-sub">Pendant toute la durée de la relation contractuelle et jusqu'à 15 ans après sa fin, conformément aux obligations légales.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── 4. LIVREURS ── */}
          <div id="livreurs" className="cp-card cp-anchor">
            <div className="cp-card-hd">
              <div className="cp-card-hd-ico"><MdOutlineDeliveryDining size={22}/></div>
              <div>
                <p className="cp-card-title">Informations pour les Livreurs</p>
                <p className="cp-card-sub">Section 4 — Personnel de livraison partenaire</p>
              </div>
            </div>
            <div className="cp-card-body">
              <p className="cp-p">
                GhilaDelivery collecte les données des livreurs nécessaires à la gestion de leur activité,
                à l'exécution des livraisons et au respect des obligations légales.
              </p>
              <p className="cp-slabel">Données collectées</p>
              <div className="cp-data-grid">
                {[
                  { tag:"Identité",     val:"Nom, prénom, date de naissance, CIN/Passeport" },
                  { tag:"Contact",      val:"Téléphone, adresse e-mail"                     },
                  { tag:"Bancaire",     val:"Informations de paiement et de facturation"    },
                  { tag:"Véhicule",     val:"Permis de conduire, carte grise, assurance"    },
                  { tag:"Géolocalisation",val:"Position GPS en temps réel"                 },
                  { tag:"Sécurité",     val:"Vidéosurveillance, signature, photo"           },
                ].map((d, i) => (
                  <div key={i} className="cp-data-item">
                    <p className="cp-data-tag">{d.tag}</p>
                    <p className="cp-data-val">{d.val}</p>
                  </div>
                ))}
              </div>
              <p className="cp-slabel" style={{ marginTop:4 }}>Partage des données</p>
              <div className="cp-points">
                {[
                  "Établissements partenaires pour l'exécution des livraisons",
                  "Clients ayant passé une commande (nom, position en temps réel)",
                  "Autorités gouvernementales, fiscales et judiciaires si requis",
                  "Sociétés du groupe GhilaDelivery pour la gestion contractuelle",
                  "Compagnies d'assurance pour la gestion des sinistres",
                ].map((p, i) => (
                  <div key={i} className="cp-point">
                    <div className="cp-point-dot"><FiCheck size={10}/></div>
                    {p}
                  </div>
                ))}
              </div>
              <div className="cp-retention">
                <div className="cp-retention-ico"><FiClock size={22}/></div>
                <div>
                  <p className="cp-retention-title">Conservation des données — max. 15 ans</p>
                  <p className="cp-retention-sub">Pendant la durée contractuelle et jusqu'à 15 ans après, pour conformité légale, fiscale et sociale.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── 5. PARTENAIRES ── */}
          <div id="partenaires" className="cp-card cp-anchor">
            <div className="cp-card-hd">
              <div className="cp-card-hd-ico"><TbBuildingStore size={22}/></div>
              <div>
                <p className="cp-card-title">Informations pour les Partenaires</p>
                <p className="cp-card-sub">Section 5 — Commerces et restaurants partenaires</p>
              </div>
            </div>
            <div className="cp-card-body">
              <p className="cp-p">
                Pour les partenaires (restaurants, supermarchés, commerces), GhilaDelivery collecte
                uniquement les données nécessaires au maintien de la <strong>relation commerciale</strong>
                et à la fourniture du service client.
              </p>
              <p className="cp-slabel">Données collectées</p>
              <div className="cp-points">
                {[
                  "Données d'inscription : nom d'utilisateur, adresse e-mail",
                  "Numéro de téléphone pour les communications commerciales",
                  "Transcriptions des conversations avec le service client",
                  "Informations fournies dans vos demandes et consultations",
                ].map((p, i) => (
                  <div key={i} className="cp-point">
                    <div className="cp-point-dot"><FiCheck size={10}/></div>
                    {p}
                  </div>
                ))}
              </div>
              <div className="cp-retention">
                <div className="cp-retention-ico"><FiClock size={22}/></div>
                <div>
                  <p className="cp-retention-title">Conservation — max. 15 ans après la fin du contrat</p>
                  <p className="cp-retention-sub">Pour respecter les obligations légales, fiscales et sociales applicables.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── 6. INVESTISSEURS + CANDIDATS ── */}
          <div id="investisseurs" className="cp-card cp-anchor">
            <div className="cp-card-hd">
              <div className="cp-card-hd-ico"><MdOutlineTrendingUp size={22}/></div>
              <div>
                <p className="cp-card-title">Investisseurs & Candidats</p>
                <p className="cp-card-sub">Sections 6 & 7 — Investisseurs et candidats à l'emploi</p>
              </div>
            </div>
            <div className="cp-card-body">

              <div>
                <p className="cp-slabel">Investisseurs</p>
                <div className="cp-points" style={{ marginTop:12 }}>
                  {[
                    "Diligence raisonnable et conformité réglementaire",
                    "Formalisation de la relation d'investissement",
                    "Informations sur les résultats et questions d'entreprise",
                  ].map((p, i) => (
                    <div key={i} className="cp-point">
                      <div className="cp-point-dot"><FiCheck size={10}/></div>
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              <div id="candidats">
                <p className="cp-slabel">Candidats à un emploi</p>
                <div className="cp-points" style={{ marginTop:12 }}>
                  {[
                    "Évaluation de votre aptitude via entretiens, tests et vérification de références",
                    "Historique académique, expérience professionnelle, qualifications",
                    "CV, évaluations de compétences, résultats de tests",
                    "Conservation 2 ans après la fin du processus de sélection",
                  ].map((p, i) => (
                    <div key={i} className="cp-point">
                      <div className="cp-point-dot"><FiCheck size={10}/></div>
                      {p}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* ── 7. SÉCURITÉ & TRANSFERTS ── */}
          <div id="securite" className="cp-card cp-anchor">
            <div className="cp-card-hd">
              <div className="cp-card-hd-ico"><FiLock size={22}/></div>
              <div>
                <p className="cp-card-title">Sécurité & Transferts Internationaux</p>
                <p className="cp-card-sub">Sections 8 & 9 — Protection et transfert des données</p>
              </div>
            </div>
            <div className="cp-card-body">
              <div className="cp-highlight">
                GhilaDelivery a pris les mesures de sécurité recommandées par la Commission européenne
                pour protéger vos données contre toute altération, perte ou accès non autorisé.
              </div>
              <p className="cp-slabel">Mesures de sécurité</p>
              <div className="cp-points">
                {[
                  "Chiffrement des données en transit et au repos",
                  "Contrôle d'accès strict aux données personnelles",
                  "Surveillance continue des activités malveillantes",
                  "Aucune décision automatisée sans intervention humaine",
                  "Profilage limité aux fins d'amélioration du service uniquement",
                ].map((p, i) => (
                  <div key={i} className="cp-point">
                    <div className="cp-point-dot"><FiCheck size={10}/></div>
                    {p}
                  </div>
                ))}
              </div>
              <p className="cp-slabel" style={{ marginTop:4 }}>Transferts internationaux</p>
              <p className="cp-p">
                Lors du choix des prestataires de services, GhilaDelivery peut transférer vos données
                en dehors du Maroc. Dans ce cas, nous nous assurons que ces prestataires respectent
                les <strong>clauses types établies par la Commission européenne</strong> et traitent
                vos données conformément à nos instructions.
              </p>
              <div className="cp-purpose" style={{ marginTop:4 }}>
                <div className="cp-purpose-ico" style={{ background:"#fef2f2", color:"#dc2626" }}>
                  <FiAlertTriangle size={17}/>
                </div>
                <div>
                  <p className="cp-purpose-title">Recours en cas de violation</p>
                  <p className="cp-purpose-desc">
                    Si vous estimez que GhilaDelivery enfreint la loi sur la protection des données,
                    contactez-nous à privacy@ghiladelivery.ma ou saisissez l'autorité compétente.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── 8. DÉFINITIONS ── */}
          <div id="definitions" className="cp-card cp-anchor">
            <div className="cp-card-hd">
              <div className="cp-card-hd-ico"><TbFileDescription size={22}/></div>
              <div>
                <p className="cp-card-title">Définitions</p>
                <p className="cp-card-sub">Section 10 — Glossaire des termes utilisés</p>
              </div>
            </div>
            <div className="cp-card-body">
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {[
                  { term:"Responsable du traitement",       def:"Entité déterminant les finalités et moyens du traitement des données personnelles."                },
                  { term:"RGPD",                            def:"Règlement Général sur la Protection des Données (UE) 2016/679."                                    },
                  { term:"Livreur",                         def:"Professionnel indépendant chargé de fournir des services de livraison via la plateforme."          },
                  { term:"Partenaire",                      def:"Magasins locaux ou prestataires proposant des produits ou services sur la plateforme GhilaDelivery."},
                  { term:"Données à caractère personnel",   def:"Toute information concernant directement ou indirectement une personne physique identifiable."      },
                  { term:"Profilage",                       def:"Construction et application de profils d'utilisateurs basés sur l'analyse de leurs données."       },
                  { term:"Plateforme",                      def:"Site web et application mobile GhilaDelivery."                                                     },
                  { term:"Utilisateur",                     def:"Toute personne inscrite sur le site web ou l'application de GhilaDelivery."                        },
                  { term:"Personne concernée",              def:"Toute personne dont les données sont collectées ou traitées par GhilaDelivery."                    },
                ].map((d, i) => (
                  <div key={i} className="cp-def">
                    <p className="cp-def-term">{d.term}</p>
                    <p className="cp-def-desc">{d.def}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── CONTACT FOOTER ── */}
          <div className="cp-contact-banner">
            <div>
              <p className="cp-contact-title">Des questions sur cette politique ?</p>
              <p className="cp-contact-desc">
                Notre correspondant à la protection des données est disponible pour répondre à toutes vos questions.
              </p>
            </div>
            <a href="mailto:privacy@ghiladelivery.ma" className="cp-contact-link">
              <FiMail size={14}/> Contacter le DPO
            </a>
          </div>

        </div>
      </div>
    </>
  );
}