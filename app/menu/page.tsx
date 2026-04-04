"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function MenuPage() {
  const router = useRouter();

  return (
    <main style={styles.container}>
      {/* Animations */}
      <style suppressHydrationWarning>{`
        @keyframes slideIn {
          0% { transform: translateX(-20px); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }

        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }

        .nav-item {
          animation: slideIn 0.4s ease-out forwards;
          opacity: 0;
        }

        .nav-item:hover .emoji {
          transform: scale(1.2) rotate(10deg);
        }

        .nav-item:hover .nav-text {
          color: #c6d814;
          transform: translateX(8px);
        }

        .emoji {
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .nav-text {
          display: inline-block;
          transition: all 0.3s ease;
        }

        .close-button {
          transition: all 0.3s ease;
        }
        
        .close-button:hover {
          transform: rotate(90deg) scale(1.15);
          color: #c6d814;
        }

        .cta-button {
          transition: all 0.3s ease;
        }
        
        .cta-button:hover {
          background-color: #04361b;
          color: #c6d814;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(198, 216, 20, 0.3);
        }

        .store-badge {
          transition: transform 0.3s ease;
        }
        
        .store-badge:hover {
          transform: translateY(-4px);
        }

        @media (max-width: 768px) {
          .content {
            flex-direction: column;
          }
          .image-box {
            min-height: 250px !important;
          }
        }
      `}</style>

      {/* CLOSE BUTTON */}
      <button
        className="close-button"
        style={styles.close}
        onClick={() => router.back()}
        aria-label="Fermer le menu"
      >
        ✕
      </button>

      {/* CONTENU PRINCIPAL */}
      <div className="content" style={styles.content}>
        {/* LEFT: IMAGE */}
        <div className="image-box" style={styles.imageBox}>
          <Image
            src="/image/menu-hero.png"
            alt="Ghila delivery"
            fill
            style={{ objectFit: "cover", borderRadius: "20px" }}
            priority
          />
        </div>

        {/* RIGHT: TEXTE / MENU */}
        <div style={styles.textBox}>
          {/* LOGO */}
          <div style={styles.logoBox}>
            <Image
              src="/image/logo.png"
              alt="Ghila"
              width={140}
              height={70}
              style={{ objectFit: "contain" }}
              priority
            />
          </div>

          {/* NAVIGATION */}
          <nav style={styles.nav}>
            {[
              { label: "Accueil", path: "/" },
              { label: "À propos", path: "/a-propos" },
              { label: "Confidentialité", path: "/confidentialite" },
              { label: "Contact", path: "/contact" },
            ].map((link, i) => (
              <button
                key={link.label}
                className="nav-item"
                style={{ 
                  ...styles.link, 
                  animationDelay: `${0.1 * i}s` 
                }}
                onClick={() => router.push(link.path)}
              >
                <span className="emoji" style={styles.emoji}>
                  {link.emoji}
                </span>
                <span className="nav-text">{link.label}</span>
              </button>
            ))}
          </nav>

          {/* REJOIGNEZ-NOUS */}
          <div style={styles.ctaSection}>
            <h2 style={styles.ctaTitle}>Rejoignez-nous !</h2>
            <p style={styles.ctaText}>
              Recevez nos dernières offres et actualités exclusives.
            </p>
            <button 
              className="cta-button" 
              style={styles.ctaButton}
              onClick={() => {/* Logique d'inscription */}}
            >
              S'inscrire
            </button>
          </div>

          {/* BOUTONS APP STORE */}
          <div style={styles.stores}>
            <Image
              src="/image/app-store.png"
              alt="Télécharger sur l'App Store"
              width={150}
              height={50}
              className="store-badge"
              style={{ cursor: "pointer" }}
            />
            <Image
              src="/image/app-store.png"
              alt="Télécharger sur Google Play"
              width={150}
              height={50}
              className="store-badge"
              style={{ cursor: "pointer" }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    padding: "30px 24px",
    backgroundColor: "#ffffff",
    position: "relative",
    fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  },
  close: {
    position: "absolute",
    top: "30px",
    right: "24px",
    fontSize: "28px",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#04361b",
    zIndex: 10,
  },
  content: {
    display: "flex",
    flexDirection: "row",
    gap: "40px",
    maxWidth: "1400px",
    margin: "0 auto",
    height: "100%",
  },
  imageBox: {
    flex: 1,
    position: "relative",
    minHeight: "500px",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },
  textBox: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  logoBox: {
    marginBottom: "40px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    marginBottom: "50px",
  },
  link: {
    fontSize: "26px",
    fontWeight: 600,
    textAlign: "left",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#04361b",
    display: "flex",
    alignItems: "center",
    padding: "8px 0",
  },
  emoji: {
    marginRight: "16px",
    fontSize: "28px",
  },
  ctaSection: {
    textAlign: "left",
    marginBottom: "40px",
    padding: "20px 0",
  },
  ctaTitle: {
    fontSize: "28px",
    fontWeight: 700,
    color: "#04361b",
    marginBottom: "12px",
  },
  ctaText: {
    fontSize: "16px",
    color: "#04361b",
    marginBottom: "20px",
    opacity: 0.85,
    lineHeight: "1.5",
  },
  ctaButton: {
    backgroundColor: "#c6d814",
    color: "#04361b",
    border: "none",
    padding: "14px 36px",
    fontSize: "18px",
    fontWeight: 600,
    borderRadius: "12px",
    cursor: "pointer",
  },
  stores: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
  },
};