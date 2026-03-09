import React from "react";
import styles from "./Categories.module.css";

const CATEGORIES = [
  { id: 1, name: "슬라이딩 중문", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400" },
  { id: 2, name: "연동 중문", image: "https://images.unsplash.com/photo-1582234373447-da902139ad2a?auto=format&fit=crop&q=80&w=400" },
  { id: 3, name: "스윙도어", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400" },
  { id: 4, name: "프렌치도어", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=400" },
  { id: 5, name: "폴딩도어", image: "https://images.unsplash.com/photo-1544450531-133989bb333e?auto=format&fit=crop&q=80&w=400" },
];

export const Categories = () => {
  return (
    <section className={styles.categories}>
      <div className={styles.grid}>
        {CATEGORIES.map((cat) => (
          <div key={cat.id} className={styles.card}>
            <div 
              className={styles.cardBg}
              style={{ backgroundImage: `url(${cat.image})` }}
            />
            <div className={styles.content}>
              <h3 className={styles.name}>{cat.name}</h3>
            </div>
            <div className={styles.overlay} />
          </div>
        ))}
      </div>
    </section>
  );
};
