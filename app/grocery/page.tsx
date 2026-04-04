"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MdStar, MdAccessTime, MdSearch, MdTune,
  MdFavoriteBorder, MdFavorite, MdLocalOffer, MdStorefront,
} from "react-icons/md";
import { FiArrowLeft } from "react-icons/fi";

export default function SupermarchePage() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);

  const allSupermarches = [
    {
      id: 1, name: "Carrefour Market", type: "Grande Surface", rating: 4.7,
      time: "30-45 min", deliveryFee: "Gratuit", minOrder: "150 MAD",
      image: "https://images.unsplash.com/photo-1601924638867-3b6630220ae6?q=80&w=800&auto=format&fit=crop",
      isClosed: false, promo: "-15% sur les fruits & légumes",
    },
    {
      id: 2, name: "Marjane", type: "Hypermarché", rating: 4.5,
      time: "40-55 min", deliveryFee: "10.00 MAD", minOrder: "200 MAD",
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop",
      isClosed: false, promo: null,
    },
    {
      id: 3, name: "Aswak Assalam", type: "Supermarché", rating: 4.4,
      time: "25-35 min", deliveryFee: "Gratuit", minOrder: "100 MAD",
      image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?q=80&w=800&auto=format&fit=crop",
      isClosed: false, promo: "Nouveau",
    },
    {
      id: 4, name: "BIM", type: "Discount", rating: 4.2,
      time: "20-30 min", deliveryFee: "5.00 MAD", minOrder: "80 MAD",
      image: "https://images.unsplash.com/photo-1534723328310-e82dad3ee43f?q=80&w=800&auto=format&fit=crop",
      isClosed: false, promo: "3 pour le prix de 2",
    },
    {
      id: 5, name: "Label'Vie", type: "Supermarché", rating: 4.6,
      time: "35-50 min", deliveryFee: "Gratuit", minOrder: "150 MAD",
      image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=800&auto=format&fit=crop",
      isClosed: true, promo: null,
    },
    {
      id: 6, name: "Épicerie Bio Marrakech", type: "Bio & Naturel", rating: 4.9,
      time: "20-35 min", deliveryFee: "Gratuit", minOrder: "120 MAD",
      image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=800&auto=format&fit=crop",
      isClosed: false, promo: "100% Bio",
    },
  ];

  const categories = ["Tous", "Hypermarché", "Supermarché", "Discount", "Bio & Naturel", "Grande Surface"];

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);
  };

  const filtered = allSupermarches.filter((s) => {
    const matchCat = activeCategory === "Tous" || s.type === activeCategory;
    const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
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
            <input style={styles.input}
              placeholder="Rechercher un supermarché ou un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div style={styles.categoryScroll}>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              style={{ ...styles.catChip,
                backgroundColor: activeCategory === cat ? "#0c5827" : "#fff",
                color: activeCategory === cat ? "#fff" : "#1a1a1a",
                boxShadow: activeCategory === cat ? "0 4px 12px rgba(12,88,39,0.2)" : "none" }}>
              {cat}
            </button>
          ))}
          <button style={styles.filterBtn}><MdTune /> Filtres</button>
        </div>
      </header>

      {/* CONTENT */}
      <section style={styles.content}>

        {/* BANNER */}
        <div style={styles.banner}>
          <div>
            <p style={styles.bannerTag}>🛒 Livraison Express</p>
            <h2 style={styles.bannerTitle}>Vos courses livrées en moins d'1h</h2>
            <p style={styles.bannerSub}>Commandez depuis les meilleurs supermarchés de votre ville</p>
          </div>
          <MdStorefront size={100} color="rgba(255,255,255,0.15)" />
        </div>

        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>{filtered.length} supermarchés disponibles</h2>
          <span style={styles.sortText}>Trier par: <b>Pertinence</b></span>
        </div>

        <div style={styles.grid}>
          {filtered.map((store) => (
            <div key={store.id} style={styles.card}>
              <div style={styles.imgContainer}>
                <img src={store.image} alt={store.name}
                  style={{ ...styles.img, filter: store.isClosed ? "grayscale(0.8)" : "none" }} />
                <button onClick={() => toggleFavorite(store.id)} style={styles.favBtn}>
                  {favorites.includes(store.id) ? <MdFavorite color="#e74c3c" /> : <MdFavoriteBorder />}
                </button>
                {store.promo && (
                  <div style={styles.promoLabel}><MdLocalOffer size={12} /> {store.promo}</div>
                )}
                {store.isClosed && <div style={styles.closedOverlay}>Fermé pour le moment</div>}
              </div>

              <div style={styles.cardInfo}>
                <div style={styles.resRow}>
                  <h3 style={styles.resName}>{store.name}</h3>
                  <div style={styles.resRating}><MdStar color="#FFB800" /> {store.rating}</div>
                </div>
                <p style={styles.resMeta}>{store.type} • Min. {store.minOrder}</p>
                <div style={styles.resFooter}>
                  <div style={styles.resTime}><MdAccessTime size={14} /> {store.time}</div>
                  <div style={styles.deliveryBadge}>🚴 {store.deliveryFee}</div>
                  <Link href={`/supermarches/${store.id}`} style={styles.menuLink}>Commander →</Link>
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
  banner: { background: "linear-gradient(135deg, #0c5827 0%, #1a8a40 100%)", borderRadius: "24px", padding: "40px 50px", marginBottom: "40px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  bannerTag: { color: "rgba(255,255,255,0.8)", fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" },
  bannerTitle: { color: "#fff", fontSize: "28px", fontWeight: 800, margin: "0 0 10px 0" },
  bannerSub: { color: "rgba(255,255,255,0.7)", fontSize: "15px", margin: 0 },
  sectionHead: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "30px" },
  sectionTitle: { fontSize: "28px", fontWeight: 800, color: "#1A1A1A", margin: 0 },
  sortText: { fontSize: "14px", color: "#666" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "35px" },
  card: { backgroundColor: "#fff", borderRadius: "24px", overflow: "hidden", cursor: "pointer" },
  imgContainer: { position: "relative", height: "210px" },
  img: { width: "100%", height: "100%", objectFit: "cover", borderRadius: "24px" },
  favBtn: { position: "absolute", top: "15px", right: "15px", width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.9)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", cursor: "pointer", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" },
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