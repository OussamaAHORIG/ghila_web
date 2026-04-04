"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ClientLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (!formData.email || !formData.password) {
      setError("Veuillez remplir tous les champs");
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      if (formData.email && formData.password.length >= 6) {
        if (typeof window !== "undefined") {
          localStorage.setItem("clientToken", "demo-token-123");
          localStorage.setItem("clientEmail", formData.email);
        }
        router.push("/client");
      } else {
        setError("Email ou mot de passe incorrect");
        setIsLoading(false);
      }
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main style={styles.main}>
      {/* LEFT SIDE */}
      <div style={styles.leftSide}>
        <div style={styles.brandingContent}>
          <Link href="/" style={styles.logoLink}>
  <Image
    src="/image/logo.png"
    alt="Ghila"
    width={180}
    height={60}
    style={{
      objectFit: "contain",
      filter: 'brightness(0) saturate(100%) invert(100%)',
    }}
  />
</Link>

          <div style={styles.badge}>
            <span style={styles.badgeText}>ESPACE CLIENT</span>
          </div>

          <h1 style={styles.brandTitle}>
            Bienvenue sur Ghila
          </h1>
          <p style={styles.brandText}>
            Connectez-vous pour accéder à vos commandes, suivre vos livraisons 
            et profiter d'offres exclusives.
          </p>

          <div style={styles.features}>
            <div style={styles.featureItem}>
              <div style={styles.featureIconBox}>
                <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div style={styles.featureContent}>
                <div style={styles.featureTitle}>Livraison Express</div>
                <div style={styles.featureDesc}>En 30 minutes</div>
              </div>
            </div>

            <div style={styles.featureItem}>
              <div style={styles.featureIconBox}>
                <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div style={styles.featureContent}>
                <div style={styles.featureTitle}>500+ Restaurants</div>
                <div style={styles.featureDesc}>Toutes les cuisines</div>
              </div>
            </div>

            <div style={styles.featureItem}>
              <div style={styles.featureIconBox}>
                <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div style={styles.featureContent}>
                <div style={styles.featureTitle}>Paiement Sécurisé</div>
                <div style={styles.featureDesc}>100% protégé</div>
              </div>
            </div>

            <div style={styles.featureItem}>
              <div style={styles.featureIconBox}>
                <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <div style={styles.featureContent}>
                <div style={styles.featureTitle}>Points Fidélité</div>
                <div style={styles.featureDesc}>À chaque commande</div>
              </div>
            </div>
          </div>

          <div style={styles.stats}>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>50K+</div>
              <div style={styles.statLabel}>Clients actifs</div>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>200+</div>
              <div style={styles.statLabel}>Partenaires</div>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>4.8★</div>
              <div style={styles.statLabel}>Note moyenne</div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - FORM */}
      <div style={styles.rightSide}>
        <div style={styles.formContainer}>
          <div style={styles.formHeader}>
            <div style={styles.formIconBox}>
              <svg style={styles.formIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 style={styles.formTitle}>Connexion Client</h2>
            <p style={styles.formSubtitle}>
              Accédez à votre compte Ghila
            </p>
          </div>

          {error && (
            <div style={styles.errorAlert}>
              <svg style={styles.alertIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <svg style={styles.labelIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <svg style={styles.labelIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
                Mot de passe
              </label>
              <div style={styles.passwordWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  style={styles.input}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.togglePassword}
                >
                  {showPassword ? (
                    <svg style={styles.eyeIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg style={styles.eyeIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div style={styles.formOptions}>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={styles.checkbox}
                />
                <span style={styles.checkboxText}>Se souvenir de moi</span>
              </label>
              <Link href="/client/forgot-password" style={styles.forgotLink}>
                Mot de passe oublié ?
              </Link>
            </div>

            <button
              type="submit"
              style={{
                ...styles.submitButton,
                opacity: isLoading ? 0.7 : 1,
                cursor: isLoading ? "not-allowed" : "pointer",
              }}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span style={styles.spinner}></span>
                  <span>Connexion...</span>
                </>
              ) : (
                <>
                  <span>Se connecter</span>
                  <svg style={styles.arrowIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <div style={styles.divider}>
            <span style={styles.dividerLine}></span>
            <span style={styles.dividerText}>OU</span>
            <span style={styles.dividerLine}></span>
          </div>

          <div style={styles.socialButtons}>
            <button style={styles.socialButton}>
              <svg style={styles.socialIcon} viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Continuer avec Google</span>
            </button>
            <button style={styles.socialButton}>
              <svg style={styles.socialIcon} viewBox="0 0 24 24">
                <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Continuer avec Facebook</span>
            </button>
          </div>

          <div style={styles.signupPrompt}>
            Pas encore de compte ?{" "}
            <Link href="/client/signup" style={styles.signupLink}>
              Créer un compte
              <svg style={styles.linkArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          <div style={styles.otherLogins}>
            <Link href="/magasin/login" style={styles.otherLink}>
              Espace Magasin
            </Link>
            <span style={styles.separator}>•</span>
            <Link href="/livreur/login" style={styles.otherLink}>
              Espace Livreur
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    display: "grid",
    gridTemplateColumns: "45% 55%",
    minHeight: "100vh",
    backgroundColor: "#fff",
  },
  leftSide: {
    backgroundColor: "#0c5827",
    padding: "60px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  brandingContent: {
    maxWidth: "500px",
    margin: "0 auto",
    position: "relative",
    zIndex: 2,
  },
  logoLink: {
    display: "inline-block",
    marginBottom: "40px",
  },
  logo: {
    objectFit: "contain",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px 16px",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: "999px",
    marginBottom: "24px",
  },
  badgeText: {
    color: "#fff",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "1px",
  },
  brandTitle: {
    fontSize: "42px",
    fontWeight: 800,
    color: "#fff",
    marginBottom: "20px",
    lineHeight: 1.2,
  },
  brandText: {
    fontSize: "18px",
    color: "rgba(255,255,255,0.9)",
    marginBottom: "40px",
    lineHeight: 1.6,
  },
  features: {
    marginBottom: "50px",
  },
  featureItem: {
    display: "flex",
    gap: "16px",
    marginBottom: "20px",
    alignItems: "flex-start",
  },
  featureIconBox: {
    width: "48px",
    height: "48px",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  icon: {
    width: "24px",
    height: "24px",
    color: "#fff",
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#fff",
    marginBottom: "4px",
  },
  featureDesc: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.8)",
  },
  stats: {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    padding: "24px",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "16px",
  },
  statItem: {
    flex: 1,
    textAlign: "center",
  },
  statNumber: {
    fontSize: "28px",
    fontWeight: 800,
    color: "#fff",
    marginBottom: "4px",
  },
  statLabel: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.8)",
  },
  statDivider: {
    width: "1px",
    height: "40px",
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  rightSide: {
    padding: "60px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fafafa",
  },
  formContainer: {
    width: "100%",
    maxWidth: "480px",
    backgroundColor: "#fff",
    padding: "48px",
    borderRadius: "24px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
  },
  formHeader: {
    marginBottom: "32px",
    textAlign: "center",
  },
  formIconBox: {
    width: "80px",
    height: "80px",
    margin: "0 auto 20px",
    backgroundColor: "#f0f9f4",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  formIcon: {
    width: "40px",
    height: "40px",
    color: "#0c5827",
  },
  formTitle: {
    fontSize: "32px",
    fontWeight: 700,
    color: "#2e2e2e",
    marginBottom: "8px",
  },
  formSubtitle: {
    fontSize: "16px",
    color: "#666",
  },
  errorAlert: {
    padding: "12px 16px",
    backgroundColor: "#fff0f0",
    border: "1px solid #ffcccc",
    borderRadius: "12px",
    color: "#cc0000",
    fontSize: "14px",
    marginBottom: "24px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  alertIcon: {
    width: "20px",
    height: "20px",
    flexShrink: 0,
  },
  form: {
    marginBottom: "24px",
  },
  inputGroup: {
    marginBottom: "20px",
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "14px",
    fontWeight: 600,
    color: "#2e2e2e",
    marginBottom: "8px",
  },
  labelIcon: {
    width: "18px",
    height: "18px",
    color: "#0c5827",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    fontSize: "15px",
    border: "2px solid #e0e0e0",
    borderRadius: "12px",
    outline: "none",
    transition: "border-color 0.2s",
    fontFamily: "inherit",
  },
  passwordWrapper: {
    position: "relative",
  },
  togglePassword: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px",
  },
  eyeIcon: {
    width: "20px",
    height: "20px",
    color: "#666",
  },
  formOptions: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
  },
  checkbox: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
    accentColor: "#0c5827",
  },
  checkboxText: {
    fontSize: "14px",
    color: "#666",
  },
  forgotLink: {
    fontSize: "14px",
    color: "#0c5827",
    textDecoration: "none",
    fontWeight: 600,
  },
  submitButton: {
    width: "100%",
    padding: "16px",
    backgroundColor: "#0c5827",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  spinner: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255,255,255,0.3)",
    borderTop: "2px solid #fff",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    display: "inline-block",
  },
  arrowIcon: {
    width: "18px",
    height: "18px",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    margin: "32px 0",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    backgroundColor: "#e0e0e0",
  },
  dividerText: {
    color: "#999",
    fontSize: "14px",
    fontWeight: 500,
  },
  socialButtons: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "24px",
  },
  socialButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    padding: "14px",
    border: "2px solid #e0e0e0",
    borderRadius: "12px",
    backgroundColor: "#fff",
    fontSize: "15px",
    fontWeight: 600,
    color: "#2e2e2e",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  socialIcon: {
    width: "20px",
    height: "20px",
  },
  signupPrompt: {
    textAlign: "center",
    fontSize: "15px",
    color: "#666",
    marginBottom: "20px",
  },
  signupLink: {
    color: "#0c5827",
    textDecoration: "none",
    fontWeight: 600,
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
  },
  linkArrow: {
    width: "16px",
    height: "16px",
  },
  otherLogins: {
    paddingTop: "20px",
    borderTop: "1px solid #e0e0e0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  otherLink: {
    fontSize: "14px",
    color: "#0c5827",
    textDecoration: "none",
    fontWeight: 600,
  },
  separator: {
    color: "#ccc",
    fontSize: "14px",
  },
};