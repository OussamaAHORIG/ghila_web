"use client";
import { useState } from "react";
import Image from "next/image";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      console.log("Subscribed:", email);
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer style={styles.footer}>
      <style jsx>{`
        /* --- Inputs & UI --- */
        .newsletter-input {
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .newsletter-input:focus {
          box-shadow: 0 0 0 4px rgba(242, 210, 0, 0.15); /* Ombre portée très subtile */
        }
        
        .submit-btn {
          transition: transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .submit-btn:hover {
          transform: scale(1.05);
          filter: brightness(1.1);
        }
        .submit-btn:active {
          transform: scale(0.95);
        }

        .social-icon {
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .social-icon:hover {
          transform: translateY(-3px); /* Levitation légère au lieu du scale */
          background-color: #f2d200 !important;
        }
        .social-icon:hover svg path {
            fill: #042f1a;
        }

        /* --- ANIMATION "PRO" DES LIENS --- */
        .footer-link {
          position: relative;
          display: flex;
          align-items: center;
          text-decoration: none;
          /* Transition fluide et "chère" */
          transition: all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
          opacity: 0.8;
          transform: translateX(0);
        }

        /* Le petit chevron invisible à gauche */
        .footer-link::before {
          content: '›';
          position: absolute;
          left: -12px;
          opacity: 0;
          font-weight: bold;
          font-size: 18px;
          color: #f2d200;
          transform: translateX(-5px);
          transition: all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

        /* État au survol */
        .footer-link:hover {
          opacity: 1;
          color: #ffffff !important;
          transform: translateX(12px); /* Le texte se décale pour laisser la place */
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.2); /* Léger glow */
        }

        /* Le chevron apparaît et glisse en place */
        .footer-link:hover::before {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>

      {/* ================= Newsletter ================= */}
      <div style={styles.newsletter}>
        <div style={styles.newsletterCard}>
          <div style={styles.iconCircle}>✉️</div>

          <h2 style={styles.newsletterTitle}>Recevez Notre Newsletter</h2>
          <p style={styles.newsletterSubtitle}>
            Soyez informés de nos nouveautés et récompenses exclusives
          </p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputWrapper}>
              <input
                type="email"
                className="newsletter-input"
                style={styles.input}
                placeholder="Entrez votre adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="submit-btn" style={styles.submitBtn}>
                →
              </button>
            </div>
          </form>

          {subscribed && (
            <p style={styles.successMessage}>
              🎉 Merci pour votre inscription !
            </p>
          )}
        </div>
      </div>

      {/* ================= Main Footer ================= */}
      <div style={styles.mainFooter}>
        <div style={styles.container}>
          {/* Brand */}
          <div style={styles.brandSection}>
            <Image
              src="/image/logo.png"
              alt="Ghila"
              width={140}
              height={70}
              style={{ objectFit: "contain", filter: "brightness(0) invert(1)" }}
            />

            <p style={styles.brandText}>
              Ghila est votre solution tout-en-un ! Révolutionnez votre activité
              en ligne avec nos fonctionnalités pratiques et notre support
              exceptionnel.
            </p>

            {/* ===== Social Media ===== */}
            <div style={styles.socialIcons}>
              <a href="#" className="social-icon" style={styles.socialIcon}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" className="social-icon" style={styles.socialIcon}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.227-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069s-3.584-.012-4.849-.069c-3.227-.148-4.771-1.692-4.919-4.919-.058-1.265-.069-1.645-.069-4.849 0-3.204.012-3.584.069-4.849.148-3.227 1.692-4.771 4.919-4.919 1.265-.058 1.645-.069 4.849-.069zm0 5.838a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm6.406-1.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
                </svg>
              </a>
            </div>

            <div style={styles.appBadges}>
              <Image src="/image/play-store.png" alt="Google Play" width={140} height={42} />
              <Image src="/image/app-store.png" alt="App Store" width={140} height={42} />
            </div>
          </div>

          {/* Links */}
          <div style={styles.linksSection}>
            <h3 style={styles.linksTitle}>Liens rapides</h3>
            <ul style={styles.linksList}>
              <li><a href="/" className="footer-link" style={styles.link}>Accueil</a></li>
              <li><a href="/a-propos" className="footer-link" style={styles.link}>À propos</a></li>
              <li><a href="/contact" className="footer-link" style={styles.link}>Contact</a></li>
              <li><a href="/confidentialite" className="footer-link" style={styles.link}>Confidentialité</a></li>
            </ul>

            <button style={styles.langBtn}>🇫🇷 Français</button>
          </div>
        </div>
      </div>

      <div style={styles.copyright}>
        © 2026 Ghila. Tous droits réservés.
      </div>
    </footer>
  );
}

/* ================= Styles ================= */

const styles = {
  footer: {
    backgroundColor: "#042f1a",
    color: "#ffffff",
    fontFamily: "'Inter', sans-serif",
  },
  newsletter: {
    background: "radial-gradient(circle at top, #0f8a4c, #042f1a)",
    padding: "40px 20px",
    display: "flex",
    justifyContent: "center",
  },
  newsletterCard: {
    background: "rgba(255,255,255,0.06)", // Plus subtil
    backdropFilter: "blur(16px)", // Blur plus fort
    borderRadius: "24px",
    padding: "50px 40px",
    maxWidth: "520px",
    width: "100%",
    textAlign: "center",
    boxShadow: "0 20px 80px rgba(0,0,0,0.4)", // Ombre plus profonde
    border: "1px solid rgba(255,255,255,0.1)", // Bordure fine
  },
  iconCircle: {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    backgroundColor: "#f2d200",
    color: "#042f1a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    margin: "0 auto 18px",
    boxShadow: "0 8px 20px rgba(242, 210, 0, 0.3)", // Glow sur l'icone
  },
  newsletterTitle: {
    fontSize: "30px",
    fontWeight: 800,
    letterSpacing: "-0.5px", // Typo plus serrée "moderne"
  },
  newsletterSubtitle: {
    fontSize: "15px",
    color: "#e0efe7",
    marginBottom: "18px",
    lineHeight: "1.6",
  },
  form: { width: "100%" },
  inputWrapper: {
    display: "flex",
    backgroundColor: "#ffffff",
    borderRadius: "14px",
    padding: "5px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  },
  input: {
    flex: 1,
    padding: "14px 18px",
    border: "none",
    outline: "none",
    fontSize: "15px",
    borderRadius: "12px",
    color: "#1a1a1a",
  },
  submitBtn: {
    backgroundColor: "#f2d200",
    color: "#042f1a",
    width: "52px",
    height: "52px",
    borderRadius: "10px",
    border: "none",
    fontSize: "22px",
    fontWeight: 700,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  successMessage: {
    marginTop: "18px",
    fontWeight: 600,
    color: "#f2d200",
  },
  mainFooter: {
    padding: "80px 6%",
  },
  container: {
    maxWidth: "1400px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.2fr 0.8fr",
    gap: "80px",
    alignItems: "start",
  },
  brandSection: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  brandText: {
    fontSize: "15px",
    color: "#aebcb5", // Gris plus doux
    maxWidth: "400px",
    lineHeight: "1.8",
  },
  socialIcons: {
    display: "flex",
    gap: "12px",
  },
  socialIcon: {
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    backgroundColor: "rgba(255,255,255,0.08)", // Fond translucide moderne
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid rgba(255,255,255,0.05)",
  },
  appBadges: {
    display: "flex",
    gap: "14px",
    marginTop: "12px",
  },
  linksSection: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    paddingLeft: "40px", // Alignement visuel
  },
  linksTitle: {
    fontSize: "16px",
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "1px",
    color: "#f2d200",
    opacity: 0.9,
  },
  linksList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "16px", // Plus d'espace entre les liens
  },
  link: {
    fontSize: "15px",
    color: "#cfd8d3",
    cursor: "pointer",
    // Note: Les styles d'animation sont gérés par la classe CSS .footer-link
  },
  langBtn: {
    marginTop: "10px",
    padding: "12px 20px",
    borderRadius: "50px", // Forme pilule
    border: "1px solid rgba(255,255,255,0.2)",
    background: "transparent",
    color: "#ffffff",
    cursor: "pointer",
    width: "fit-content",
    fontSize: "13px",
    fontWeight: 500,
    transition: "background 0.3s",
  },
  copyright: {
    borderTop: "1px solid rgba(255,255,255,0.08)",
    padding: "30px",
    textAlign: "center",
    fontSize: "13px",
    color: "#8a9e94",
  },
};