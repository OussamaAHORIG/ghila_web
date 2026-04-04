"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LivreurSignup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.password) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    if (formData.password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    // TODO: Remplacer par votre logique d'inscription
    console.log("Signup:", formData);
    
    // Simulation d'inscription réussie
    // router.push("/livreur/dashboard");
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
      `}</style>

      {/* Header */}
      <div style={styles.header}>
        <Image
          src="/image/logo.png"
          alt="Ghila"
          width={120}
          height={60}
          style={{ objectFit: "contain" }}
        />
      </div>

      {/* Formulaire */}
      <div style={styles.formContainer}>
        <div style={styles.formBox}>
          <div style={styles.iconCircle}>
            <span style={styles.emoji}>✨</span>
          </div>

          <h1 style={styles.title}>Inscription Livreur</h1>
          <p style={styles.subtitle}>
            Créez votre compte et commencez à livrer
          </p>

          {error && (
            <div style={styles.errorBox}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Nom & Prénom */}
            <div style={styles.row}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Prénom</label>
                <input
                  type="text"
                  className="input-field"
                  style={styles.input}
                  placeholder="Jean"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Nom</label>
                <input
                  type="text"
                  className="input-field"
                  style={styles.input}
                  placeholder="Dupont"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
              </div>
            </div>

            {/* Email */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                className="input-field"
                style={styles.input}
                placeholder="votre@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {/* Téléphone */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Téléphone</label>
              <input
                type="tel"
                className="input-field"
                style={styles.input}
                placeholder="+212 6XX XX XX XX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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

            {/* Confirmer mot de passe */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Confirmer le mot de passe</label>
              <input
                type="password"
                className="input-field"
                style={styles.input}
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              />
            </div>

            {/* Bouton submit */}
            <button
              type="submit"
              className="submit-btn"
              style={styles.submitBtn}
            >
              Créer mon compte
            </button>
          </form>

          {/* Lien connexion */}
          <div style={styles.footer}>
            <p style={styles.footerText}>
              Vous avez déjà un compte ?{" "}
              <button
                style={styles.linkBtn}
                onClick={() => router.push("/livreur/login")}
              >
                Se connecter
              </button>
            </p>
          </div>

          {/* Retour */}
          <button
            style={styles.backBtn}
            onClick={() => router.back()}
          >
            ← Retour
          </button>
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
  header: {
    padding: "20px 5%",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #f0f0f0",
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
    maxWidth: "550px",
  },
  iconCircle: {
    width: "80px",
    height: "80px",
    margin: "0 auto 24px",
    backgroundColor: "#f0fdf4",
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
    gap: "18px",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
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
  backBtn: {
    marginTop: "20px",
    background: "none",
    border: "none",
    color: "#666",
    fontSize: "14px",
    cursor: "pointer",
    width: "100%",
    textAlign: "center" as const,
  },
};