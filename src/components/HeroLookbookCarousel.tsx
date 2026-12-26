"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const looks = [
  { src: "/images/hero-lookbook-01.png", label: "08:00 · 9°C / LAYER STUDY 01", alt: "08:00 아침 레이어 룩북" },
  { src: "/images/hero-lookbook-02.png", label: "13:00 · 18°C / LAYER STUDY 02", alt: "13:00 낮 레이어 룩북" },
  { src: "/images/hero-lookbook-03.png", label: "21:00 · 11°C / LAYER STUDY 03", alt: "21:00 밤 레이어 룩북" },
];

export function HeroLookbookCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % looks.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [activeIndex, paused]);

  return (
    <div
      className="hero-visual hero-lookbook-carousel"
      role="region"
      aria-label="GYEOP 룩북"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {looks.map((look, index) => (
        <Image
          key={look.src}
          src={look.src}
          alt={look.alt}
          fill
          priority={index === 0}
          sizes="(max-width: 760px) 100vw, 45vw"
          className="hero-lookbook-image object-cover object-top transition-opacity duration-1000"
          style={{ opacity: activeIndex === index ? 1 : 0, objectFit: "cover", objectPosition: "top" }}
        />
      ))}
      <span className="hero-lookbook-caption" aria-live="polite">{looks[activeIndex].label}</span>
      <div className="hero-carousel-indicators rounded-full bg-black/25 backdrop-blur-sm px-2.5 py-1.5" aria-label="룩북 이미지 선택">
        {looks.map((look, index) => (
          <button
            key={look.src}
            type="button"
            className={activeIndex === index ? "active" : ""}
            aria-label={`${index + 1}번 룩북 보기`}
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}
