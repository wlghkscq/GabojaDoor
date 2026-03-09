import React from "react";
import styles from "./BrandPhilosophy.module.css";

export const BrandPhilosophy = () => {
  return (
    <section className={styles.philosophy}>
      <div className="container">
        <div className={styles.content}>
          <p className={styles.label}>BRAND PHILOSOPHY</p>
          <h2 className={styles.title}>
            꿈에 그리던 인테리어<br />
            로망을 이루다. <span>이룸도어</span>
          </h2>
          <p className={styles.description}>
            우리는 단순히 문을 만드는 것이 아니라,<br />
            당신의 일상이 시작되고 완성되는 공간의 가치를 디자인합니다.<br />
            가장 개인적인 공간이 가장 아름다워질 수 있도록.
          </p>
        </div>
        
        <div className={styles.imageSection}>
          <div className={styles.mainImage}>
            <img src="https://images.unsplash.com/photo-1616489953149-75973ca7d5c0?auto=format&fit=crop&q=80&w=800" alt="브랜드 철학 1" />
          </div>
          <div className={styles.subImage}>
            <img src="https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&q=80&w=600" alt="브랜드 철학 2" />
          </div>
        </div>
      </div>
    </section>
  );
};
