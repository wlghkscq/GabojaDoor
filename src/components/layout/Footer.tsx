import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";
import { Instagram, Youtube, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.ctaBanner}>
        <div className="container">
          <Link href="/contact" className={styles.ctaButton}>
            <span>견적 문의하기</span>
          </Link>
        </div>
      </div>
      
      <div className={styles.mainFooter}>
        <div className={`container ${styles.footerGrid}`}>
          <div className={styles.brandInfo}>
            <h2 className={styles.footerLogo}>이룸도어</h2>
            <p className={styles.address}>
              부산광역시 기장군 정관읍 산단4로 151
              <br />
              T. 1234-5678 | F. 051-123-4567
              <br />
              Email: info@iroomdoor.com
            </p>
            <div className={styles.socials}>
              <Link href="#" className={styles.socialIcon}><Instagram size={20} /></Link>
              <Link href="#" className={styles.socialIcon}><Youtube size={20} /></Link>
              <Link href="#" className={styles.socialIcon}><Facebook size={20} /></Link>
            </div>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.linkGroup}>
              <h3>Product</h3>
              <ul>
                <li><Link href="#">슬라이딩 중문</Link></li>
                <li><Link href="#">연동 중문</Link></li>
                <li><Link href="#">스윙도어</Link></li>
                <li><Link href="#">프렌치도어</Link></li>
              </ul>
            </div>
            <div className={styles.linkGroup}>
              <h3>Company</h3>
              <ul>
                <li><Link href="#">브랜드 스토리</Link></li>
                <li><Link href="#">공지사항</Link></li>
                <li><Link href="#">전국 대리점</Link></li>
                <li><Link href="#">채용안내</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className="container">
          <p>© 2026 IROOMDOOR. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
