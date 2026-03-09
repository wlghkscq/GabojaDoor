import React from "react";
import styles from "./Instagram.module.css";
import { Instagram as InstaIcon } from "lucide-react";

const INSTA_POSTS = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=300",
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=300",
  "https://images.unsplash.com/photo-1582234373447-da902139ad2a?auto=format&fit=crop&q=80&w=300",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=300",
  "https://images.unsplash.com/photo-1544450531-133989bb333e?auto=format&fit=crop&q=80&w=300",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=300",
];

export const Instagram = () => {
  return (
    <section className={styles.instagram}>
      <div className="container">
        <div className={styles.header}>
          <InstaIcon size={40} className={styles.icon} />
          <h2 className={styles.title}>INSTAGRAM</h2>
          <p className={styles.handle}>@iroomdoor_official</p>
        </div>

        <div className={styles.grid}>
          {INSTA_POSTS.map((post, idx) => (
            <div key={idx} className={styles.item}>
              <img src={post} alt={`Insta post ${idx}`} />
              <div className={styles.overlay}>
                <InstaIcon color="white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
