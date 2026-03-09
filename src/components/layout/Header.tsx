"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import styles from "./Header.module.css";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.headerContainer}`}>
        <button 
          className={styles.menuButton} 
          onClick={() => setIsMenuOpen(true)}
          aria-label="메뉴 열기"
        >
          <Menu size={24} />
        </button>

        <div className={styles.logo}>
          <Link href="/">
            <h1 className={styles.logoText}>이룸도어</h1>
          </Link>
        </div>

        <div className={styles.quickMenu}>
          <span className={styles.quickMenuLabel}>QUICK MENU</span>
          <div className={styles.quickIcons}>
            <Link href="tel:1234-5678" className={styles.quickIcon} title="전화상담">
              <Phone size={18} />
            </Link>
            <Link href="https://kakao.com" className={styles.quickIcon} title="카톡상담">
              <MessageCircle size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Full Screen Menu Overlay */}
      <div className={`${styles.overlay} ${isMenuOpen ? styles.overlayOpen : ""}`}>
        <div className={styles.overlayHeader}>
          <button 
            className={styles.closeButton} 
            onClick={() => setIsMenuOpen(false)}
            aria-label="메뉴 닫기"
          >
            <X size={32} />
          </button>
        </div>
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            <li><Link href="/products" onClick={() => setIsMenuOpen(false)}>제품안내</Link></li>
            <li><Link href="/gallery" onClick={() => setIsMenuOpen(false)}>시공사례</Link></li>
            <li><Link href="/brand" onClick={() => setIsMenuOpen(false)}>브랜드스토리</Link></li>
            <li><Link href="/showroom" onClick={() => setIsMenuOpen(false)}>전국쇼룸</Link></li>
            <li><Link href="/contact" onClick={() => setIsMenuOpen(false)}>견적문의</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
