"use client";

import React, { useState, useEffect } from "react";
import styles from "./Hero.module.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HERO_SLIDES = [
  {
    id: 1,
    title: "이룸도어는 여러분의\n로망을 디자인합니다.",
    subtitle: "꿈에 그리던 인테리어 로망을 이루다",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1920",
  },
  {
    id: 2,
    title: "프리미엄 중문의 완성,\n공간의 가치를 더하다.",
    subtitle: "세련된 디자인과 견고한 기술력의 만남",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1920",
  },
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section className={styles.hero}>
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ""}`}
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${slide.image})` }}
        >
          <div className={`container ${styles.slideContent}`}>
            <p className={styles.subtitle}>{slide.subtitle}</p>
            <h2 className={styles.title}>{slide.title}</h2>
          </div>
        </div>
      ))}

      <div className={styles.controls}>
        <button onClick={prevSlide} className={styles.controlBtn} aria-label="이전 슬라이드">
          <ChevronLeft size={30} />
        </button>
        <button onClick={nextSlide} className={styles.controlBtn} aria-label="다음 슬라이드">
          <ChevronRight size={30} />
        </button>
      </div>

      <div className={styles.indicators}>
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            className={`${styles.indicator} ${index === currentSlide ? styles.indicatorActive : ""}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};
