"use client";

import React, { useState } from "react";
import styles from "./BestProducts.module.css";

const BEST_TABS = [
  {
    id: "auto",
    label: "자동 슬라이딩",
    color: "#1e3a8a",
    products: [
      { name: "자동 슬라이딩도어 (블루)", desc: "조용하고 부드러운 개폐", price: "상담문의", image: "https://images.unsplash.com/photo-1510076857177-74700d668101?auto=format&fit=crop&q=80&w=400" },
      { name: "초슬림 자동도어", desc: "미니멀한 디자인의 완성", price: "상담문의", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=400" },
    ]
  },
  {
    id: "edge",
    label: "엣지 슬라이딩",
    color: "#d6d3d1",
    products: [
      { name: "엣지 슬라이딩도어 (베이지)", desc: "세련된 프레임 디자인", price: "상담문의", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400" },
      { name: "모던 슬라이딩", desc: "공간 분리의 정석", price: "상담문의", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400" },
    ]
  },
  {
    id: "swing",
    label: "이지 스윙",
    color: "#44403c",
    products: [
      { name: "이지스윙 양개도어", desc: "양방향 개폐의 편리함", price: "상담문의", image: "https://images.unsplash.com/photo-1582234373447-da902139ad2a?auto=format&fit=crop&q=80&w=400" },
    ]
  },
];

export const BestProducts = () => {
  const [activeTab, setActiveTab] = useState(BEST_TABS[0].id);

  const currentTab = BEST_TABS.find(tab => tab.id === activeTab);

  return (
    <section className={styles.best}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>BEST PRODUCTS</h2>
          <p className={styles.subtitle}>가장 사랑받는 이룸도어의 베스트 셀러</p>
        </div>

        <div className={styles.tabs}>
          {BEST_TABS.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tabBtn} ${activeTab === tab.id ? styles.activeTab : ""}`}
              onClick={() => setActiveTab(tab.id)}
              style={activeTab === tab.id ? { backgroundColor: tab.color, color: "white" } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.productGrid}>
          {currentTab?.products.map((product, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src={product.image} alt={product.name} />
              </div>
              <div className={styles.info}>
                <h3 className={styles.productName}>{product.name}</h3>
                <p className={styles.productDesc}>{product.desc}</p>
                <p className={styles.productPrice}>{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
