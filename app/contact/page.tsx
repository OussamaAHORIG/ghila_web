"use client";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import {
  FiMail, FiPhone, FiMapPin, FiSend, FiUser,
  FiMessageSquare, FiCheckCircle, FiArrowRight,
  FiClock, FiShield,
} from "react-icons/fi";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1600);
  };

  return (
    <>
      <Navbar />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

        :root {
          --g900:#021a0b; --g800:#0c5827; --g700:#107832; --g600:#169040;
          --g500:#20b574; --g400:#3ecf8e; --g200:#9de8bb; --g100:#d9f7e8; --g50:#f0fbf4;
          --sand:#f9f5ef; --cream:#fffdf9;
          --t1:#0d1a0f; --t2:#3d5244; --t3:#8aa090;
          --border:#e4ece5; --border2:#c8ddd0;
          --r-sm:10px; --r-md:16px; --r-lg:24px; --r-xl:32px;
          --s1:0 1px 3px rgba(0,0,0,.05),0 4px 16px rgba(0,0,0,.04);
          --s2:0 8px 40px rgba(0,0,0,.08);
          --s3:0 20px 60px rgba(12,88,39,.12);
        }

        *,*::before,*::after { box-sizing:border-box; margin:0; padding:0; }
        body { font-family:'Plus Jakarta Sans',sans-serif; background:var(--cream); color:var(--t1); }

        /* ── HERO ── */
        .ct-hero {
          background:linear-gradient(145deg, var(--g900) 0%, #0c5827 50%, #117a38 100%);
          padding:72px 40px 80px; position:relative; overflow:hidden;
        }
        .ct-hero-grid {
          position:absolute; inset:0;
          background-image:linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
            linear-gradient(90deg,rgba(255,255,255,.04) 1px, transparent 1px);
          background-size:60px 60px;
        }
        .ct-hero-orb {
          position:absolute; width:600px; height:600px; border-radius:50%;
          background:radial-gradient(circle, rgba(32,181,116,.18), transparent 70%);
          top:-150px; right:-100px; pointer-events:none;
        }
        .ct-hero-orb2 {
          position:absolute; width:300px; height:300px; border-radius:50%;
          background:radial-gradient(circle, rgba(32,181,116,.1), transparent 70%);
          bottom:-80px; left:5%; pointer-events:none;
        }
        .ct-hero-inner { max-width:760px; margin:0 auto; position:relative; z-index:1; text-align:center; }
        .ct-hero-tag {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.18);
          color:rgba(255,255,255,.8); font-size:11.5px; font-weight:600;
          letter-spacing:.5px; text-transform:uppercase;
          padding:6px 15px; border-radius:99px; margin-bottom:20px;
        }
        .ct-hero-title {
          font-family:'Playfair Display',serif;
          font-size:clamp(32px,5vw,54px); font-weight:900;
          color:#fff; line-height:1.1; margin-bottom:16px;
        }
        .ct-hero-title em { font-style:italic; color:var(--g200); }
        .ct-hero-desc { font-size:15.5px; color:rgba(255,255,255,.6); line-height:1.75; }

        /* ── LAYOUT ── */
        .ct-layout {
          max-width:1100px; margin:0 auto; padding:52px 40px;
          display:grid; grid-template-columns:1fr 1.55fr; gap:32px; align-items:start;
        }

        /* ── INFO COLUMN ── */
        .ct-info { display:flex; flex-direction:column; gap:16px; }

        .ct-info-card {
          background:#fff; border-radius:var(--r-xl);
          border:1px solid var(--border); box-shadow:var(--s1); overflow:hidden;
        }
        .ct-info-hd {
          padding:22px 26px 18px; border-bottom:1px solid var(--border);
        }
        .ct-info-hd-title {
          font-family:'Playfair Display',serif; font-size:20px; font-weight:800; color:var(--t1);
          margin-bottom:4px;
        }
        .ct-info-hd-sub { font-size:12.5px; color:var(--t3); }

        .ct-contact-items { padding:20px 26px; display:flex; flex-direction:column; gap:16px; }
        .ct-contact-item { display:flex; align-items:flex-start; gap:14px; }
        .ct-contact-ico {
          width:42px; height:42px; border-radius:13px;
          background:var(--g50); border:1px solid var(--g100);
          display:flex; align-items:center; justify-content:center;
          color:var(--g800); flex-shrink:0;
        }
        .ct-contact-label { font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.5px; color:var(--t3); margin-bottom:3px; }
        .ct-contact-val { font-size:14px; font-weight:600; color:var(--t1); line-height:1.4; }
        .ct-contact-val a { color:var(--g800); text-decoration:none; }
        .ct-contact-val a:hover { text-decoration:underline; }

        /* Hours card */
        .ct-hours { padding:18px 26px; display:flex; flex-direction:column; gap:10px; }
        .ct-hour-row { display:flex; justify-content:space-between; align-items:center; font-size:13.5px; }
        .ct-hour-day { color:var(--t2); font-weight:500; }
        .ct-hour-time { color:var(--t1); font-weight:700; }
        .ct-hour-badge {
          font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:.4px;
          padding:3px 9px; border-radius:99px; background:var(--g100); color:var(--g800);
        }
        .ct-hour-badge.closed { background:#fef2f2; color:#dc2626; }

        /* Trust strip */
        .ct-trust {
          background:linear-gradient(135deg, var(--g900), #0f7832);
          border-radius:var(--r-xl); padding:20px 24px;
          display:flex; align-items:center; gap:14px;
        }
        .ct-trust-ico {
          width:44px; height:44px; border-radius:12px;
          background:rgba(255,255,255,.12); display:flex; align-items:center;
          justify-content:center; color:#fff; flex-shrink:0;
        }
        .ct-trust-title { font-size:14px; font-weight:700; color:#fff; margin-bottom:3px; }
        .ct-trust-sub { font-size:12px; color:rgba(255,255,255,.65); line-height:1.5; }

        /* ── FORM COLUMN ── */
        .ct-form-card {
          background:#fff; border-radius:var(--r-xl);
          border:1px solid var(--border); box-shadow:var(--s2); overflow:hidden;
          position:sticky; top:88px;
        }
        .ct-form-hd {
          padding:26px 32px 22px; border-bottom:1px solid var(--border);
          background:linear-gradient(135deg, var(--g50), #fff);
        }
        .ct-form-hd-title {
          font-family:'Playfair Display',serif; font-size:22px; font-weight:800; color:var(--t1);
          margin-bottom:5px;
        }
        .ct-form-hd-sub { font-size:13px; color:var(--t3); }

        .ct-form-body { padding:28px 32px; display:flex; flex-direction:column; gap:20px; }

        .ct-field { display:flex; flex-direction:column; gap:7px; }
        .ct-field-row { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
        .ct-label {
          font-size:12px; font-weight:700; text-transform:uppercase;
          letter-spacing:.5px; color:var(--t2);
          display:flex; align-items:center; gap:6px;
        }
        .ct-label svg { color:var(--g700); }
        .ct-input, .ct-textarea, .ct-select {
          width:100%; padding:12px 16px;
          border:1.5px solid var(--border); border-radius:var(--r-md);
          font-family:'Plus Jakarta Sans',sans-serif; font-size:14px; color:var(--t1);
          background:var(--cream); transition:all .2s; outline:none;
          appearance:none;
        }
        .ct-input::placeholder, .ct-textarea::placeholder { color:var(--t3); }
        .ct-input:focus, .ct-textarea:focus, .ct-select:focus {
          border-color:var(--g500); background:#fff;
          box-shadow:0 0 0 4px rgba(32,181,116,.12);
        }
        .ct-textarea { resize:vertical; min-height:130px; line-height:1.7; }

        /* Subject pills */
        .ct-subjects { display:flex; flex-wrap:wrap; gap:8px; }
        .ct-subject-btn {
          padding:7px 15px; border-radius:99px; border:1.5px solid var(--border);
          font-size:12.5px; font-weight:600; color:var(--t2);
          background:var(--cream); cursor:pointer; transition:all .18s;
          font-family:'Plus Jakarta Sans',sans-serif;
        }
        .ct-subject-btn:hover { border-color:var(--g400); color:var(--g800); background:var(--g50); }
        .ct-subject-btn.selected { border-color:var(--g500); color:var(--g800); background:var(--g100); }

        /* Submit */
        .ct-submit {
          width:100%; padding:15px 24px;
          background:linear-gradient(135deg, var(--g800), var(--g600));
          color:#fff; border:none; border-radius:var(--r-md);
          font-family:'Plus Jakarta Sans',sans-serif;
          font-size:15px; font-weight:800; cursor:pointer;
          display:flex; align-items:center; justify-content:center; gap:10px;
          transition:all .22s; letter-spacing:.2px;
          box-shadow:0 4px 20px rgba(12,88,39,.3);
        }
        .ct-submit:hover { background:linear-gradient(135deg, var(--g700), var(--g500)); transform:translateY(-1px); box-shadow:0 8px 28px rgba(12,88,39,.35); }
        .ct-submit:active { transform:translateY(0); }
        .ct-submit.loading { opacity:.75; cursor:not-allowed; pointer-events:none; }

        /* Spinner */
        @keyframes spin { to { transform:rotate(360deg); } }
        .ct-spinner {
          width:18px; height:18px; border-radius:50%;
          border:2.5px solid rgba(255,255,255,.3); border-top-color:#fff;
          animation:spin .7s linear infinite; flex-shrink:0;
        }

        /* Success */
        .ct-success {
          padding:48px 32px; display:flex; flex-direction:column;
          align-items:center; justify-content:center; text-align:center; gap:16px;
          min-height:400px;
        }
        .ct-success-ico {
          width:72px; height:72px; border-radius:50%;
          background:var(--g100); border:2px solid var(--g200);
          display:flex; align-items:center; justify-content:center;
          color:var(--g700); font-size:28px;
        }
        @keyframes popIn { 0%{transform:scale(.6);opacity:0} 80%{transform:scale(1.08)} 100%{transform:scale(1);opacity:1} }
        .ct-success-ico { animation:popIn .5s ease forwards; }
        .ct-success-title { font-family:'Playfair Display',serif; font-size:24px; font-weight:800; color:var(--t1); }
        .ct-success-desc { font-size:14.5px; color:var(--t3); line-height:1.7; max-width:340px; }
        .ct-success-back {
          display:inline-flex; align-items:center; gap:8px; margin-top:8px;
          padding:11px 22px; border-radius:99px;
          background:var(--g800); color:#fff;
          font-size:13px; font-weight:700; cursor:pointer; border:none;
          font-family:'Plus Jakarta Sans',sans-serif; transition:all .2s;
        }
        .ct-success-back:hover { background:var(--g700); }

        /* Divider */
        .ct-divider { height:1px; background:var(--border); }

        /* Privacy note */
        .ct-privacy {
          display:flex; align-items:center; gap:8px;
          font-size:12px; color:var(--t3); line-height:1.5;
        }
        .ct-privacy svg { color:var(--g700); flex-shrink:0; }

        @media(max-width:900px) {
          .ct-layout { grid-template-columns:1fr; }
          .ct-form-card { position:static; }
        }
        @media(max-width:560px) {
          .ct-layout { padding:28px 20px; }
          .ct-hero { padding:52px 20px 60px; }
          .ct-field-row { grid-template-columns:1fr; }
          .ct-form-body { padding:22px 20px; }
        }
      `}</style>

      {/* HERO */}
      <section className="ct-hero">
        <div className="ct-hero-grid" />
        <div className="ct-hero-orb" />
        <div className="ct-hero-orb2" />
        <div className="ct-hero-inner">
          <div className="ct-hero-tag">
            <FiMail size={12} /> Contactez-nous
          </div>
          <h1 className="ct-hero-title">
            Nous sommes à <em>votre écoute</em>
          </h1>
          <p className="ct-hero-desc">
            Une question, un problème ou une suggestion ? Notre équipe vous répond sous 24h.
          </p>
        </div>
      </section>

      {/* LAYOUT */}
      <div className="ct-layout">

        {/* INFO COLUMN */}
        <div className="ct-info">

          {/* Contact details */}
          <div className="ct-info-card">
            <div className="ct-info-hd">
              <p className="ct-info-hd-title">Nos coordonnées</p>
              <p className="ct-info-hd-sub">Retrouvez-nous via ces canaux</p>
            </div>
            <div className="ct-contact-items">
              <div className="ct-contact-item">
                <div className="ct-contact-ico"><FiMail size={18}/></div>
                <div>
                  <p className="ct-contact-label">E-mail</p>
                  <p className="ct-contact-val"><a href="mailto:contact@ghiladelivery.ma">contact@ghiladelivery.ma</a></p>
                  <p className="ct-contact-val"><a href="mailto:privacy@ghiladelivery.ma">privacy@ghiladelivery.ma</a></p>
                </div>
              </div>
              <div className="ct-contact-item">
                <div className="ct-contact-ico"><FiPhone size={18}/></div>
                <div>
                  <p className="ct-contact-label">Téléphone</p>
                  <p className="ct-contact-val"><a href="tel:+212600000000">+212 6 00 00 00 00</a></p>
                </div>
              </div>
              <div className="ct-contact-item">
                <div className="ct-contact-ico"><FiMapPin size={18}/></div>
                <div>
                  <p className="ct-contact-label">Adresse</p>
                  <p className="ct-contact-val">GhilaDelivery SARL<br/>Agadir, Maroc</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="ct-info-card">
            <div className="ct-info-hd">
              <p className="ct-info-hd-title">Horaires du support</p>
              <p className="ct-info-hd-sub">Disponibilité de notre équipe</p>
            </div>
            <div className="ct-hours">
              {[
                { day:"Lundi – Vendredi", time:"8h00 – 22h00", open:true  },
                { day:"Samedi",           time:"9h00 – 20h00", open:true  },
                { day:"Dimanche",         time:"Fermé",         open:false },
              ].map((h, i) => (
                <div key={i} className="ct-hour-row">
                  <span className="ct-hour-day">{h.day}</span>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span className="ct-hour-time">{h.open ? h.time : ""}</span>
                    <span className={`ct-hour-badge${h.open ? "" : " closed"}`}>
                      {h.open ? "Ouvert" : "Fermé"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trust */}
          <div className="ct-trust">
            <div className="ct-trust-ico"><FiShield size={22}/></div>
            <div>
              <p className="ct-trust-title">Réponse garantie sous 24h</p>
              <p className="ct-trust-sub">Toutes vos demandes sont traitées avec soin par notre équipe dédiée.</p>
            </div>
          </div>

        </div>

        {/* FORM COLUMN */}
        <div className="ct-form-card">
          {sent ? (
            <div className="ct-success">
              <div className="ct-success-ico"><FiCheckCircle size={34}/></div>
              <p className="ct-success-title">Message envoyé !</p>
              <p className="ct-success-desc">
                Merci de nous avoir contactés. Notre équipe vous répondra dans les plus brefs délais.
              </p>
              <button className="ct-success-back" onClick={() => { setSent(false); setForm({ name:"", email:"", subject:"", message:"" }); }}>
                <FiArrowRight size={14}/> Envoyer un autre message
              </button>
            </div>
          ) : (
            <>
              <div className="ct-form-hd">
                <p className="ct-form-hd-title">Envoyez-nous un message</p>
                <p className="ct-form-hd-sub">Remplissez le formulaire et nous vous répondrons rapidement.</p>
              </div>
              <div className="ct-form-body">

                {/* Name + Email */}
                <div className="ct-field-row">
                  <div className="ct-field">
                    <label className="ct-label"><FiUser size={13}/> Nom complet</label>
                    <input
                      className="ct-input"
                      placeholder="Votre nom"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    />
                  </div>
                  <div className="ct-field">
                    <label className="ct-label"><FiMail size={13}/> Adresse e-mail</label>
                    <input
                      className="ct-input"
                      type="email"
                      placeholder="vous@email.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Subject pills */}
                <div className="ct-field">
                  <label className="ct-label"><FiMessageSquare size={13}/> Sujet</label>
                  <div className="ct-subjects">
                    {["Commande", "Livraison", "Partenariat", "Facturation", "Autre"].map(s => (
                      <button
                        key={s}
                        className={`ct-subject-btn${form.subject === s ? " selected" : ""}`}
                        onClick={() => setForm(f => ({ ...f, subject: f.subject === s ? "" : s }))}
                        type="button"
                      >{s}</button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div className="ct-field">
                  <label className="ct-label"><FiMessageSquare size={13}/> Message</label>
                  <textarea
                    className="ct-textarea"
                    placeholder="Tapez votre message ici…"
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  />
                </div>

                <div className="ct-divider" />

                {/* Privacy */}
                <p className="ct-privacy">
                  <FiShield size={14}/>
                  Vos données sont traitées conformément à notre politique de confidentialité et ne seront jamais partagées avec des tiers.
                </p>

                {/* Submit */}
                <button
                  className={`ct-submit${loading ? " loading" : ""}`}
                  onClick={handleSubmit}
                  type="button"
                  disabled={loading}
                >
                  {loading
                    ? <><div className="ct-spinner"/> Envoi en cours…</>
                    : <><FiSend size={16}/> Envoyer le message</>
                  }
                </button>

              </div>
            </>
          )}
        </div>

      </div>
    </>
  );
}