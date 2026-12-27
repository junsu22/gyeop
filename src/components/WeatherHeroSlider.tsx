"use client";

import { useEffect, useMemo, useState } from "react";
import { getMockHourlyWeather, type WeatherObservation } from "@/lib/weatherMatch";

const hourSlots = [
  { index: 9, time: "09:00", temp: 9, label: "아침" },
  { index: 14, time: "14:00", temp: 18, label: "낮" },
  { index: 21, time: "21:00", temp: 11, label: "밤" },
];

const cities = {
  seoul: { name: "서울", latitude: 37.5665, longitude: 126.9780 },
  daejeon: { name: "대전", latitude: 36.3504, longitude: 127.3845 },
} as const;

export type WeatherCityId = keyof typeof cities;
type OpenMeteoResponse = {
  hourly?: {
    temperature_2m?: number[];
    apparent_temperature?: number[];
    precipitation_probability?: number[];
    wind_speed_10m?: number[];
    weather_code?: number[];
  };
};

type WeatherHeroSliderProps = {
  selectedIndex: number;
  onSelect: (index: number) => void;
  cityId: WeatherCityId;
  onCityChange: (cityId: WeatherCityId) => void;
  forecast: WeatherObservation[] | null;
  onWeatherUpdate: (weather: WeatherObservation) => void;
  onForecastUpdate: (forecast: WeatherObservation[] | null) => void;
  sceneId: string;
  guide: string;
};

function parseForecast(payload: OpenMeteoResponse): WeatherObservation[] {
  const hourly = payload.hourly;
  if (!hourly) throw new Error("Open-Meteo hourly data is missing");

  return hourSlots.map((slot) => {
    const temperature = hourly.temperature_2m?.[slot.index];
    const apparentTemperature = hourly.apparent_temperature?.[slot.index];
    const precipitationProbability = hourly.precipitation_probability?.[slot.index];
    const windSpeedKmh = hourly.wind_speed_10m?.[slot.index];
    const weatherCode = hourly.weather_code?.[slot.index];
    if ([temperature, apparentTemperature, precipitationProbability, windSpeedKmh, weatherCode].some((value) => !Number.isFinite(value))) {
      throw new Error(`Open-Meteo hourly data is incomplete at index ${slot.index}`);
    }

    return {
      time: slot.time,
      temperature: Math.round(temperature!),
      apparentTemperature: Math.round(apparentTemperature!),
      precipitationProbability: Math.round(precipitationProbability!),
      windSpeedMps: Math.round((windSpeedKmh! / 3.6) * 10) / 10,
      weatherCode: Math.round(weatherCode!),
    };
  });
}

export function WeatherHeroSlider({ selectedIndex, onSelect, cityId, onCityChange, forecast, onWeatherUpdate, onForecastUpdate, sceneId, guide }: WeatherHeroSliderProps) {
  const [loading, setLoading] = useState(true);
  const city = cities[cityId];
  const observations = useMemo(() => forecast ?? getMockHourlyWeather(sceneId), [forecast, sceneId]);
  const selected = observations[selectedIndex] ?? observations[0];
  const timeOfDay = selectedIndex === 0 ? "morning" : selectedIndex === 1 ? "noon" : "night";

  useEffect(() => {
    const controller = new AbortController();
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&hourly=temperature_2m,apparent_temperature,precipitation_probability,wind_speed_10m,weather_code&timezone=Asia%2FSeoul&forecast_days=1`;
    setLoading(true);
    onForecastUpdate(null);

    fetch(url, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Open-Meteo returned ${response.status}`);
        return parseForecast(await response.json() as OpenMeteoResponse);
      })
      .then((observations) => {
        if (!controller.signal.aborted) onForecastUpdate(observations);
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== "AbortError") onForecastUpdate(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [city.latitude, city.longitude, onForecastUpdate]);

  useEffect(() => {
    onWeatherUpdate(selected);
  }, [onWeatherUpdate, selected]);

  const selectTime = (index: number) => {
    onSelect(index);
    const observation = observations[index];
    if (observation) onWeatherUpdate(observation);
  };

  return (
    <div className={`temperature weather-slider weather-slider--${timeOfDay} transition-colors duration-500`} aria-busy={loading}>
      <div>
        <div className="weather-slider-heading">
          <span className="eyebrow">TODAY, THROUGH THE HOURS</span>
          <div className="weather-city-toggle" role="group" aria-label="날씨 도시 선택">
            {(Object.entries(cities) as [WeatherCityId, (typeof cities)[WeatherCityId]][]).map(([id, item]) => (
              <button key={id} type="button" className={cityId === id ? "active" : ""} aria-pressed={cityId === id} onClick={() => onCityChange(id)}>
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <h3>{hourSlots[selectedIndex].label} 공기에는 이렇게 입어요.</h3>
        <p className="muted" style={{ fontSize: 12, marginBottom: 0 }}>{guide}</p>
      </div>

      <div>
        <div className="temperature-readout">
          <span className="temp-number" aria-label={`${selected.temperature}도`}>
            {selected.temperature}<span className="temp-degree">°</span>
          </span>
          <div className="temperature-meta">
            <span className="selected-time">{selected.time} · {hourSlots[selectedIndex].label}</span>
            <span className="weather-badge">체감 {selected.apparentTemperature}° · 강수확률 {selected.precipitationProbability}% · 풍속 {selected.windSpeedMps.toFixed(1)}m/s</span>
          </div>
        </div>
        <input
          aria-label="시간대 선택"
          type="range"
          min="0"
          max="2"
          step="1"
          value={selectedIndex}
          onChange={(event) => selectTime(Number(event.target.value))}
        />
        <div className="time-labels">
          {hourSlots.map((slot, index) => (
            <button key={slot.time} type="button" aria-label={`${slot.time}, ${observations[index]?.temperature ?? slot.temp}도 선택`} aria-pressed={selectedIndex === index} onClick={() => selectTime(index)}>
              {slot.time} · {observations[index]?.temperature ?? slot.temp}°
            </button>
          ))}
        </div>
      </div>
      <span className="weather-source-badge">{forecast ? "Open-Meteo 실측" : "샘플 데이터"}</span>
    </div>
  );
}
