"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

export default function MagasinChoice() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main style={styles.container}>
      <style jsx>{`
        .choice-card {
          transition: all 0.3s ease;
        }
        .choice-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 40px rgba(45, 166, 115, 0.2);
        }
        .btn {
          transition: all 0.3s ease;
        }
        .btn:hover {
          transform: scale(1.05);
        }
        .menu-btn {
          position: relative;
          transition: color 0.3s ease;
        }
        .menu-btn::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background-color: #2da673;
          transition: width 0.3s ease;
        }
        .menu-btn:hover {
          color: #2da673;
        }
        .menu-btn:hover::after {
          width: 100%;
        }
        .back-button {
          transition: all 0.3s ease;
        }
        .back-button:hover {
          background-color: #f5f5f5;
          transform: translateX(-5px);
        }
        @media (max-width: 900px) {
          .menu-desktop { display: none !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={styles.nav}>
        {/* Logo */}
        <a href="/" style={styles.logo}>
          <Image 
            src="/image/logo.png" 
            alt="Ghila" 
            width={100} 
            height={50} 
            style={{ objectFit: 'contain' }} 
          />
        </a>

        {/* Menu desktop */}
        <div style={styles.menu} className="menu-desktop">
          <button 
            className="menu-btn"
            style={styles.menuBtn} 
            onClick={() => router.push("/")}
          >
            Accueil
          </button>
          <button 
            className="menu-btn"
            style={styles.menuBtn} 
            onClick={() => router.push("/a-propos")}
          >
            À propos
          </button>
          <button 
            className="menu-btn"
            style={styles.menuBtn} 
            onClick={() => router.push("/confidentialite")}
          >
            Confidentialité
          </button>
          <button 
            className="menu-btn"
            style={styles.menuBtn} 
            onClick={() => router.push("/contact")}
          >
            Contact
          </button>
        </div>

        {/* Bouton Retour */}
        <button
          className="back-button"
          style={styles.backButton}
          onClick={() => router.back()}
        >
          <svg 
            width="20" 
            height="20" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          <span>Retour</span>
        </button>
      </nav>

      {/* Contenu principal */}
      <div style={styles.content}>
        <h1 style={styles.title}>Rejoignez Ghila en tant que Magasin</h1>
        <p style={styles.subtitle}>
          Développez votre activité avec notre plateforme de livraison
        </p>

        <div style={styles.cardsContainer}>
          {/* Card Connexion */}
          <div className="choice-card" style={styles.card}>
            <div style={styles.iconBox}>
              <span style={styles.icon}>🔑</span>
            </div>
            <h2 style={styles.cardTitle}>Connexion</h2>
            <p style={styles.cardText}>
              Vous avez déjà un compte ? Connectez-vous pour gérer votre magasin.
            </p>
            <button
              className="btn"
              style={styles.primaryBtn}
              onClick={() => router.push("/magasin/login")}
            >
              Se connecter
            </button>
          </div>

          {/* Card Inscription */}
          <div className="choice-card" style={styles.card}>
            <div style={styles.iconBox}>
              <span style={styles.icon}>🏪</span>
            </div>
            <h2 style={styles.cardTitle}>Inscription</h2>
            <p style={styles.cardText}>
              Nouveau partenaire ? Inscrivez votre magasin et commencez à vendre.
            </p>
            <button
              className="btn"
              style={styles.secondaryBtn}
              onClick={() => router.push("/magasin/signup")}
            >
              S'inscrire
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    fontFamily: "'Inter', sans-serif",
  },
  
  // Navbar
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 5%",
    height: "90px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #f0f0f0",
    position: "sticky" as const,
    top: 0,
    zIndex: 1000,
  },
  logo: { 
    display: "flex", 
    alignItems: "center" 
  },
  menu: {
    display: "flex",
    alignItems: "center",
    gap: "35px",
    marginRight: "auto",
    marginLeft: "40px",
  },
  menuBtn: {
    fontSize: "15px",
    color: "#333333",
    fontWeight: "500" as const,
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  
  // Bouton Retour
  backButton: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    backgroundColor: "#ffffff",
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "500" as const,
    color: "#333",
    cursor: "pointer",
  },
  
  content: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "60px 20px",
    textAlign: "center" as const,
  },
  title: {
    fontSize: "36px",
    fontWeight: "700" as const,
    color: "#04361b",
    marginBottom: "12px",
  },
  subtitle: {
    fontSize: "18px",
    color: "#666",
    marginBottom: "50px",
  },
  cardsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "30px",
    marginBottom: "40px",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px 30px",
    borderRadius: "20px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    textAlign: "center" as const,
  },
  iconBox: {
    width: "80px",
    height: "80px",
    margin: "0 auto 24px",
    backgroundColor: "#fff7ed",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: "40px",
  },
  cardTitle: {
    fontSize: "24px",
    fontWeight: "600" as const,
    color: "#04361b",
    marginBottom: "12px",
  },
  cardText: {
    fontSize: "15px",
    color: "#666",
    lineHeight: "1.6",
    marginBottom: "24px",
  },
  primaryBtn: {
    width: "100%",
    padding: "14px 24px",
    backgroundColor: "#2da673",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600" as const,
    cursor: "pointer",
  },
  secondaryBtn: {
    width: "100%",
    padding: "14px 24px",
    backgroundColor: "#04361b",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600" as const,
    cursor: "pointer",
  },
};