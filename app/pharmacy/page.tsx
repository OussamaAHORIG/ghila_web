"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MdStar, MdAccessTime, MdSearch, MdTune,
  MdFavoriteBorder, MdFavorite, MdLocalOffer, MdLocalPharmacy,
  MdVerified, MdEmergency,
} from "react-icons/md";
import { FiArrowLeft } from "react-icons/fi";

export default function PharmaciesPage() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);

  const allPharmacies = [
    {
      id: 1,
      name: "Pharmacie Al Shifa",
      type: "Générale",
      rating: 4.9,
      time: "20-30 min",
      deliveryFee: "Gratuit",
      minOrder: "50 MAD",
      image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=800&auto=format&fit=crop",
      isClosed: false,
      promo: "-10% sur les vitamines",
      isGuard: true,
    },
    {
      id: 2,
      name: "Pharmacie Centrale",
      type: "Générale",
      rating: 4.7,
      time: "25-35 min",
      deliveryFee: "5.00 MAD",
      minOrder: "80 MAD",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop",
      isClosed: false,
      promo: null,
      isGuard: false,
    },
    {
      id: 3,
      name: "Pharmacie Bio Santé",
      type: "Homéopathie & Bio",
      rating: 4.8,
      time: "30-45 min",
      deliveryFee: "Gratuit",
      minOrder: "100 MAD",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
      isClosed: false,
      promo: "100% Naturel",
      isGuard: false,
    },
    {
      id: 4,
      name: "Pharmacie de Nuit",
      type: "24h/24",
      rating: 4.6,
      time: "15-25 min",
      deliveryFee: "8.00 MAD",
      minOrder: "60 MAD",
      image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=800&auto=format&fit=crop",
      isClosed: false,
      promo: "Ouvert 24h/24",
      isGuard: true,
    },
    {
      id: 5,
      name: "Pharmacie Gueliz Plus",
      type: "Dermopharmacie",
      rating: 4.5,
      time: "35-50 min",
      deliveryFee: "Gratuit",
      minOrder: "120 MAD",
      image: "https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=800&auto=format&fit=crop",
      isClosed: true,
      promo: null,
      isGuard: false,
    },
    {
      id: 6,
      name: "Pharmacie Enfants & Maman",
      type: "Pédiatrie",
      rating: 4.9,
      time: "20-30 min",
      deliveryFee: "Gratuit",
      minOrder: "70 MAD",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=800&auto=format&fit=crop",
      isClosed: false,
      promo: "Spécialiste bébé",
      isGuard: false,
    },
  ];

  const categories = ["Tous", "Générale", "24h/24", "Homéopathie & Bio", "Dermopharmacie", "Pédiatrie"];

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);
  };

  const filtered = allPharmacies.filter((p) => {
    const matchCat = activeCategory === "Tous" || p.type === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main style={styles.page}>

      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.headerTop}>
          <Link href="/client" style={styles.backBtn}>
            <FiArrowLeft size={18} /> Dashboard
          </Link>
          <div style={styles.searchWrapper}>
            <MdSearch style={styles.searchIcon} />
            <input
              style={styles.input}
              placeholder="Rechercher une pharmacie ou un médicament..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div style={styles.categoryScroll}>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{
                ...styles.catChip,
                backgroundColor: activeCategory === cat ? "#0c5827" : "#fff",
                color: activeCategory === cat ? "#fff" : "#1a1a1a",
                boxShadow: activeCategory === cat ? "0 4px 12px rgba(12,88,39,0.2)" : "none",
              }}>
              {cat}
            </button>
          ))}
          <button style={styles.filterBtn}><MdTune /> Filtres</button>
        </div>
      </header>

      <section style={styles.content}>

        {/* BANNER */}
        <div style={styles.banner}>
          <div>
            <p style={styles.bannerTag}>💊 Livraison Médicaments</p>
            <h2 style={styles.bannerTitle}>Votre santé livrée à domicile</h2>
            <p style={styles.bannerSub}>Ordonnance ou sans ordonnance — rapide, discret, fiable</p>
          </div>
          <div style={styles.bannerIcons}>
            <div style={styles.bannerBadge}><MdVerified size={20} /> Pharmaciens certifiés</div>
            <div style={styles.bannerBadge}><MdEmergency size={20} /> Urgences disponibles</div>
          </div>
        </div>

        {/* URGENCY STRIP */}
        <div style={styles.urgencyStrip}>
          <span style={styles.urgencyDot}></span>
          <span style={styles.urgencyText}>
            <b>Pharmacies de garde actives :</b> Al Shifa · Pharmacie de Nuit
          </span>
          <span style={styles.urgencyBadge}>🟢 2 disponibles maintenant</span>
        </div>

        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>{filtered.length} pharmacies à proximité</h2>
          <span style={styles.sortText}>Trier par: <b>Pertinence</b></span>
        </div>

        <div style={styles.grid}>
          {filtered.map((pharmacy) => (
            <div key={pharmacy.id} style={styles.card}>
              <div style={styles.imgContainer}>
                <img
                  src={pharmacy.image}
                  alt={pharmacy.name}
                  style={{ ...styles.img, filter: pharmacy.isClosed ? "grayscale(0.8)" : "none" }}
                />
                <button onClick={() => toggleFavorite(pharmacy.id)} style={styles.favBtn}>
                  {favorites.includes(pharmacy.id) ? <MdFavorite color="#e74c3c" /> : <MdFavoriteBorder />}
                </button>
                {pharmacy.isGuard && (
                  <div style={styles.guardBadge}>🟢 Garde</div>
                )}
                {pharmacy.promo && (
                  <div style={styles.promoLabel}><MdLocalOffer size={12} /> {pharmacy.promo}</div>
                )}
                {pharmacy.isClosed && (
                  <div style={styles.closedOverlay}>Fermé pour le moment</div>
                )}
              </div>

              <div style={styles.cardInfo}>
                <div style={styles.resRow}>
                  <h3 style={styles.resName}>{pharmacy.name}</h3>
                  <div style={styles.resRating}><MdStar color="#FFB800" /> {pharmacy.rating}</div>
                </div>
                <p style={styles.resMeta}>{pharmacy.type} • Min. {pharmacy.minOrder}</p>
                <div style={styles.resFooter}>
                  <div style={styles.resTime}><MdAccessTime size={14} /> {pharmacy.time}</div>
                  <div style={styles.deliveryBadge}>🚴 {pharmacy.deliveryFee}</div>
                  <Link href={`/pharmacies/${pharmacy.id}`} style={styles.menuLink}>
                    Commander →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  page: { backgroundColor: "#FDFDFD", minHeight: "100vh", fontFamily: "'Inter', sans-serif" },
  header: { padding: "30px 60px", backgroundColor: "#fff", borderBottom: "1px solid #F0F0F0", position: "sticky", top: 0, zIndex: 50 },
  headerTop: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "25px", gap: "40px" },
  backBtn: { display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", color: "#666", fontSize: "14px", fontWeight: 600 },
  searchWrapper: { flex: 1, maxWidth: "600px", position: "relative" },
  searchIcon: { position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)", color: "#A0A0A0", fontSize: "20px" },
  input: { width: "100%", padding: "14px 14px 14px 50px", borderRadius: "14px", border: "1px solid #E5E5E5", backgroundColor: "#F8F8F8", fontSize: "15px", outline: "none" },
  categoryScroll: { display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "5px" },
  catChip: { padding: "10px 22px", borderRadius: "12px", border: "1px solid #EAEAEA", fontSize: "14px", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" },
  filterBtn: { marginLeft: "auto", padding: "10px 18px", borderRadius: "12px", border: "1px solid #1a1a1a", backgroundColor: "#fff", display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, cursor: "pointer" },
  content: { padding: "40px 60px", maxWidth: "1600px", margin: "0 auto" },

  // BANNER
  banner: { background: "linear-gradient(135deg, #0c5827 0%, #1a8a40 100%)", borderRadius: "24px", padding: "40px 50px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  bannerTag: { color: "rgba(255,255,255,0.8)", fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" },
  bannerTitle: { color: "#fff", fontSize: "28px", fontWeight: 800, margin: "0 0 10px 0" },
  bannerSub: { color: "rgba(255,255,255,0.7)", fontSize: "15px", margin: 0 },
  bannerIcons: { display: "flex", flexDirection: "column", gap: "12px" },
  bannerBadge: { display: "flex", alignItems: "center", gap: "8px", backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", padding: "10px 18px", borderRadius: "12px", fontSize: "14px", fontWeight: 600, whiteSpace: "nowrap" },

  // URGENCY STRIP
  urgencyStrip: { display: "flex", alignItems: "center", gap: "12px", backgroundColor: "#FFF8E7", border: "1px solid #FFE08A", borderRadius: "14px", padding: "14px 22px", marginBottom: "30px" },
  urgencyDot: { width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#22c55e", flexShrink: 0, boxShadow: "0 0 0 3px rgba(34,197,94,0.25)" },
  urgencyText: { flex: 1, fontSize: "14px", color: "#555" },
  urgencyBadge: { fontSize: "13px", fontWeight: 700, color: "#0c5827", backgroundColor: "#F0F9F4", padding: "6px 14px", borderRadius: "99px" },

  sectionHead: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "30px" },
  sectionTitle: { fontSize: "28px", fontWeight: 800, color: "#1A1A1A", margin: 0 },
  sortText: { fontSize: "14px", color: "#666" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "35px" },
  card: { backgroundColor: "#fff", borderRadius: "24px", overflow: "hidden", cursor: "pointer" },
  imgContainer: { position: "relative", height: "210px" },
  img: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "24px" },
  favBtn: { position: "absolute", top: "15px", right: "15px", width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.9)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", cursor: "pointer", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" },
  guardBadge: { position: "absolute", top: "15px", left: "15px", backgroundColor: "#22c55e", color: "#fff", padding: "5px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 700 },
  promoLabel: { position: "absolute", bottom: "15px", left: "15px", backgroundColor: "#0c5827", color: "#fff", padding: "6px 14px", borderRadius: "8px", fontSize: "12px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" },
  closedOverlay: { position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: "18px", borderRadius: "24px" },
  cardInfo: { padding: "18px 5px" },
  resRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" },
  resName: { fontSize: "19px", fontWeight: 700, color: "#1A1A1A", margin: 0 },
  resRating: { backgroundColor: "#F5F5F5", padding: "4px 8px", borderRadius: "8px", fontSize: "13px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" },
  resMeta: { fontSize: "14px", color: "#777", margin: "0 0 15px 0" },
  resFooter: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" },
  resTime: { fontSize: "13px", fontWeight: 600, color: "#1A1A1A", display: "flex", alignItems: "center", gap: "5px", backgroundColor: "#F0F9F4", padding: "6px 12px", borderRadius: "99px" },
  deliveryBadge: { fontSize: "13px", fontWeight: 600, color: "#0c5827", backgroundColor: "#F0F9F4", padding: "6px 12px", borderRadius: "99px" },
  menuLink: { color: "#0c5827", fontWeight: 700, fontSize: "14px", textDecoration: "none" },
};