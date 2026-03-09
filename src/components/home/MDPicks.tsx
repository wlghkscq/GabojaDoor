"use client";

import React, { useRef } from "react";
import styles from "./MDPicks.module.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MD_PRODUCTS = [
  { name: "이지 폴딩도어", tag: "NEW", image: "https://images.unsplash.com/photo-1544450531-133989bb333e?auto=format&fit=crop&q=80&w=400" },
  { name: "프리미엄 원슬라이딩", tag: "BEST", image: "https://images.unsplash.com/photo-1510076857177-74700d668101?auto=format&fit=crop&q=80&w=400" },
  { name: "미니멀 스윙도어", tag: "HOT", image: "https://images.unsplash.com/photo-1582234373447-da902139ad2a?auto=format&fit=crop&q=80&w=400" },
  { name: "클래식 프렌치도어", tag: "NEW", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=400" },
];

export const MDPicks = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className={styles.mdPicks}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>MD PICK</h2>
          <div className={styles.nav}>
            <button onClick={() => scroll("left")} className={styles.navBtn}><ChevronLeft /></button>
            <button onClick={() => scroll("right")} className={styles.navBtn}><ChevronRight /></button>
          </div>
        </div>

        <div className={styles.scrollContainer} ref={scrollRef}>
          {MD_PRODUCTS.map((product, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={product.image} alt={product.name} />
                <span className={styles.tag}>{product.tag}</span>
              </div>
              <h3 className={styles.productName}>{product.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
