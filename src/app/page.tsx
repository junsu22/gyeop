"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { weatherScenes } from "@/data/weatherScenes";
import { BundleCard, HeroVisual, ProductCard } from "@/components/StoreBits";
import { WeatherHeroSlider } from "@/components/WeatherHeroSlider";
import { getLayeredLook } from "@/lib/weatherMatch";

const hours = [
  { time: "08:00", temp: 9, label: "아침" },
  { time: "13:00", temp: 18, label: "낮" },
  { time: "21:00", temp: 11, label: "밤" },
];
const guides = [
  "얇은 이너 위에 쉘을 걸쳐, 찬 아침 공기를 막아요.",
  "쉘은 벗어 들고, 코튼 한 겹으로 오후를 보내요.",
  "하루 끝 바람을 위해 가벼운 아우터를 챙겨요.",
];

export default function Home() {
  const [hour, setHour] = useState(0);
  const [scene, setScene] = useState("shift");
  const active = weatherScenes.find((item) => item.id === scene)!;
  const temperature = hours[hour].temp;
  const accent = hour === 0 ? "#8B5A3C" : hour === 1 ? "#3D5245" : "#486375";
  const [outer, inner, bottom] = getLayeredLook(scene, temperature);

  return (
    <main>
      <section className="wrap hero">
        <div className="hero-copy">
          <span className="eyebrow">LAYERING FOR THE DAY · SEOUL</span>
          <h1>오늘의 공기를<br /><span className="hero-emphasis">겹쳐 입습니다.</span></h1>
          <p>아침과 낮, 밤 사이 달라지는 온도에 맞춰<br />오늘의 세 겹을 천천히 고릅니다.</p>
          <Link className="button" href="#lookbook" style={{ marginTop: 18 }}>오늘의 레이어 보기　↗</Link>
        </div>
        <HeroVisual image="/images/hero-lookbook-01.png" tag={active.tag} accent={accent} />
      </section>

      <section className="wrap">
        <div className="eyebrow" style={{ marginBottom: 13 }}>FIND YOUR SCENE</div>
        <div className="scenes">
          {weatherScenes.map((item) => (
            <button key={item.id} className={`scene ${scene === item.id ? "active" : ""}`} onClick={() => setScene(item.id)}>
              {item.name}
            </button>
          ))}
        </div>
        <WeatherHeroSlider
          selectedIndex={hour}
          onSelect={setHour}
          sceneId={scene}
          guide={scene === "shift" ? guides[hour] : active.guide}
        />
      </section>

      <section id="lookbook" className="wrap section">
        <div className="section-head">
          <div><span className="eyebrow">THE DAILY SET · 01</span><h2>오늘의 세 겹</h2></div>
          <span className="muted" style={{ fontSize: 11 }}>기온 {temperature}°C · {active.name}</span>
        </div>
        <BundleCard outer={outer} inner={inner} bottom={bottom} />
      </section>

      <section className="wrap section" style={{ paddingTop: 5 }}>
        <div className="section-head">
          <div><span className="eyebrow">CURATED FOR THE SHIFT</span><h2>온도 사이의 옷들</h2></div>
          <Link href="/shop" className="eyebrow">전체 보기 ↗</Link>
        </div>
        <div className="product-grid">{[products[0], products[2], products[4], products[6]].map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
    </main>
  );
}
