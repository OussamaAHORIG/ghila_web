"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  
  // 1. State for visibility
  const [visible, setVisible] = useState(true);

  // 2. Scroll Logic
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // If scrolling down AND passed the top (more than 50px), hide navbar
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setVisible(false);
      } else {
        // If scrolling up, show navbar
        setVisible(true);
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup listener on unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav 
      style={{
        ...styles.nav,
        // 3. Dynamic Transformation
        transform: visible ? "translateY(0)" : "translateY(-100%)",
      }}
    >
      {/* Animations CSS */}
      <style jsx>{`
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideIn {
          0% { transform: translateX(100%); }
          100% { transform: translateX(0); }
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

        .join-btn {
          transition: all 0.3s ease;
        }

        .join-btn:hover {
          background-color: #04361b;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(45, 166, 115, 0.3);
        }

        .icon-circle {
          transition: all 0.3s ease;
        }

        .icon-circle:hover {
          background-color: #f5f5f5;
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .dropdown {
          animation: slideDown 0.3s ease-out;
        }

        .drop-item {
          transition: all 0.2s ease;
        }

        .drop-item:hover {
          background-color: #f5f5f5;
          color: #2da673;
          transform: translateX(5px);
        }

        .side-link {
          position: relative;
          transition: all 0.3s ease;
          padding-left: 0;
        }

        .side-link::before {
          content: '';
          position: absolute;
          left: -20px;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 2px;
          background-color: #2da673;
          transition: width 0.3s ease;
        }

        .side-link:hover {
          color: #2da673;
          padding-left: 10px;
        }

        .side-link:hover::before {
          width: 15px;
        }

        .close-btn {
          transition: all 0.3s ease;
        }

        .close-btn:hover {
          transform: rotate(90deg) scale(1.1);
          color: #2da673;
        }

        @media (max-width: 900px) {
          .menu-desktop { display: none !important; }
        }
      `}</style>

      {/* Logo */}
      <a href="/" style={styles.logo}>
        <img 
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

      {/* SECTION DROITE */}
      <div style={styles.rightSection}>
        <div style={{ position: "relative" }}>
          <button 
            className="join-btn"
            style={styles.joinBtn} 
            onClick={() => setOpen(!open)}
          >
            Rejoignez-nous
          </button>

          {open && (
            <div className="dropdown" style={styles.dropdown}>
              <button 
                className="drop-item"
                style={styles.dropItem} 
                onClick={() => { router.push("/magasin"); setOpen(false); }}
              >
                Magasin
              </button>
              <button 
                className="drop-item"
                style={styles.dropItem} 
                onClick={() => { router.push("/livreur"); setOpen(false); }}
              >
                Livreur
              </button>
              <button 
                className="drop-item"
                style={styles.dropItem} 
                onClick={() => { router.push("/client/login"); setOpen(false); }}
              >
                Client
              </button>
            </div>
          )}
        </div>

        <button 
          className="icon-circle"
          style={styles.iconCircle} 
          onClick={() => router.push("/menu")}
          aria-label="Ouvrir le menu"
        >
          <img 
            src="/image/menu.png" 
            alt="Menu" 
            style={{ width: "18px", height: "18px" }} 
          />
        </button>
      </div>

      {/* MENU LATÉRAL */}
      {menuOpen && (
        <>
          {/* OVERLAY */}
          <div
            style={{
              ...styles.overlay,
              opacity: menuOpen ? 1 : 0,
              pointerEvents: menuOpen ? "auto" : "none",
            }}
            onClick={() => setMenuOpen(false)}
          />

          {/* MENU LATÉRAL */}
          <div
            style={{
              ...styles.sideDrawer,
              transform: menuOpen ? "translateX(0)" : "translateX(100%)",
            }}
          >
            <button 
              className="close-btn"
              style={styles.closeBtn} 
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </button>

            <div style={styles.sideLinks}>
              <button 
                className="side-link"
                style={styles.sideLink} 
                onClick={() => { router.push("/"); setMenuOpen(false); }}
              >
                Homepage
              </button>
              <button 
                className="side-link"
                style={styles.sideLink} 
                onClick={() => { router.push("/a-propos"); setMenuOpen(false); }}
              >
                À propos
              </button>
              <button 
                className="side-link"
                style={styles.sideLink} 
                onClick={() => { router.push("/confidentialite"); setMenuOpen(false); }}
              >
                Confidentialité
              </button>
              <button 
                className="side-link"
                style={styles.sideLink} 
                onClick={() => { router.push("/contact"); setMenuOpen(false); }}
              >
                Contact
              </button>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 5%",
    height: "90px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #f0f0f0",
    
    // Updated for animation
    position: "fixed", // Changed from sticky to fixed for smoother animation
    width: "100%",     // Ensure it covers full width
    top: 0,
    left: 0,
    zIndex: 1000,
    fontFamily: "'Inter', sans-serif",
    transition: "transform 0.3s ease-in-out", // Smooth slide transition
  },
  logo: { 
    display: "flex", 
    alignItems: "center",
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
    fontWeight: "500",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  joinBtn: {
    backgroundColor: "#2da673",
    color: "#ffffff",
    padding: "12px 28px",
    borderRadius: "50px",
    fontWeight: "600",
    border: "none",
    cursor: "pointer",
    fontSize: "15px",
  },
  iconCircle: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    backgroundColor: "#ffffff",
    border: "1px solid #f0f0f0",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 1999,
    transition: "opacity 0.3s ease",
  },
  sideDrawer: {
    position: "fixed",
    top: 0,
    right: 0,
    width: "400px",
    height: "100vh",
    backgroundColor: "white",
    zIndex: 2000,
    padding: "60px 40px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "-5px 0 25px rgba(0,0,0,0.15)",
    transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  closeBtn: {
    alignSelf: "flex-end",
    background: "none",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    marginBottom: "40px",
    color: "#333",
  },
  sideLinks: {
    display: "flex",
    flexDirection: "column",
    gap: "30px",
  },
  sideLink: {
    textAlign: "left",
    background: "none",
    border: "none",
    fontSize: "22px",
    fontWeight: "600",
    color: "#333",
    cursor: "pointer",
    padding: "0",
  },
  dropdown: {
    position: "absolute",
    right: 0,
    top: "60px",
    backgroundColor: "white",
    padding: "8px",
    borderRadius: "12px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
    minWidth: "160px",
    zIndex: 101,
  },
  dropItem: {
    backgroundColor: "transparent",
    color: "#333",
    padding: "12px 16px",
    textAlign: "left",
    borderRadius: "8px",
    fontWeight: "500",
    cursor: "pointer",
    border: "none",
    width: "100%",
    fontSize: "15px",
  }
};