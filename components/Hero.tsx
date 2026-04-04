"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";

const images = [
  "/image/photo1.png",
  "/image/photo2.png",
  "/image/photo3.png",
  "/image/photo4.png",
];

// Hook personnalisé pour l'animation de compteur
function useCountUp(end: number, duration: number = 2000, shouldStart: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      // Easing function pour un effet plus naturel
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, shouldStart]);

  return count;
}

export default function HomePage() {
  const [index, setIndex] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Animations des compteurs
  const usersCount = useCountUp(50, 2000, statsVisible);
  const partnersCount = useCountUp(200, 2000, statsVisible);
  const deliveryTime = useCountUp(15, 2000, statsVisible);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 4000);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    // Observer pour détecter quand les stats sont visibles
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsVisible) {
            setStatsVisible(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      clearInterval(id);
      window.removeEventListener("scroll", handleScroll);
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [statsVisible]);

  return (
    <main style={styles.main}>
      {/* HERO SECTION - CODE ORIGINAL */}
      <section style={styles.hero}>
        <div style={styles.left}>
          <div style={styles.badge}>
            <span style={styles.badgeText}>🇲🇦 Made in Morocco</span>
          </div>

          <h1 style={styles.title}>
            Ghila <br /> 
            Votre App de Livraison
          </h1>

          <p style={styles.text}>
            Commandez vos repas, courses et produits du quotidien
            avec une livraison rapide partout au Maroc.
          </p>

          <div style={styles.ctaGroup}>
            <button style={styles.cta}>Commander maintenant</button>
            <button style={styles.ctaSecondary}>Télécharger l'app</button>
          </div>

          {/* STATS AVEC ANIMATION */}
          <div style={styles.stats} ref={statsRef}>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>
                {statsVisible ? `${usersCount}K+` : "0K+"}
              </div>
              <div style={styles.statLabel}>Utilisateurs actifs</div>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>
                {statsVisible ? `${partnersCount}+` : "0+"}
              </div>
              <div style={styles.statLabel}>Partenaires</div>
            </div>
            <div style={styles.statDivider}></div>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>
                {statsVisible ? `${deliveryTime}min` : "0min"}
              </div>
              <div style={styles.statLabel}>Livraison moyenne</div>
            </div>
          </div>
        </div>

        <div style={styles.right}>
          <div
            style={{
              ...styles.track,
              transform: `translateY(-${index * 100}%)`,
            }}
          >
            {images.map((src, i) => (
              <div key={i} style={styles.slide}>
                <Image
                  src={src}
                  alt="Ghila App"
                  fill
                  priority={i === 0}
                  style={styles.image}
                />
              </div>
            ))}
          </div>
          <div style={styles.heroOverlay}></div>
        </div>
      </section>

      {/* SERVICES PREMIUM SECTION */}
      <section style={styles.servicesSection}>
        <div style={styles.sectionHeader}>
          <div style={styles.sectionBadge}>NOS SERVICES</div>
          <h2 style={styles.sectionTitle}>Une expérience complète</h2>
          <p style={styles.sectionSubtitle}>
            Ghila révolutionne la livraison au Maroc avec des services premium
          </p>
        </div>

        <div style={styles.servicesGrid}>
          <div style={styles.serviceCard} className="service-card">
            <div style={styles.serviceIconWrapper}>
              <Image
                src="/image/icon-delivery.png"
                alt="Livraison Express"
                width={64}
                height={64}
                style={styles.serviceIcon}
              />
            </div>
            <h3 style={styles.serviceTitle}>Livraison Express</h3>
            <p style={styles.serviceDesc}>
              Recevez vos commandes en moins de 30 minutes avec notre réseau 
              de livreurs ultra-rapides
            </p>
            <div style={styles.serviceFeatures}>
              <div style={styles.featureBadge}>Suivi en temps réel</div>
              <div style={styles.featureBadge}>Garantie ponctualité</div>
            </div>
          </div>

          <div style={styles.serviceCard} className="service-card">
            <div style={styles.serviceIconWrapper}>
              <Image
                src="/image/icon-restaurant.png"
                alt="Restaurants"
                width={64}
                height={64}
                style={styles.serviceIcon}
              />
            </div>
            <h3 style={styles.serviceTitle}>Restaurants Premium</h3>
            <p style={styles.serviceDesc}>
              Plus de 500 restaurants partenaires pour satisfaire toutes vos envies 
              culinaires
            </p>
            <div style={styles.serviceFeatures}>
              <div style={styles.featureBadge}>Cuisine variée</div>
              <div style={styles.featureBadge}>Offres exclusives</div>
            </div>
          </div>

          <div style={styles.serviceCard} className="service-card">
            <div style={styles.serviceIconWrapper}>
              <Image
                src="/image/icon-grocery.png"
                alt="Courses"
                width={64}
                height={64}
                style={styles.serviceIcon}
              />
            </div>
            <h3 style={styles.serviceTitle}>Courses & Essentiels</h3>
            <p style={styles.serviceDesc}>
              Tous vos produits du quotidien livrés directement de nos magasins 
              partenaires
            </p>
            <div style={styles.serviceFeatures}>
              <div style={styles.featureBadge}>Produits frais</div>
              <div style={styles.featureBadge}>Prix compétitifs</div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - MODERN */}
      <section style={styles.howItWorksSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionBadgeWhite}>SIMPLICITÉ</div>
            <h2 style={styles.sectionTitleWhite}>Commander en 3 étapes</h2>
            <p style={styles.sectionSubtitleWhite}>
              Une expérience utilisateur fluide et intuitive
            </p>
          </div>

          <div style={styles.stepsContainer}>
            <div style={styles.stepCard}>
              <div style={styles.stepNumberBadge}>1</div>
              <div style={styles.stepImageBox}>
                <Image
                  src="/image/step-browse.png"
                  alt="Parcourez"
                  width={280}
                  height={200}
                  style={styles.stepImage}
                />
              </div>
              <h3 style={styles.stepTitle}>Parcourez</h3>
              <p style={styles.stepDesc}>
                Explorez des centaines de restaurants et magasins dans votre ville
              </p>
            </div>

            <div style={styles.stepConnector}>→</div>

            <div style={styles.stepCard}>
              <div style={styles.stepNumberBadge}>2</div>
              <div style={styles.stepImageBox}>
                <Image
                  src="/image/step-select.png"
                  alt="Commandez"
                  width={280}
                  height={200}
                  style={styles.stepImage}
                />
              </div>
              <h3 style={styles.stepTitle}>Commandez</h3>
              <p style={styles.stepDesc}>
                Ajoutez vos produits au panier et validez votre commande en un clic
              </p>
            </div>

            <div style={styles.stepConnector}>→</div>

            <div style={styles.stepCard}>
              <div style={styles.stepNumberBadge}>3</div>
              <div style={styles.stepImageBox}>
                <Image
                  src="/image/step-receive.png"
                  alt="Recevez"
                  width={280}
                  height={200}
                  style={styles.stepImage}
                />
              </div>
              <h3 style={styles.stepTitle}>Profitez</h3>
              <p style={styles.stepDesc}>
                Suivez votre livreur en temps réel et recevez votre commande
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APP SHOWCASE - SPLIT SCREEN */}
      <section style={styles.appShowcaseSection}>
        <div style={styles.showcaseGrid}>
          <div style={styles.showcaseImageSide}>
            <div style={styles.phoneFrame}>
              <Image
                src="/image/app-screen.png"
                alt="Ghila App Interface"
                width={320}
                height={650}
                style={styles.phoneScreen}
              />
            </div>
            <div style={{...styles.floatingCard, top: '10%', left: '-5%'}}>
              <Image src="/image/icon-food.png" alt="Food" width={40} height={40} />
              <div>
                <div style={styles.floatingTitle}>Restaurant</div>
                <div style={styles.floatingText}>500+ options</div>
              </div>
            </div>
            <div style={{...styles.floatingCard, bottom: '15%', right: '-5%'}}>
              <Image src="/image/icon-fast.png" alt="Fast" width={40} height={40} />
              <div>
                <div style={styles.floatingTitle}>Livraison</div>
                <div style={styles.floatingText}>15-30 min</div>
              </div>
            </div>
          </div>

          <div style={styles.showcaseContent}>
            <div style={styles.sectionBadge}>NOTRE APPLICATION</div>
            <h2 style={styles.showcaseTitle}>
              L'application de livraison la plus complète du Maroc
            </h2>
            <p style={styles.showcaseDesc}>
              Téléchargez Ghila et profitez d'une expérience de commande optimisée 
              avec toutes les fonctionnalités dont vous avez besoin.
            </p>

            <div style={styles.featuresList}>
              <div style={styles.featureListItem}>
                <div style={styles.checkCircle}>✓</div>
                <div>
                  <div style={styles.featureListTitle}>Suivi en temps réel</div>
                  <div style={styles.featureListDesc}>
                    Visualisez la position de votre livreur sur la carte
                  </div>
                </div>
              </div>

              <div style={styles.featureListItem}>
                <div style={styles.checkCircle}>✓</div>
                <div>
                  <div style={styles.featureListTitle}>Paiement sécurisé</div>
                  <div style={styles.featureListDesc}>
                    Carte bancaire, espèces ou portefeuille électronique
                  </div>
                </div>
              </div>

              <div style={styles.featureListItem}>
                <div style={styles.checkCircle}>✓</div>
                <div>
                  <div style={styles.featureListTitle}>Programme de fidélité</div>
                  <div style={styles.featureListDesc}>
                    Gagnez des points à chaque commande et débloquez des récompenses
                  </div>
                </div>
              </div>

              <div style={styles.featureListItem}>
                <div style={styles.checkCircle}>✓</div>
                <div>
                  <div style={styles.featureListTitle}>Support client 24/7</div>
                  <div style={styles.featureListDesc}>
                    Notre équipe est disponible pour vous aider à tout moment
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.downloadSection}>
              <div style={styles.downloadText}>Téléchargez maintenant :</div>
              <div style={styles.downloadButtons}>
                <div style={styles.downloadButton}>
                  <Image
                    src="/image/app-store-badge.png"
                    alt="App Store"
                    width={140}
                    height={48}
                  />
                </div>
                <div style={styles.downloadButton}>
                  <Image
                    src="/image/google-play-badge.png"
                    alt="Google Play"
                    width={140}
                    height={48}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COVERAGE MAP SECTION */}
      <section style={styles.coverageSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionBadge}>COUVERTURE NATIONALE</div>
            <h2 style={styles.sectionTitle}>Disponible dans tout le Maroc</h2>
            <p style={styles.sectionSubtitle}>
              Ghila est présent dans les principales villes marocaines
            </p>
          </div>

          <div style={styles.mapContainer}>
            <Image
              src="/image/morocco-map.png"
              alt="Carte du Maroc"
              width={800}
              height={600}
              style={styles.mapImage}
            />
          </div>

          <div style={styles.citiesGrid}>
            {[
              { name: 'Casablanca', image: '/image/city-casa.jpg', restaurants: '200+' },
              { name: 'Rabat', image: '/image/city-rabat.jpg', restaurants: '150+' },
              { name: 'Marrakech', image: '/image/city-marrakech.jpg', restaurants: '180+' },
              { name: 'Tanger', image: '/image/city-tanger.jpg', restaurants: '120+' },
              { name: 'Fès', image: '/image/city-fes.jpg', restaurants: '100+' },
              { name: 'Agadir', image: '/image/city-agadir.jpg', restaurants: '90+' },
            ].map((city, i) => (
              <div key={i} style={styles.cityCard} className="city-card">
                <div style={styles.cityImageContainer}>
                  <Image
                    src={city.image}
                    alt={city.name}
                    width={300}
                    height={220}
                    style={styles.cityImage}
                  />
                  <div style={styles.cityOverlay}>
                    <div style={styles.cityInfo}>
                      <h4 style={styles.cityName}>{city.name}</h4>
                      <div style={styles.cityRestaurants}>{city.restaurants} restaurants</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section style={styles.partnersSection}>
        <div style={styles.partnersGrid}>
          <div style={styles.partnerCard}>
            <div style={styles.partnerContent}>
              <div style={styles.partnerBadge}>COMMERÇANTS</div>
              <h3 style={styles.partnerTitle}>Développez votre activité avec Ghila</h3>
              <p style={styles.partnerDesc}>
                Rejoignez notre plateforme et augmentez votre visibilité auprès de 
                milliers de clients potentiels dans votre ville.
              </p>
              
              <ul style={styles.partnerList}>
                <li style={styles.partnerListItem}>
                  <span style={styles.partnerCheck}>✓</span>
                  Accès à une base clients élargie
                </li>
                <li style={styles.partnerListItem}>
                  <span style={styles.partnerCheck}>✓</span>
                  Outils de gestion avancés
                </li>
                <li style={styles.partnerListItem}>
                  <span style={styles.partnerCheck}>✓</span>
                  Support dédié et formation
                </li>
                <li style={styles.partnerListItem}>
                  <span style={styles.partnerCheck}>✓</span>
                  Commissions compétitives
                </li>
              </ul>

              <button style={styles.partnerButton}>Devenir partenaire</button>
            </div>
            <div style={styles.partnerImageContainer}>
              <Image
                src="/image/partner-merchant.jpg"
                alt="Commerçant partenaire"
                width={500}
                height={400}
                style={styles.partnerImage}
              />
            </div>
          </div>

          <div style={styles.partnerCard}>
            <div style={styles.partnerImageContainer}>
              <Image
                src="/image/partner-driver.jpg"
                alt="Livreur partenaire"
                width={500}
                height={400}
                style={styles.partnerImage}
              />
            </div>
            <div style={styles.partnerContent}>
              <div style={styles.partnerBadge}>LIVREURS</div>
              <h3 style={styles.partnerTitle}>Gagnez de l'argent avec flexibilité</h3>
              <p style={styles.partnerDesc}>
                Devenez livreur Ghila et profitez d'horaires flexibles avec des 
                revenus attractifs adaptés à votre rythme de vie.
              </p>
              
              <ul style={styles.partnerList}>
                <li style={styles.partnerListItem}>
                  <span style={styles.partnerCheck}>✓</span>
                  Horaires 100% flexibles
                </li>
                <li style={styles.partnerListItem}>
                  <span style={styles.partnerCheck}>✓</span>
                  Rémunération attractive
                </li>
                <li style={styles.partnerListItem}>
                  <span style={styles.partnerCheck}>✓</span>
                  Paiements hebdomadaires
                </li>
                <li style={styles.partnerListItem}>
                  <span style={styles.partnerCheck}>✓</span>
                  Assurance incluse
                </li>
              </ul>

              <button style={styles.partnerButton}>Devenir livreur</button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - MODERN SLIDER */}
      <section style={styles.testimonialsSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionBadgeWhite}>TÉMOIGNAGES</div>
            <h2 style={styles.sectionTitleWhite}>Ce que disent nos clients</h2>
            <p style={styles.sectionSubtitleWhite}>
              Plus de 50 000 utilisateurs satisfaits à travers le Maroc
            </p>
          </div>

          <div style={styles.testimonialsGrid}>
            {[
              {
                text: "Ghila a complètement changé ma façon de commander. L'application est intuitive et les livreurs sont toujours à l'heure. Je recommande vivement !",
                author: "Fatima Zahra",
                role: "Cliente régulière",
                location: "Casablanca",
                image: "/image/testimonial-1.jpg",
                rating: 5
              },
              {
                text: "En tant que restaurateur, Ghila nous a permis d'augmenter notre chiffre d'affaires de 40%. Le support est excellent et les outils de gestion sont très performants.",
                author: "Youssef Alami",
                role: "Propriétaire de restaurant",
                location: "Marrakech",
                image: "/image/testimonial-2.jpg",
                rating: 5
              },
              {
                text: "Je travaille comme livreur Ghila depuis 6 mois. Les horaires flexibles me permettent de concilier mes études et mon travail. Excellent complément de revenu !",
                author: "Mehdi Benali",
                role: "Livreur partenaire",
                location: "Rabat",
                image: "/image/testimonial-3.jpg",
                rating: 5
              },
            ].map((testimonial, i) => (
              <div key={i} style={styles.testimonialCard} className="testimonial-card">
                <div style={styles.testimonialRating}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} style={styles.star}>★</span>
                  ))}
                </div>
                <p style={styles.testimonialText}>"{testimonial.text}"</p>
                <div style={styles.testimonialAuthor}>
                  <div style={styles.testimonialAvatar}>
                    <Image
                      src={testimonial.image}
                      alt={testimonial.author}
                      width={56}
                      height={56}
                      style={styles.avatarImage}
                    />
                  </div>
                  <div style={styles.testimonialInfo}>
                    <div style={styles.testimonialName}>{testimonial.author}</div>
                    <div style={styles.testimonialRole}>{testimonial.role}</div>
                    <div style={styles.testimonialLocation}>📍 {testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL SECTION */}
      <section style={styles.finalCtaSection}>
        <div style={styles.finalCtaContainer}>
          <div style={styles.finalCtaContent}>
            <h2 style={styles.finalCtaTitle}>
              Prêt à découvrir Ghila ?
            </h2>
            <p style={styles.finalCtaText}>
              Rejoignez des milliers d'utilisateurs qui commandent déjà sur Ghila
            </p>
            <div style={styles.finalCtaButtons}>
              <button style={styles.finalCtaPrimary}>
                Télécharger l'application
              </button>
              <button style={styles.finalCtaSecondary}>
                Commander en ligne
              </button>
            </div>
          </div>
          <div style={styles.finalCtaImage}>
            <Image
              src="/image/cta-phones.png"
              alt="Ghila App"
              width={500}
              height={400}
              style={styles.ctaPhoneImage}
            />
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        .service-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .service-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 24px 48px rgba(12, 88, 39, 0.15);
        }

        .city-card {
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .city-card:hover {
          transform: scale(1.05);
        }

        .testimonial-card {
          transition: all 0.3s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-8px);
        }

        button {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(12, 88, 39, 0.25);
        }

        button:active {
          transform: translateY(0);
        }
      `}</style>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    backgroundColor: "#fff",
    overflow: "hidden",
  },

  // HERO SECTION - AMÉLIORÉ
  hero: {
    display: "grid",
    gridTemplateColumns: "50% 50%",
    minHeight: "100vh",
    backgroundColor: "#ffffff",
    position: "relative",
  },
  left: {
    padding: "120px 90px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",
    zIndex: 2,
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px 16px",
    backgroundColor: "#f0f9f4",
    borderRadius: "999px",
    marginBottom: "24px",
    width: "fit-content",
  },
  badgeText: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#0c5827",
    letterSpacing: "0.5px",
  },
  title: {
    fontSize: "64px",
    lineHeight: "1.05",
    fontWeight: 800,
    color: "#2e2e2e",
    marginBottom: "24px",
  },
  text: {
    fontSize: "18px",
    maxWidth: "520px",
    marginBottom: "36px",
    color: "#555",
    lineHeight: 1.7,
  },
  ctaGroup: {
    display: "flex",
    gap: "16px",
    marginBottom: "48px",
  },
  cta: {
    padding: "16px 32px",
    backgroundColor: "#0c5827",
    color: "#fff",
    borderRadius: "999px",
    fontSize: "16px",
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(12, 88, 39, 0.3)",
  },
  ctaSecondary: {
    padding: "16px 32px",
    backgroundColor: "transparent",
    color: "#0c5827",
    border: "2px solid #0c5827",
    borderRadius: "999px",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
  },
  stats: {
    display: "flex",
    alignItems: "center",
    gap: "32px",
    paddingTop: "24px",
    borderTop: "1px solid #e0e0e0",
  },
  statItem: {
    display: "flex",
    flexDirection: "column",
  },
  statNumber: {
    fontSize: "32px",
    fontWeight: 800,
    color: "#0c5827",
    lineHeight: 1,
    marginBottom: "4px",
    minWidth: "80px",
  },
  statLabel: {
    fontSize: "13px",
    color: "#666",
    fontWeight: 500,
  },
  statDivider: {
    width: "1px",
    height: "40px",
    backgroundColor: "#e0e0e0",
  },
  right: {
    position: "relative",
    overflow: "hidden",
  },
  track: {
    position: "absolute",
    inset: 0,
    transition: "transform 1.2s ease-in-out",
  },
  slide: {
    height: "100vh",
    position: "relative",
  },
  image: {
    objectFit: "cover",
  },
  heroOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(90deg, rgba(255,255,255,0.3) 0%, transparent 100%)",
    pointerEvents: "none",
  },

  // SERVICES SECTION - PREMIUM
  servicesSection: {
    padding: "120px 90px",
    backgroundColor: "#fafafa",
  },
  container: {
    maxWidth: "1400px",
    margin: "0 auto",
  },
  sectionHeader: {
    textAlign: "center",
    marginBottom: "80px",
  },
  sectionBadge: {
    display: "inline-block",
    padding: "6px 16px",
    backgroundColor: "#0c5827",
    color: "#fff",
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    borderRadius: "999px",
    marginBottom: "16px",
  },
  sectionBadgeWhite: {
    display: "inline-block",
    padding: "6px 16px",
    backgroundColor: "rgba(255,255,255,0.2)",
    color: "#fff",
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    borderRadius: "999px",
    marginBottom: "16px",
  },
  sectionTitle: {
    fontSize: "52px",
    fontWeight: 800,
    color: "#2e2e2e",
    marginBottom: "20px",
    lineHeight: 1.2,
  },
  sectionTitleWhite: {
    fontSize: "52px",
    fontWeight: 800,
    color: "#fff",
    marginBottom: "20px",
    lineHeight: 1.2,
  },
  sectionSubtitle: {
    fontSize: "20px",
    color: "#666",
    maxWidth: "600px",
    margin: "0 auto",
    lineHeight: 1.6,
  },
  sectionSubtitleWhite: {
    fontSize: "20px",
    color: "rgba(255,255,255,0.9)",
    maxWidth: "600px",
    margin: "0 auto",
    lineHeight: 1.6,
  },
  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "40px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  serviceCard: {
    padding: "48px 40px",
    backgroundColor: "#fff",
    borderRadius: "24px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
    border: "1px solid #f0f0f0",
  },
  serviceIconWrapper: {
    width: "80px",
    height: "80px",
    backgroundColor: "#f0f9f4",
    borderRadius: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "28px",
  },
  serviceIcon: {
    objectFit: "contain",
  },
  serviceTitle: {
    fontSize: "26px",
    fontWeight: 700,
    color: "#2e2e2e",
    marginBottom: "16px",
  },
  serviceDesc: {
    fontSize: "16px",
    color: "#666",
    lineHeight: 1.7,
    marginBottom: "24px",
  },
  serviceFeatures: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
  },
  featureBadge: {
    padding: "6px 14px",
    backgroundColor: "#f0f9f4",
    color: "#0c5827",
    fontSize: "13px",
    fontWeight: 600,
    borderRadius: "999px",
  },

  // HOW IT WORKS - MODERN
  howItWorksSection: {
    padding: "120px 90px",
    backgroundColor: "#0c5827",
  },
  stepsContainer: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr auto 1fr",
    gap: "0",
    alignItems: "center",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  stepCard: {
    textAlign: "center",
    padding: "0 20px",
  },
  stepNumberBadge: {
    width: "56px",
    height: "56px",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    fontWeight: 800,
    color: "#fff",
    margin: "0 auto 32px",
  },
  stepImageBox: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: "20px",
    padding: "32px",
    marginBottom: "28px",
  },
  stepImage: {
    objectFit: "contain",
    borderRadius: "12px",
  },
  stepTitle: {
    fontSize: "24px",
    fontWeight: 700,
    color: "#fff",
    marginBottom: "12px",
  },
  stepDesc: {
    fontSize: "15px",
    color: "rgba(255,255,255,0.85)",
    lineHeight: 1.6,
  },
  stepConnector: {
    fontSize: "40px",
    color: "rgba(255,255,255,0.3)",
    fontWeight: 300,
    padding: "0 20px",
  },

  // APP SHOWCASE - SPLIT
  appShowcaseSection: {
    padding: "120px 90px",
    backgroundColor: "#fff",
  },
  showcaseGrid: {
    display: "grid",
    gridTemplateColumns: "45% 55%",
    gap: "100px",
    maxWidth: "1400px",
    margin: "0 auto",
    alignItems: "center",
  },
  showcaseImageSide: {
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "60px 0",
  },
  phoneFrame: {
    position: "relative",
    boxShadow: "0 40px 80px rgba(0,0,0,0.15)",
    borderRadius: "40px",
    overflow: "hidden",
  },
  phoneScreen: {
    display: "block",
    borderRadius: "40px",
  },
  floatingCard: {
    position: "absolute",
    backgroundColor: "#fff",
    padding: "16px 20px",
    borderRadius: "16px",
    boxShadow: "0 12px 32px rgba(0,0,0,0.12)",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    animation: "float 3s ease-in-out infinite",
  },
  floatingTitle: {
    fontSize: "14px",
    fontWeight: 700,
    color: "#2e2e2e",
  },
  floatingText: {
    fontSize: "12px",
    color: "#0c5827",
    fontWeight: 600,
  },
  showcaseContent: {
    maxWidth: "600px",
  },
  showcaseTitle: {
    fontSize: "48px",
    fontWeight: 800,
    color: "#2e2e2e",
    marginBottom: "24px",
    lineHeight: 1.2,
  },
  showcaseDesc: {
    fontSize: "18px",
    color: "#666",
    lineHeight: 1.7,
    marginBottom: "48px",
  },
  featuresList: {
    marginBottom: "48px",
  },
  featureListItem: {
    display: "flex",
    gap: "20px",
    marginBottom: "28px",
  },
  checkCircle: {
    width: "32px",
    height: "32px",
    backgroundColor: "#0c5827",
    borderRadius: "50%",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    fontWeight: 700,
    flexShrink: 0,
  },
  featureListTitle: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#2e2e2e",
    marginBottom: "6px",
  },
  featureListDesc: {
    fontSize: "15px",
    color: "#666",
    lineHeight: 1.6,
  },
  downloadSection: {
    paddingTop: "32px",
    borderTop: "1px solid #e0e0e0",
  },
  downloadText: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#666",
    marginBottom: "16px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  downloadButtons: {
    display: "flex",
    gap: "16px",
  },
  downloadButton: {
    cursor: "pointer",
    transition: "transform 0.2s",
  },

  // COVERAGE SECTION
  coverageSection: {
    padding: "120px 90px",
    backgroundColor: "#fafafa",
  },
  mapContainer: {
    maxWidth: "900px",
    margin: "60px auto 80px",
    textAlign: "center",
  },
  mapImage: {
    width: "100%",
    height: "auto",
    objectFit: "contain",
  },
  citiesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "32px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  cityCard: {
    borderRadius: "20px",
    overflow: "hidden",
    backgroundColor: "#fff",
    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
  },
  cityImageContainer: {
    position: "relative",
    width: "100%",
    height: "260px",
    overflow: "hidden",
  },
  cityImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  cityOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
    display: "flex",
    alignItems: "flex-end",
    padding: "24px",
  },
  cityInfo: {
    color: "#fff",
  },
  cityName: {
    fontSize: "24px",
    fontWeight: 700,
    marginBottom: "4px",
  },
  cityRestaurants: {
    fontSize: "14px",
    opacity: 0.9,
  },

  // PARTNERS SECTION
  partnersSection: {
    padding: "120px 90px",
    backgroundColor: "#fff",
  },
  partnersGrid: {
    display: "grid",
    gap: "80px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  partnerCard: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "80px",
    alignItems: "center",
    backgroundColor: "#fafafa",
    borderRadius: "32px",
    overflow: "hidden",
  },
  partnerImageContainer: {
    width: "100%",
    height: "500px",
    position: "relative",
  },
  partnerImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  partnerContent: {
    padding: "60px 60px 60px 0",
  },
  partnerBadge: {
    display: "inline-block",
    padding: "6px 16px",
    backgroundColor: "#0c5827",
    color: "#fff",
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "1.5px",
    borderRadius: "999px",
    marginBottom: "20px",
  },
  partnerTitle: {
    fontSize: "40px",
    fontWeight: 800,
    color: "#2e2e2e",
    marginBottom: "20px",
    lineHeight: 1.2,
  },
  partnerDesc: {
    fontSize: "17px",
    color: "#666",
    lineHeight: 1.7,
    marginBottom: "32px",
  },
  partnerList: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 40px 0",
  },
  partnerListItem: {
    fontSize: "16px",
    color: "#2e2e2e",
    marginBottom: "16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  partnerCheck: {
    width: "24px",
    height: "24px",
    backgroundColor: "#0c5827",
    color: "#fff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 700,
    flexShrink: 0,
  },
  partnerButton: {
    padding: "18px 40px",
    backgroundColor: "#0c5827",
    color: "#fff",
    border: "none",
    borderRadius: "999px",
    fontSize: "17px",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(12, 88, 39, 0.3)",
  },

  // TESTIMONIALS - MODERN
  testimonialsSection: {
    padding: "120px 90px",
    backgroundColor: "#0c5827",
  },
  testimonialsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "40px",
    maxWidth: "1400px",
    margin: "0 auto",
  },
  testimonialCard: {
    padding: "40px",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: "24px",
    border: "1px solid rgba(255,255,255,0.12)",
    backdropFilter: "blur(10px)",
  },
  testimonialRating: {
    marginBottom: "20px",
  },
  star: {
    color: "#ffd700",
    fontSize: "20px",
    marginRight: "4px",
  },
  testimonialText: {
    fontSize: "16px",
    color: "#fff",
    lineHeight: 1.7,
    marginBottom: "32px",
    fontStyle: "italic",
  },
  testimonialAuthor: {
    display: "flex",
    gap: "16px",
    alignItems: "center",
  },
  testimonialAvatar: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    overflow: "hidden",
    border: "3px solid rgba(255,255,255,0.2)",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  testimonialInfo: {
    flex: 1,
  },
  testimonialName: {
    fontSize: "17px",
    fontWeight: 700,
    color: "#fff",
    marginBottom: "4px",
  },
  testimonialRole: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.7)",
    marginBottom: "4px",
  },
  testimonialLocation: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.6)",
  },

  // FINAL CTA
  finalCtaSection: {
    padding: "120px 90px",
    backgroundColor: "#f0f9f4",
  },
  finalCtaContainer: {
    maxWidth: "1400px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "80px",
    alignItems: "center",
  },
  finalCtaContent: {
    maxWidth: "600px",
  },
  finalCtaTitle: {
    fontSize: "56px",
    fontWeight: 800,
    color: "#2e2e2e",
    marginBottom: "24px",
    lineHeight: 1.1,
  },
  finalCtaText: {
    fontSize: "20px",
    color: "#666",
    marginBottom: "40px",
    lineHeight: 1.6,
  },
  finalCtaButtons: {
    display: "flex",
    gap: "20px",
  },
  finalCtaPrimary: {
    padding: "18px 40px",
    backgroundColor: "#0c5827",
    color: "#fff",
    border: "none",
    borderRadius: "999px",
    fontSize: "17px",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(12, 88, 39, 0.3)",
  },
  finalCtaSecondary: {
    padding: "18px 40px",
    backgroundColor: "transparent",
    color: "#0c5827",
    border: "2px solid #0c5827",
    borderRadius: "999px",
    fontSize: "17px",
    fontWeight: 600,
    cursor: "pointer",
  },
  finalCtaImage: {
    display: "flex",
    justifyContent: "center",
  },
  ctaPhoneImage: {
    objectFit: "contain",
  },
};