"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function MagasinSignup() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Étape 1 : Informations générales
    storeName: "",
    ownerName: "",
    email: "",
    phone: "",
    storeType: "",
    password: "",
    confirmPassword: "",
    
    // Étape 2 : Visibilité et médias
    logo: null as File | null,
    coverImage: null as File | null,
    description: "",
    socialLinks: {
      facebook: "",
      instagram: "",
      website: "",
    },
    
    // Étape 3 : Localisation
    address: "",
    city: "",
    postalCode: "",
    country: "Maroc",
    coordinates: { lat: "", lng: "" },
    
    // Étape 4 : Données supplémentaires
    openingHours: {
      monday: { open: "09:00", close: "18:00", closed: false },
      tuesday: { open: "09:00", close: "18:00", closed: false },
      wednesday: { open: "09:00", close: "18:00", closed: false },
      thursday: { open: "09:00", close: "18:00", closed: false },
      friday: { open: "09:00", close: "18:00", closed: false },
      saturday: { open: "09:00", close: "18:00", closed: false },
      sunday: { open: "", close: "", closed: true },
    },
    deliveryZones: [] as string[],
    minOrderAmount: "",
    
    // Étape 5 : Plan d'affaires
    businessPlan: "",
    taxId: "",
    bankAccount: "",
    expectedOrders: "",
    acceptTerms: false,
  });

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const totalSteps = 6;

  const stepTitles = [
    "Informations générales",
    "Visibilité et médias",
    "Localisation",
    "Données supplémentaires",
    "Plan d'affaires",
    "Complet"
  ];

  const stepDescriptions = [
    "Créez votre compte et définissez vos informations de base",
    "Ajoutez vos visuels et présentez votre magasin",
    "Indiquez où se trouve votre établissement",
    "Configurez vos horaires et options de livraison",
    "Choisissez votre formule et finalisez votre inscription",
    "Votre inscription est terminée !"
  ];

  const stepIcons = ["📝", "📸", "📍", "⏰", "💼", "✅"];

  // Navigation entre les étapes
  const nextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
      setError("");
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    setError("");
  };

  const goToStep = (step: number) => {
    if (step < currentStep) {
      setCurrentStep(step);
      setError("");
    }
  };

  // Validation par étape
  const validateCurrentStep = () => {
    setError("");

    switch (currentStep) {
      case 1:
        if (!formData.storeName || !formData.ownerName || !formData.email || 
            !formData.phone || !formData.storeType || !formData.password) {
          setError("Veuillez remplir tous les champs obligatoires");
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          setError("Les mots de passe ne correspondent pas");
          return false;
        }
        if (formData.password.length < 6) {
          setError("Le mot de passe doit contenir au moins 6 caractères");
          return false;
        }
        return true;

      case 2:
        if (!formData.description) {
          setError("Veuillez ajouter une description de votre magasin");
          return false;
        }
        return true;

      case 3:
        if (!formData.address || !formData.city || !formData.postalCode) {
          setError("Veuillez remplir tous les champs de localisation");
          return false;
        }
        return true;

      case 4:
        if (!formData.minOrderAmount) {
          setError("Veuillez définir un montant minimum de commande");
          return false;
        }
        return true;

      case 5:
        if (!formData.businessPlan || !formData.taxId || !formData.bankAccount) {
          setError("Veuillez remplir tous les champs du plan d'affaires");
          return false;
        }
        if (!formData.acceptTerms) {
          setError("Veuillez accepter les conditions générales");
          return false;
        }
        return true;

      default:
        return true;
    }
  };

  // Soumission finale
  const handleSubmit = async () => {
    if (validateCurrentStep()) {
      console.log("Inscription Magasin:", formData);
      // TODO: Envoyer les données au backend
      setCurrentStep(6); // Aller à l'étape "Complet"
    }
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
        .btn {
          transition: all 0.3s ease;
        }
        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        .sidebar-step {
          transition: all 0.3s ease;
        }
        .sidebar-step:hover {
          background-color: #f5f5f5;
        }
        .sidebar-step.active {
          background-color: #e8f5f1;
          border-left: 4px solid #2da673;
        }
        .sidebar-step.completed {
          opacity: 0.7;
        }
        .back-button {
          transition: all 0.3s ease;
        }
        .back-button:hover {
          background-color: #f5f5f5;
          transform: translateX(-5px);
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

        @media (max-width: 968px) {
          .sidebar {
            display: none !important;
          }
          .main-content {
            margin-left: 0 !important;
          }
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

      <div style={styles.wrapper}>
        {/* SIDEBAR */}
        <div className="sidebar" style={styles.sidebar}>
          <div style={styles.sidebarHeader}>
            <h2 style={styles.sidebarTitle}>Inscription Magasin</h2>
            <p style={styles.sidebarSubtitle}>Complétez votre profil en 5 étapes</p>
          </div>

          <div style={styles.sidebarSteps}>
            {stepTitles.map((title, index) => {
              const stepNumber = index + 1;
              const isActive = currentStep === stepNumber;
              const isCompleted = currentStep > stepNumber;
              const isAccessible = stepNumber < currentStep;

              return (
                <div
                  key={index}
                  className={`sidebar-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                  style={{
                    ...styles.sidebarStep,
                    cursor: isAccessible ? 'pointer' : 'default',
                  }}
                  onClick={() => isAccessible && goToStep(stepNumber)}
                >
                  <div style={styles.stepNumber}>
                    {isCompleted ? (
                      <span style={styles.checkmark}>✓</span>
                    ) : (
                      <span style={styles.stepIcon}>{stepIcons[index]}</span>
                    )}
                  </div>
                  <div style={styles.stepInfo}>
                    <div style={styles.stepTitle}>{title}</div>
                    <div style={styles.stepDesc}>{stepDescriptions[index]}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress indicator */}
          <div style={styles.sidebarProgress}>
            <div style={styles.progressLabel}>
              Progression: {Math.round((currentStep / totalSteps) * 100)}%
            </div>
            <div style={styles.progressBarContainer}>
              <div 
                style={{
                  ...styles.progressBarFill,
                  width: `${(currentStep / totalSteps) * 100}%`
                }}
              />
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="main-content" style={styles.mainContent}>
          <div style={styles.formBox}>
            {/* Mobile Progress (visible only on mobile) */}
            <div style={styles.mobileProgress}>
              <div style={styles.mobileProgressBar}>
                <div 
                  style={{
                    ...styles.mobileProgressFill,
                    width: `${(currentStep / totalSteps) * 100}%`
                  }}
                />
              </div>
              <div style={styles.mobileStepInfo}>
                Étape {currentStep} sur {totalSteps}
              </div>
            </div>

            {/* Titre de l'étape */}
            <div style={styles.stepHeader}>
              <span style={styles.stepIconLarge}>{stepIcons[currentStep - 1]}</span>
              <h1 style={styles.title}>
                {currentStep === 6 ? "🎉 Inscription terminée !" : stepTitles[currentStep - 1]}
              </h1>
              <p style={styles.subtitle}>
                {stepDescriptions[currentStep - 1]}
              </p>
            </div>

            {error && (
              <div style={styles.errorBox}>
                {error}
              </div>
            )}

            {/* Formulaire par étape */}
            <div style={styles.formContent}>
              {/* ÉTAPE 1 : Informations générales */}
              {currentStep === 1 && (
                <div style={styles.stepContent}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Nom du magasin *</label>
                    <input
                      type="text"
                      className="input-field"
                      style={styles.input}
                      placeholder="Ex: Restaurant Le Délice"
                      value={formData.storeName}
                      onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                    />
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Nom du gérant *</label>
                    <input
                      type="text"
                      className="input-field"
                      style={styles.input}
                      placeholder="Ex: Ahmed Benali"
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                    />
                  </div>

                  <div style={styles.row}>
                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Email professionnel *</label>
                      <input
                        type="email"
                        className="input-field"
                        style={styles.input}
                        placeholder="contact@magasin.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Téléphone *</label>
                      <input
                        type="tel"
                        className="input-field"
                        style={styles.input}
                        placeholder="+212 6XX XX XX XX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Type de magasin *</label>
                    <select
                      className="input-field"
                      style={styles.input}
                      value={formData.storeType}
                      onChange={(e) => setFormData({ ...formData, storeType: e.target.value })}
                    >
                      <option value="">Sélectionnez un type</option>
                      <option value="restaurant">Restaurant</option>
                      <option value="cafe">Café</option>
                      <option value="grocery">Épicerie</option>
                      <option value="pharmacy">Pharmacie</option>
                      <option value="bakery">Boulangerie</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Mot de passe *</label>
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

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Confirmer le mot de passe *</label>
                    <input
                      type="password"
                      className="input-field"
                      style={styles.input}
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {/* ÉTAPE 2 : Visibilité et médias */}
              {currentStep === 2 && (
                <div style={styles.stepContent}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Logo du magasin</label>
                    <input
                      type="file"
                      accept="image/*"
                      style={styles.fileInput}
                      onChange={(e) => setFormData({ ...formData, logo: e.target.files?.[0] || null })}
                    />
                    <p style={styles.hint}>Format recommandé: PNG ou JPG (max 2MB)</p>
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Image de couverture</label>
                    <input
                      type="file"
                      accept="image/*"
                      style={styles.fileInput}
                      onChange={(e) => setFormData({ ...formData, coverImage: e.target.files?.[0] || null })}
                    />
                    <p style={styles.hint}>Format recommandé: 1200x400px</p>
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Description du magasin *</label>
                    <textarea
                      className="input-field"
                      style={{ ...styles.input, minHeight: "120px", resize: "vertical" }}
                      placeholder="Décrivez votre magasin, vos spécialités, ce qui vous rend unique..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Réseaux sociaux (optionnel)</label>
                    <input
                      type="url"
                      className="input-field"
                      style={styles.input}
                      placeholder="https://facebook.com/votremagasin"
                      value={formData.socialLinks.facebook}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        socialLinks: { ...formData.socialLinks, facebook: e.target.value }
                      })}
                    />
                    <input
                      type="url"
                      className="input-field"
                      style={{ ...styles.input, marginTop: "10px" }}
                      placeholder="https://instagram.com/votremagasin"
                      value={formData.socialLinks.instagram}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        socialLinks: { ...formData.socialLinks, instagram: e.target.value }
                      })}
                    />
                    <input
                      type="url"
                      className="input-field"
                      style={{ ...styles.input, marginTop: "10px" }}
                      placeholder="https://votresite.com"
                      value={formData.socialLinks.website}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        socialLinks: { ...formData.socialLinks, website: e.target.value }
                      })}
                    />
                  </div>
                </div>
              )}

              {/* ÉTAPE 3 : Localisation */}
              {currentStep === 3 && (
                <div style={styles.stepContent}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Adresse complète *</label>
                    <input
                      type="text"
                      className="input-field"
                      style={styles.input}
                      placeholder="Ex: 123 Rue Mohamed V"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>

                  <div style={styles.row}>
                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Ville *</label>
                      <input
                        type="text"
                        className="input-field"
                        style={styles.input}
                        placeholder="Ex: Casablanca"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>

                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Code postal *</label>
                      <input
                        type="text"
                        className="input-field"
                        style={styles.input}
                        placeholder="Ex: 20000"
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      />
                    </div>
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Pays</label>
                    <input
                      type="text"
                      className="input-field"
                      style={styles.input}
                      value={formData.country}
                      disabled
                    />
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Coordonnées GPS (optionnel)</label>
                    <div style={styles.row}>
                      <input
                        type="text"
                        className="input-field"
                        style={styles.input}
                        placeholder="Latitude"
                        value={formData.coordinates.lat}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          coordinates: { ...formData.coordinates, lat: e.target.value }
                        })}
                      />
                      <input
                        type="text"
                        className="input-field"
                        style={styles.input}
                        placeholder="Longitude"
                        value={formData.coordinates.lng}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          coordinates: { ...formData.coordinates, lng: e.target.value }
                        })}
                      />
                    </div>
                    <p style={styles.hint}>Pour une localisation précise sur la carte</p>
                  </div>
                </div>
              )}

              {/* ÉTAPE 4 : Données supplémentaires */}
              {currentStep === 4 && (
                <div style={styles.stepContent}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Horaires d'ouverture</label>
                    {Object.entries(formData.openingHours).map(([day, hours]) => (
                      <div key={day} style={styles.hourRow}>
                        <span style={styles.dayLabel}>
                          {day.charAt(0).toUpperCase() + day.slice(1)}
                        </span>
                        <input
                          type="checkbox"
                          checked={!hours.closed}
                          onChange={(e) => setFormData({
                            ...formData,
                            openingHours: {
                              ...formData.openingHours,
                              [day]: { ...hours, closed: !e.target.checked }
                            }
                          })}
                        />
                        <span style={styles.checkboxLabel}>Ouvert</span>
                        {!hours.closed && (
                          <>
                            <input
                              type="time"
                              className="input-field"
                              style={styles.timeInput}
                              value={hours.open}
                              onChange={(e) => setFormData({
                                ...formData,
                                openingHours: {
                                  ...formData.openingHours,
                                  [day]: { ...hours, open: e.target.value }
                                }
                              })}
                            />
                            <span>-</span>
                            <input
                              type="time"
                              className="input-field"
                              style={styles.timeInput}
                              value={hours.close}
                              onChange={(e) => setFormData({
                                ...formData,
                                openingHours: {
                                  ...formData.openingHours,
                                  [day]: { ...hours, close: e.target.value }
                                }
                              })}
                            />
                          </>
                        )}
                      </div>
                    ))}
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Montant minimum de commande (MAD) *</label>
                    <input
                      type="number"
                      className="input-field"
                      style={styles.input}
                      placeholder="Ex: 50"
                      value={formData.minOrderAmount}
                      onChange={(e) => setFormData({ ...formData, minOrderAmount: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {/* ÉTAPE 5 : Plan d'affaires */}
              {currentStep === 5 && (
                <div style={styles.stepContent}>
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Type de plan d'affaires *</label>
                    <select
                      className="input-field"
                      style={styles.input}
                      value={formData.businessPlan}
                      onChange={(e) => setFormData({ ...formData, businessPlan: e.target.value })}
                    >
                      <option value="">Sélectionnez un plan</option>
                      <option value="basic">Basique (5% de commission)</option>
                      <option value="standard">Standard (3% de commission)</option>
                      <option value="premium">Premium (1% de commission)</option>
                    </select>
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Numéro d'identification fiscale *</label>
                    <input
                      type="text"
                      className="input-field"
                      style={styles.input}
                      placeholder="Ex: 12345678"
                      value={formData.taxId}
                      onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
                    />
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>RIB / IBAN *</label>
                    <input
                      type="text"
                      className="input-field"
                      style={styles.input}
                      placeholder="Ex: MA64011519000001205000534921"
                      value={formData.bankAccount}
                      onChange={(e) => setFormData({ ...formData, bankAccount: e.target.value })}
                    />
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Nombre de commandes estimées par mois</label>
                    <select
                      className="input-field"
                      style={styles.input}
                      value={formData.expectedOrders}
                      onChange={(e) => setFormData({ ...formData, expectedOrders: e.target.value })}
                    >
                      <option value="">Sélectionnez une estimation</option>
                      <option value="0-50">0-50 commandes</option>
                      <option value="50-100">50-100 commandes</option>
                      <option value="100-200">100-200 commandes</option>
                      <option value="200+">200+ commandes</option>
                    </select>
                  </div>

                  <div style={styles.checkboxGroup}>
                    <input
                      type="checkbox"
                      id="terms"
                      checked={formData.acceptTerms}
                      onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
                    />
                    <label htmlFor="terms" style={styles.termsLabel}>
                      J'accepte les <a href="/terms" style={styles.link}>conditions générales</a> et 
                      la <a href="/privacy" style={styles.link}>politique de confidentialité</a> *
                    </label>
                  </div>
                </div>
              )}

              {/* ÉTAPE 6 : Complet */}
              {currentStep === 6 && (
                <div style={styles.completeContent}>
                  <div style={styles.successIcon}>✅</div>
                  <h2 style={styles.successTitle}>Inscription réussie !</h2>
                  <p style={styles.successText}>
                    Votre demande d'inscription a été soumise avec succès. 
                    Notre équipe va examiner votre dossier et vous contacter sous 24-48h.
                  </p>
                  <div style={styles.successDetails}>
                    <div style={styles.detailItem}>
                      <span style={styles.detailIcon}>📧</span>
                      <span>Vérifiez votre email pour confirmer votre adresse</span>
                    </div>
                    <div style={styles.detailItem}>
                      <span style={styles.detailIcon}>📱</span>
                      <span>Vous recevrez un SMS de confirmation</span>
                    </div>
                    <div style={styles.detailItem}>
                      <span style={styles.detailIcon}>⏰</span>
                      <span>Validation sous 24-48 heures</span>
                    </div>
                  </div>
                  <button
                    className="btn"
                    style={styles.primaryBtn}
                    onClick={() => router.push("/")}
                  >
                    Retour à l'accueil
                  </button>
                </div>
              )}
            </div>

            {/* Boutons de navigation */}
            {currentStep < 6 && (
              <div style={styles.buttonGroup}>
                {currentStep > 1 && (
                  <button
                    className="btn"
                    style={styles.secondaryBtn}
                    onClick={prevStep}
                  >
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      style={{ marginRight: "8px" }}
                    >
                      <path d="M19 12H5M12 19l-7-7 7-7"/>
                    </svg>
                    Précédent
                  </button>
                )}
                
                {currentStep < 5 ? (
                  <button
                    className="btn"
                    style={styles.primaryBtn}
                    onClick={nextStep}
                  >
                    Suivant
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      style={{ marginLeft: "8px" }}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                ) : (
                  <button
                    className="btn"
                    style={styles.submitBtn}
                    onClick={handleSubmit}
                  >
                    Finaliser l'inscription
                    <svg 
                      width="16" 
                      height="16" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2"
                      style={{ marginLeft: "8px" }}
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  </button>
                )}
              </div>
            )}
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
  
  // Wrapper
  wrapper: {
    display: "flex",
    maxWidth: "1400px",
    margin: "0 auto",
    minHeight: "calc(100vh - 100px)",
  },
  
  // Sidebar
  sidebar: {
    width: "320px",
    backgroundColor: "#ffffff",
    borderRight: "1px solid #f0f0f0",
    padding: "40px 24px",
    position: "sticky" as const,
    top: "100px",
    height: "fit-content",
    maxHeight: "calc(100vh - 120px)",
    overflowY: "auto" as const,
  },
  sidebarHeader: {
    marginBottom: "32px",
  },
  sidebarTitle: {
    fontSize: "22px",
    fontWeight: "700" as const,
    color: "#04361b",
    marginBottom: "8px",
  },
  sidebarSubtitle: {
    fontSize: "14px",
    color: "#666",
  },
  sidebarSteps: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "8px",
    marginBottom: "32px",
  },
  sidebarStep: {
    display: "flex",
    gap: "12px",
    padding: "16px 12px",
    borderRadius: "12px",
    borderLeft: "4px solid transparent",
  },
  stepNumber: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#f5f5f5",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  stepIcon: {
    fontSize: "20px",
  },
  checkmark: {
    color: "#2da673",
    fontSize: "20px",
    fontWeight: "bold" as const,
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: "14px",
    fontWeight: "600" as const,
    color: "#333",
    marginBottom: "4px",
  },
  stepDesc: {
    fontSize: "12px",
    color: "#999",
    lineHeight: "1.4",
  },
  sidebarProgress: {
    padding: "20px 12px",
    backgroundColor: "#f9fafb",
    borderRadius: "12px",
  },
  progressLabel: {
    fontSize: "13px",
    fontWeight: "600" as const,
    color: "#333",
    marginBottom: "12px",
  },
  progressBarContainer: {
    width: "100%",
    height: "8px",
    backgroundColor: "#e0e0e0",
    borderRadius: "10px",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#2da673",
    transition: "width 0.4s ease",
  },
  
  // Main Content
  mainContent: {
    flex: 1,
    padding: "40px",
    marginLeft: "320px",
  },
  formBox: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    maxWidth: "800px",
    margin: "0 auto",
  },
  
  // Mobile Progress
  mobileProgress: {
    display: "none",
    marginBottom: "30px",
  },
  mobileProgressBar: {
    width: "100%",
    height: "6px",
    backgroundColor: "#e0e0e0",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "12px",
  },
  mobileProgressFill: {
    height: "100%",
    backgroundColor: "#2da673",
    transition: "width 0.4s ease",
  },
  mobileStepInfo: {
    fontSize: "13px",
    color: "#666",
    textAlign: "center" as const,
  },
  
  // Step Header
  stepHeader: {
    textAlign: "center" as const,
    marginBottom: "32px",
  },
  stepIconLarge: {
    fontSize: "48px",
    display: "block",
    marginBottom: "16px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700" as const,
    color: "#04361b",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "15px",
    color: "#666",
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
  
  formContent: {
    minHeight: "400px",
  },
  
  stepContent: {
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
  
  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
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
  
  fileInput: {
    padding: "10px",
    fontSize: "14px",
    border: "1px solid #e0e0e0",
    borderRadius: "10px",
  },
  
  hint: {
    fontSize: "12px",
    color: "#999",
    marginTop: "4px",
  },
  
  hourRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 0",
    borderBottom: "1px solid #f0f0f0",
  },
  
  dayLabel: {
    fontSize: "14px",
    fontWeight: "500" as const,
    minWidth: "100px",
  },
  
  checkboxLabel: {
    fontSize: "14px",
    marginLeft: "5px",
  },
  
  timeInput: {
    padding: "8px 12px",
    fontSize: "14px",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    outline: "none",
    width: "120px",
  },
  
  checkboxGroup: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    marginTop: "10px",
  },
  
  termsLabel: {
    fontSize: "14px",
    lineHeight: "1.5",
  },
  
  link: {
    color: "#2da673",
    textDecoration: "underline",
  },
  
  // Success page
  completeContent: {
    textAlign: "center" as const,
    padding: "40px 20px",
  },
  
  successIcon: {
    fontSize: "80px",
    marginBottom: "20px",
  },
  
  successTitle: {
    fontSize: "28px",
    fontWeight: "700" as const,
    color: "#04361b",
    marginBottom: "16px",
  },
  
  successText: {
    fontSize: "16px",
    color: "#666",
    lineHeight: "1.6",
    marginBottom: "30px",
    maxWidth: "500px",
    margin: "0 auto 30px",
  },
  
  successDetails: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "16px",
    marginBottom: "40px",
    maxWidth: "500px",
    margin: "0 auto 40px",
  },
  
  detailItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    backgroundColor: "#f9fafb",
    borderRadius: "12px",
    textAlign: "left" as const,
  },
  
  detailIcon: {
    fontSize: "24px",
  },
  
  // Buttons
  buttonGroup: {
    display: "flex",
    justifyContent: "space-between",
    gap: "15px",
    marginTop: "32px",
  },
  
  primaryBtn: {
    flex: 1,
    padding: "16px 24px",
    backgroundColor: "#2da673",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600" as const,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  
  secondaryBtn: {
    flex: 1,
    padding: "16px 24px",
    backgroundColor: "#f5f5f5",
    color: "#333",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600" as const,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  
  submitBtn: {
    flex: 1,
    padding: "16px 24px",
    backgroundColor: "#04361b",
    color: "#ffffff",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600" as const,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};