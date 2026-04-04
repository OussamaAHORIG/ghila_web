"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { 
  MdStar, 
  MdAccessTime, 
  MdOutlineDirectionsBike, 
  MdSearch, 
  MdTune,
  MdFavoriteBorder,
  MdFavorite
} from "react-icons/md";
import { FiArrowLeft } from "react-icons/fi";

export default function RestaurantsPage() {
  const [activeCategory, setActiveCategory] = useState("Tous");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);

  // Données enrichies (Prêtes pour une API)
  const allRestaurants = [
    {
      id: 1,
      name: "Le Riad Authentique",
      cuisine: "Marocain",
      rating: 4.8,
      time: "25-35 min",
      deliveryFee: "Gratuit",
      image: "https://images.unsplash.com/photo-1541518763531-445022d5f38a?q=80&w=800&auto=format&fit=crop",
      isClosed: false,
      promo: "Offre: -20% sur les Tajines"
    },
    {
      id: 2,
      name: "Pizza Napoli Premium",
      cuisine: "Italien",
      rating: 4.6,
      time: "15-25 min",
      deliveryFee: "5.00 MAD",
      image: "https://images.unsplash.com/photo-1574123853635-117f29474b4d?q=80&w=800&auto=format&fit=crop",
      isClosed: false,
      promo: null
    },
    {
      id: 3,
      name: "Sushi Master Luxe",
      cuisine: "Japonais",
      rating: 4.9,
      time: "40-50 min",
      deliveryFee: "Gratuit",
      image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
      isClosed: true,
      promo: "Nouveau"
    },
    {
      id: 4,
      name: "Gourmet Burger",
      cuisine: "Fast Food",
      rating: 4.5,
      time: "20-30 min",
      deliveryFee: "8.00 MAD",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
      isClosed: false,
      promo: "1 acheté = 1 offert"
    }
  ];

  const categories = ["Tous", "Marocain", "Italien", "Japonais", "Fast Food", "Petit-Déj"];

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  return (
    <main style={styles.page}>
      {/* HEADER SECTION */}
      <header style={styles.header}>
        <div style={styles.headerTop}>
          <Link href="/client" style={styles.backBtn}>
            <FiArrowLeft size={18} /> Dashboard
          </Link>
          <div style={styles.searchWrapper}>
            <MdSearch style={styles.searchIcon} />
            <input 
              style={styles.input} 
              placeholder="Rechercher une cuisine ou un restaurant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div style={styles.categoryScroll}>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                ...styles.catChip,
                backgroundColor: activeCategory === cat ? "#0c5827" : "#fff",
                color: activeCategory === cat ? "#fff" : "#1a1a1a",
                boxShadow: activeCategory === cat ? "0 4px 12px rgba(12,88,39,0.2)" : "none"
              }}
            >
              {cat}
            </button>
          ))}
          <button style={styles.filterBtn}><MdTune /> Filtres</button>
        </div>
      </header>

      {/* RESULTS SECTION */}
      <section style={styles.content}>
        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>Plus de 40 restaurants à proximité</h2>
          <span style={styles.sortText}>Trier par: <b>Pertinence</b></span>
        </div>

        <div style={styles.grid}>
          {allRestaurants.map((res) => (
            <div key={res.id} style={styles.card}>
              <div style={styles.imgContainer}>
                <img src={res.image} alt={res.name} style={{...styles.img, filter: res.isClosed ? 'grayscale(0.8)' : 'none'}} />
                <button onClick={() => toggleFavorite(res.id)} style={styles.favBtn}>
                  {favorites.includes(res.id) ? <MdFavorite color="#e74c3c" /> : <MdFavoriteBorder />}
                </button>
                {res.promo && <div style={styles.promoLabel}>{res.promo}</div>}
                {res.isClosed && <div style={styles.closedOverlay}>Fermé pour le moment</div>}
              </div>

              <div style={styles.cardInfo}>
                <div style={styles.resRow}>
                  <h3 style={styles.resName}>{res.name}</h3>
                  <div style={styles.resRating}>
                    <MdStar color="#FFB800" /> {res.rating}
                  </div>
                </div>
                
                <p style={styles.resMeta}>{res.cuisine} • Livraison {res.deliveryFee}</p>
                
                <div style={styles.resFooter}>
                  <div style={styles.resTime}>
                    <MdAccessTime size={14} /> {res.time}
                  </div>
                  <Link href={`/restaurants/${res.id}`} style={styles.menuLink}>
                    Voir le menu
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
  page: {
    backgroundColor: "#FDFDFD",
    minHeight: "100vh",
    fontFamily: "'Inter', sans-serif",
  },
  header: {
    padding: "30px 60px",
    backgroundColor: "#fff",
    borderBottom: "1px solid #F0F0F0",
    position: "sticky",
    top: 0,
    zIndex: 50,
  },
  headerTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "25px",
    gap: "40px",
  },
  backBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
    color: "#666",
    fontSize: "14px",
    fontWeight: 600,
  },
  searchWrapper: {
    flex: 1,
    maxWidth: "600px",
    position: "relative",
  },
  searchIcon: {
    position: "absolute",
    left: "18px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#A0A0A0",
    fontSize: "20px",
  },
  input: {
    width: "100%",
    padding: "14px 14px 14px 50px",
    borderRadius: "14px",
    border: "1px solid #E5E5E5",
    backgroundColor: "#F8F8F8",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s",
  },
  categoryScroll: {
    display: "flex",
    gap: "12px",
    overflowX: "auto",
    paddingBottom: "5px",
  },
  catChip: {
    padding: "10px 22px",
    borderRadius: "12px",
    border: "1px solid #EAEAEA",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
    whiteSpace: "nowrap",
  },
  filterBtn: {
    marginLeft: "auto",
    padding: "10px 18px",
    borderRadius: "12px",
    border: "1px solid #1a1a1a",
    backgroundColor: "#fff",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontWeight: 700,
    cursor: "pointer",
  },
  content: {
    padding: "40px 60px",
    maxWidth: "1600px",
    margin: "0 auto",
  },
  sectionHead: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: "30px",
  },
  sectionTitle: {
    fontSize: "28px",
    fontWeight: 800,
    color: "#1A1A1A",
    margin: 0,
  },
  sortText: {
    fontSize: "14px",
    color: "#666",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: "35px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "24px",
    overflow: "hidden",
    transition: "transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
    cursor: "pointer",
    border: "1px solid transparent",
    ":hover": {
      transform: "translateY(-8px)",
    }
  },
  imgContainer: {
    position: "relative",
    height: "210px",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "24px",
  },
  favBtn: {
    position: "absolute",
    top: "15px",
    right: "15px",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "rgba(255,255,255,0.9)",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    cursor: "pointer",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  promoLabel: {
    position: "absolute",
    bottom: "15px",
    left: "15px",
    backgroundColor: "#0c5827",
    color: "#fff",
    padding: "6px 14px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: 700,
  },
  closedOverlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 800,
    fontSize: "18px",
    borderRadius: "24px",
  },
  cardInfo: {
    padding: "18px 5px",
  },
  resRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "6px",
  },
  resName: {
    fontSize: "19px",
    fontWeight: 700,
    color: "#1A1A1A",
    margin: 0,
  },
  resRating: {
    backgroundColor: "#F5F5F5",
    padding: "4px 8px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  resMeta: {
    fontSize: "14px",
    color: "#777",
    margin: "0 0 15px 0",
  },
  resFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  resTime: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#1A1A1A",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    backgroundColor: "#F0F9F4",
    padding: "6px 12px",
    borderRadius: "99px",
  },
  menuLink: {
    color: "#0c5827",
    fontWeight: 700,
    fontSize: "14px",
    textDecoration: "none",
  }
};