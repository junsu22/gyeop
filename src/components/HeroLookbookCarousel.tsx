"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { WeatherObservation } from "@/lib/weatherMatch";

const looks = [
  { src: "/images/hero-lookbook-01.png", time: "09:00", sampleTemperature: 9, study: "LAYER STUDY 01", alt: "09:00 아침 레이어 룩북" },
  { src: "/images/hero-lookbook-02.png", time: "14:00", sampleTemperature: 18, study: "LAYER STUDY 02", alt: "14:00 낮 레이어 룩북" },
  { src: "/images/hero-lookbook-03.png", time: "21:00", sampleTemperature: 11, study: "LAYER STUDY 03", alt: "21:00 밤 레이어 룩북" },
];

export function HeroLookbookCarousel({ observations }: { observations: WeatherObservation[] }) {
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
      <span className="hero-lookbook-caption" aria-live="polite">
        {looks[activeIndex].time} · {observations[activeIndex]?.temperature ?? looks[activeIndex].sampleTemperature}°C / {looks[activeIndex].study}
      </span>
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
