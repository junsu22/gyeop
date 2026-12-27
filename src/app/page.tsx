"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { weatherScenes } from "@/data/weatherScenes";
import { BundleCard, ProductCard } from "@/components/StoreBits";
import { HeroLookbookCarousel } from "@/components/HeroLookbookCarousel";
import { WeatherHeroSlider } from "@/components/WeatherHeroSlider";
import { getLayeredLook, getMockHourlyWeather, type WeatherObservation } from "@/lib/weatherMatch";

const hours = [
  { time: "09:00", temp: 9, label: "아침" },
  { time: "14:00", temp: 18, label: "낮" },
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
  const [cityId, setCityId] = useState<"seoul" | "daejeon">("seoul");
  const [forecast, setForecast] = useState<WeatherObservation[] | null>(null);
  const [weather, setWeather] = useState<WeatherObservation | null>(null);
  const active = weatherScenes.find((item) => item.id === scene)!;
  const temperature = weather?.temperature ?? hours[hour].temp;
  const onWeatherUpdate = useCallback((observation: WeatherObservation) => setWeather(observation), []);
  const onForecastUpdate = useCallback((observations: WeatherObservation[] | null) => setForecast(observations), []);
  const onCityChange = useCallback((nextCity: "seoul" | "daejeon") => {
    setCityId(nextCity);
    setForecast(null);
    setWeather(null);
  }, []);
  const lookbookWeather = useMemo(() => forecast ?? getMockHourlyWeather(scene), [forecast, scene]);
  const [outer, inner, bottom] = getLayeredLook(scene, temperature, weather ?? undefined);
  const guide = temperature < 0
    ? "영하 기온이에요. 메리노 니트와 울 슬랙스에 방풍 레이어를 더해 따뜻하게 입어요."
    : scene === "shift" ? guides[hour] : active.guide;

  return (
    <main>
      <section className="wrap hero">
        <div className="hero-copy">
          <span className="eyebrow">LAYERING FOR THE DAY · {cityId === "seoul" ? "SEOUL" : "DAEJEON"}</span>
          <h1>오늘의 공기를<br /><span className="hero-emphasis">겹쳐 입습니다.</span></h1>
          <p>아침과 낮, 밤 사이 달라지는 온도에 맞춰<br />오늘의 세 겹을 천천히 고릅니다.</p>
          <Link className="button group" href="#lookbook" style={{ marginTop: 18 }}>오늘의 레이어 보기　<span className="arrow-nudge inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span></Link>
        </div>
        <HeroLookbookCarousel observations={lookbookWeather} />
      </section>

      <section className="wrap">
        <div className="eyebrow" style={{ marginBottom: 13 }}>FIND YOUR SCENE</div>
        <div className="scenes">
          {weatherScenes.map((item) => (
            <button key={item.id} className={`scene transition-colors duration-300 ${scene === item.id ? "active" : ""}`} onClick={() => setScene(item.id)}>
              {item.name}
            </button>
          ))}
        </div>
        <WeatherHeroSlider
          selectedIndex={hour}
          onSelect={setHour}
          cityId={cityId}
          onCityChange={onCityChange}
          forecast={forecast}
          onWeatherUpdate={onWeatherUpdate}
          onForecastUpdate={onForecastUpdate}
          sceneId={scene}
          guide={guide}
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
          <Link href="/shop" className="eyebrow group">전체 보기 <span className="arrow-nudge inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span></Link>
        </div>
        <div className="product-grid">{[products[0], products[2], products[4], products[6]].map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
    </main>
  );
}
