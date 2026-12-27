import { products, type Product } from "@/data/products";
import { weatherScenes } from "@/data/weatherScenes";

export type WeatherObservation = {
  time: string;
  temperature: number;
  apparentTemperature: number;
  precipitationProbability: number;
  windSpeedMps: number;
  weatherCode: number;
};
type BundleLayer = "outer" | "inner" | "bottom";

const hourSlots = [
  { index: 9, time: "09:00", label: "아침" },
  { index: 14, time: "14:00", label: "낮" },
  { index: 21, time: "21:00", label: "밤" },
];

const mockTemperatures: Record<string, [number, number, number]> = {
  rain: [12, 14, 11],
  shift: [9, 18, 11],
  wind: [8, 13, 11],
  sun: [14, 18, 15],
};

/** Uses existing scene presets as a safe fallback while live weather is unavailable. */
export function getMockHourlyWeather(sceneId: string): WeatherObservation[] {
  const scene = weatherScenes.find((item) => item.id === sceneId) ?? weatherScenes.find((item) => item.id === "shift")!;
  const temperatures = mockTemperatures[scene.id] ?? [scene.temp, scene.temp, scene.temp];
  const isRain = scene.id === "rain";
  const isWindy = scene.id === "wind";
  const weatherCode = isRain ? 61 : isWindy ? 3 : scene.id === "sun" ? 0 : 2;

  return hourSlots.map((slot, index) => ({
    time: slot.time,
    temperature: temperatures[index],
    apparentTemperature: temperatures[index] - (isWindy ? 3 : 2),
    precipitationProbability: isRain ? [80, 75, 65][index] : scene.id === "shift" ? [10, 0, 10][index] : 0,
    windSpeedMps: isWindy ? [5.4, 6.2, 5.8][index] : isRain ? [3.1, 2.8, 3.4][index] : [2.1, 1.4, 2.3][index],
    weatherCode,
  }));
}

function temperatureGap(product: Product, temperature: number) {
  if (temperature < product.min) return product.min - temperature;
  if (temperature > product.max) return temperature - product.max;
  return 0;
}

/** Scores each required layer against temperature and current wet/windy conditions. */
export function getLayeredLook(
  sceneId: string,
  temperature: number,
  weather?: Pick<WeatherObservation, "precipitationProbability" | "windSpeedMps" | "weatherCode">,
): [Product, Product, Product] {
  const safeTemperature = Number.isFinite(temperature) ? temperature : 9;
  const isRainCode = weather?.weatherCode != null && (
    (weather.weatherCode >= 51 && weather.weatherCode <= 67) ||
    (weather.weatherCode >= 71 && weather.weatherCode <= 77) ||
    (weather.weatherCode >= 80 && weather.weatherCode <= 82) ||
    (weather.weatherCode >= 85 && weather.weatherCode <= 86) ||
    (weather.weatherCode >= 95 && weather.weatherCode <= 99)
  );
  const isWet = sceneId === "rain" || isRainCode || (weather?.precipitationProbability ?? 0) >= 50;
  const isWindy = sceneId === "wind" || (weather?.windSpeedMps ?? 0) >= 6;
  const preferred = {
    outer: isWet || isWindy ? "wind-shell" : "cotton-trench",
    inner: safeTemperature <= 12 ? "merino-knit" : "heavy-tee",
    bottom: isWet ? "nylon-pants" : "wool-slacks",
  };

  const choose = (layer: BundleLayer): Product => {
    const candidates = products.filter((product) => product.layer === layer);
    return candidates.reduce((best, product) => {
      const score = (item: Product) => {
        const coldOrHeatMismatch = temperatureGap(item, safeTemperature) * 3;
        const wetPenalty = isWet && !item.waterproof ? 12 : 0;
        const windPenalty = isWindy && layer === "outer" && item.id !== "wind-shell" ? 8 : 0;
        const preference = item.id === preferred[layer] ? -1 : 0;
        return coldOrHeatMismatch + wetPenalty + windPenalty + preference;
      };
      return score(product) < score(best) ? product : best;
    });
  };

  return [choose("outer"), choose("inner"), choose("bottom")];
}
