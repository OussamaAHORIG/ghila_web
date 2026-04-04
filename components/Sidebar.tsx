"use client";

import Link from "next/link";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      <div
        className={`overlay ${open ? "show" : ""}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${open ? "open" : ""}`}>
        <button className="close-btn" onClick={onClose}>✕</button>

        <nav>
          <Link href="/" onClick={onClose}>🏠 Accueil</Link>
          <Link href="/plans" onClick={onClose}>Plans & Packages</Link>
          <Link href="/menu" onClick={onClose}>Menu</Link>
          <Link href="/consultations" onClick={onClose}>Consultations</Link>
          <Link href="/blog" onClick={onClose}>Blog</Link>
          <Link href="/events" onClick={onClose}>Events</Link>
        </nav>
      </aside>
    </>
  );
}
