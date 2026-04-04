"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function MagasinLogin() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation simple
    if (!formData.email || !formData.password) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    // TODO: Remplacer par votre logique d'authentification
    console.log("Login Magasin:", formData);
    
    // Simulation de connexion réussie
    // router.push("/magasin/dashboard");
  };

  return (
    <main style={styles.container}>
      <style jsx>{`
        .input-field {
          transition: all 0.3s ease;
        }
        .input-field:focus {
          border-color: #2da673;
          box-shadow: 0 0 0 3px rgba(45, 166, 115, 0.1);
        }
        .submit-btn {
          transition: all 0.3s ease;
        }
        .submit-btn:hover {
          background-color: #04361b;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(45, 166, 115, 0.3);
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

      {/* Formulaire */}
      <div style={styles.formContainer}>
        <div style={styles.formBox}>
          <div style={styles.iconCircle}>
            <span style={styles.emoji}>🏪</span>
          </div>

          <h1 style={styles.title}>Connexion Magasin</h1>
          <p style={styles.subtitle}>
            Connectez-vous pour gérer votre espace
          </p>

          {error && (
            <div style={styles.errorBox}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Email */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email professionnel</label>
              <input
                type="email"
                className="input-field"
                style={styles.input}
                placeholder="contact@monmagasin.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {/* Mot de passe */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Mot de passe</label>
              <div style={styles.passwordBox}>
                <input
                  type={showPassword ? "text" : "password"}
                  className="input-field"
                  style={styles.input}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  style={styles.eyeBtn}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            {/* Mot de passe oublié */}
            <div style={styles.forgotBox}>
              <button
                type="button"
                style={styles.forgotBtn}
                onClick={() => router.push("/magasin/forgot-password")}
              >
                Mot de passe oublié ?
              </button>
            </div>

            {/* Bouton submit */}
            <button
              type="submit"
              className="submit-btn"
              style={styles.submitBtn}
              onClick={() => router.push("/magasin/accueil")}
            >
              Se connecter
            </button>
          </form>

          {/* Lien inscription */}
          <div style={styles.footer}>
            <p style={styles.footerText}>
              Vous n'avez pas de compte ?{" "}
              <button
                style={styles.linkBtn}
                onClick={() => router.push("/magasin/signup")}
              >
                Inscrire mon magasin
              </button>
            </p>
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
  
  formContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "60px 20px",
  },
  formBox: {
    backgroundColor: "#ffffff",
    padding: "50px 40px",
    borderRadius: "24px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "480px",
  },
  iconCircle: {
    width: "80px",
    height: "80px",
    margin: "0 auto 24px",
    backgroundColor: "#fff7ed",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: "40px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700" as const,
    color: "#04361b",
    textAlign: "center" as const,
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "15px",
    color: "#666",
    textAlign: "center" as const,
    marginBottom: "32px",
  },
  errorBox: {
    backgroundColor: "#fee",
    color: "#c00",
    padding: "12px 16px",
    borderRadius: "8px",
    marginBottom: "20px",
    fontSize: "14px",
    textAlign: "center" as const,
  },
  form: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600" as const,
    color: "#333",
  },
  input: {
    padding: "14px 16px",
    fontSize: "15px",
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
    outline: "none",
    width: "100%",
  },
  passwordBox: {
    position: "relative" as const,
  },
  eyeBtn: {
    position: "absolute" as const,
    right: "16px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "20px",
  },
  forgotBox: {
    textAlign: "right" as const,
  },
  forgotBtn: {
    background: "none",
    border: "none",
    color: "#2da673",
    fontSize: "14px",
    fontWeight: "500" as const,
    cursor: "pointer",
  },
  submitBtn: {
    padding: "16px",
    backgroundColor: "#2da673",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600" as const,
    cursor: "pointer",
    marginTop: "10px",
  },
  footer: {
    marginTop: "24px",
    textAlign: "center" as const,
  },
  footerText: {
    fontSize: "14px",
    color: "#666",
  },
  linkBtn: {
    background: "none",
    border: "none",
    color: "#2da673",
    fontWeight: "600" as const,
    cursor: "pointer",
    textDecoration: "underline",
  },
};