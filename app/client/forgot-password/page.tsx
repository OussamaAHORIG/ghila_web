"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess(false);

    if (!email) {
      setError("Veuillez entrer votre adresse email");
      setIsLoading(false);
      return;
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Veuillez entrer une adresse email valide");
      setIsLoading(false);
      return;
    }

    // Simulation API (remplacer par votre backend)
    setTimeout(() => {
      setSuccess(true);
      setIsLoading(false);
    }, 2000);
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
            <span style={styles.badgeText}>RÉCUPÉRATION DE COMPTE</span>
          </div>

          <h1 style={styles.brandTitle}>
            Mot de passe oublié ?
          </h1>
          <p style={styles.brandText}>
            Pas de souci ! Entrez votre adresse email et nous vous enverrons 
            un lien pour réinitialiser votre mot de passe.
          </p>

          <div style={styles.features}>
            <div style={styles.featureItem}>
              <div style={styles.featureIconBox}>
                <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div style={styles.featureContent}>
                <div style={styles.featureTitle}>Vérification par email</div>
                <div style={styles.featureDesc}>Lien sécurisé envoyé instantanément</div>
              </div>
            </div>

            <div style={styles.featureItem}>
              <div style={styles.featureIconBox}>
                <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div style={styles.featureContent}>
                <div style={styles.featureTitle}>Processus sécurisé</div>
                <div style={styles.featureDesc}>Protection complète de vos données</div>
              </div>
            </div>

            <div style={styles.featureItem}>
              <div style={styles.featureIconBox}>
                <svg style={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div style={styles.featureContent}>
                <div style={styles.featureTitle}>Lien temporaire</div>
                <div style={styles.featureDesc}>Valide pendant 24 heures</div>
              </div>
            </div>
          </div>

          <div style={styles.helpBox}>
            <svg style={styles.helpIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <div style={styles.helpTitle}>Besoin d'aide ?</div>
              <div style={styles.helpText}>
                Contactez notre support client disponible 24/7
              </div>
              <div style={styles.helpContact}>support@ghila.ma</div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - FORM */}
      <div style={styles.rightSide}>
        <div style={styles.formContainer}>
          {!success ? (
            <>
              <div style={styles.formHeader}>
                <div style={styles.formIconBox}>
                  <svg style={styles.formIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                  </svg>
                </div>
                <h2 style={styles.formTitle}>Réinitialiser le mot de passe</h2>
                <p style={styles.formSubtitle}>
                  Entrez l'email associé à votre compte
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
                    Adresse email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="votre@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}
                    required
                  />
                  <div style={styles.hint}>
                    <svg style={styles.hintIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>L'email utilisé lors de votre inscription</span>
                  </div>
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
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <svg style={styles.buttonIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span>Envoyer le lien de réinitialisation</span>
                    </>
                  )}
                </button>
              </form>

              <div style={styles.backToLogin}>
                <Link href="/client/login" style={styles.backLink}>
                  <svg style={styles.backIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span>Retour à la connexion</span>
                </Link>
              </div>
            </>
          ) : (
            <div style={styles.successContainer}>
              <div style={styles.successIconBox}>
                <svg style={styles.successIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              <h2 style={styles.successTitle}>Email envoyé !</h2>
              <p style={styles.successText}>
                Nous avons envoyé un lien de réinitialisation à :
              </p>
              <div style={styles.emailDisplay}>
                <svg style={styles.emailIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span style={styles.emailText}>{email}</span>
              </div>

              <div style={styles.instructionsBox}>
                <div style={styles.instructionTitle}>Prochaines étapes :</div>
                <ol style={styles.instructionsList}>
                  <li style={styles.instructionItem}>Vérifiez votre boîte de réception</li>
                  <li style={styles.instructionItem}>Cliquez sur le lien dans l'email</li>
                  <li style={styles.instructionItem}>Créez un nouveau mot de passe</li>
                  <li style={styles.instructionItem}>Connectez-vous avec votre nouveau mot de passe</li>
                </ol>
              </div>

              <div style={styles.resendBox}>
                <div style={styles.resendText}>Vous n'avez pas reçu l'email ?</div>
                <button
                  onClick={() => {
                    setSuccess(false);
                    setEmail("");
                  }}
                  style={styles.resendButton}
                >
                  Renvoyer l'email
                </button>
              </div>

              <div style={styles.successActions}>
                <Link href="/client/login" style={styles.successLink}>
                  <svg style={styles.successLinkIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span>Retour à la connexion</span>
                </Link>
              </div>
            </div>
          )}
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
  },
  brandingContent: {
    maxWidth: "500px",
    margin: "0 auto",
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
    marginBottom: "40px",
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
  helpBox: {
    display: "flex",
    gap: "16px",
    padding: "24px",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  helpIcon: {
    width: "32px",
    height: "32px",
    color: "#fff",
    flexShrink: 0,
  },
  helpTitle: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#fff",
    marginBottom: "6px",
  },
  helpText: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.85)",
    marginBottom: "8px",
  },
  helpContact: {
    fontSize: "15px",
    fontWeight: 600,
    color: "#fff",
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
    marginBottom: "24px",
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
  hint: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    color: "#999",
    marginTop: "8px",
  },
  hintIcon: {
    width: "16px",
    height: "16px",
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
    marginBottom: "24px",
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
  buttonIcon: {
    width: "20px",
    height: "20px",
  },
  backToLogin: {
    textAlign: "center",
    paddingTop: "24px",
    borderTop: "1px solid #e0e0e0",
  },
  backLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    color: "#0c5827",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: 600,
  },
  backIcon: {
    width: "18px",
    height: "18px",
  },

  // SUCCESS STYLES
  successContainer: {
    textAlign: "center",
  },
  successIconBox: {
    width: "100px",
    height: "100px",
    margin: "0 auto 24px",
    backgroundColor: "#d4edda",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  successIcon: {
    width: "56px",
    height: "56px",
    color: "#0c5827",
  },
  successTitle: {
    fontSize: "32px",
    fontWeight: 700,
    color: "#2e2e2e",
    marginBottom: "16px",
  },
  successText: {
    fontSize: "16px",
    color: "#666",
    marginBottom: "16px",
  },
  emailDisplay: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "16px 24px",
    backgroundColor: "#f0f9f4",
    borderRadius: "12px",
    marginBottom: "32px",
  },
  emailIcon: {
    width: "20px",
    height: "20px",
    color: "#0c5827",
  },
  emailText: {
    fontSize: "16px",
    fontWeight: 600,
    color: "#0c5827",
  },
  instructionsBox: {
    textAlign: "left",
    padding: "24px",
    backgroundColor: "#fafafa",
    borderRadius: "16px",
    marginBottom: "24px",
  },
  instructionTitle: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#2e2e2e",
    marginBottom: "16px",
  },
  instructionsList: {
    margin: 0,
    paddingLeft: "20px",
  },
  instructionItem: {
    fontSize: "15px",
    color: "#666",
    marginBottom: "12px",
    lineHeight: 1.6,
  },
  resendBox: {
    padding: "20px",
    backgroundColor: "#fff9e6",
    borderRadius: "12px",
    marginBottom: "24px",
  },
  resendText: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "12px",
  },
  resendButton: {
    padding: "10px 20px",
    backgroundColor: "transparent",
    color: "#0c5827",
    border: "2px solid #0c5827",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  successActions: {
    paddingTop: "24px",
    borderTop: "1px solid #e0e0e0",
  },
  successLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    color: "#0c5827",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: 600,
  },
  successLinkIcon: {
    width: "18px",
    height: "18px",
  },
};