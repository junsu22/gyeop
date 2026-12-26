"use client";

const dayparts = [
  { time: "08:00", temp: 9, label: "아침", feelsLike: 7, precipitation: 10, wind: 2 },
  { time: "13:00", temp: 18, label: "낮", feelsLike: 17, precipitation: 0, wind: 1 },
  { time: "21:00", temp: 11, label: "밤", feelsLike: 9, precipitation: 10, wind: 3 },
];

type WeatherHeroSliderProps = {
  selectedIndex: number;
  onSelect: (index: number) => void;
  sceneId: string;
  guide: string;
};

export function WeatherHeroSlider({ selectedIndex, onSelect, sceneId, guide }: WeatherHeroSliderProps) {
  const selected = dayparts[selectedIndex];
  const precipitation = sceneId === "rain" ? Math.max(selected.precipitation, 80) : sceneId === "sun" ? 0 : selected.precipitation;
  const wind = sceneId === "wind" ? Math.max(selected.wind, 6) : selected.wind;
  const timeOfDay = selectedIndex === 0 ? "morning" : selectedIndex === 1 ? "noon" : "night";

  return (
    <div className={`temperature weather-slider weather-slider--${timeOfDay} transition-colors duration-500`}>
      <div>
        <span className="eyebrow">TODAY, THROUGH THE HOURS</span>
        <h3>{selected.label} 공기에는 이렇게 입어요.</h3>
        <p className="muted" style={{ fontSize: 12, marginBottom: 0 }}>{guide}</p>
      </div>
      <div>
        <div className="temperature-readout">
          <span className="temp-number" aria-label={`${selected.temp}도`}>
            {selected.temp}<span className="temp-degree">°</span>
          </span>
          <div className="temperature-meta">
            <span className="selected-time">{selected.time} · {selected.label}</span>
            <span className="weather-badge">체감 {selected.feelsLike}° · 강수확률 {precipitation}% · 풍속 {wind}m/s</span>
          </div>
        </div>
        <input
          aria-label="시간대 선택"
          type="range"
          min="0"
          max="2"
          step="1"
          value={selectedIndex}
          onChange={(event) => onSelect(Number(event.target.value))}
        />
        <div className="time-labels">
          {dayparts.map((daypart, index) => (
            <button
              key={daypart.time}
              type="button"
              aria-label={`${daypart.time}, ${daypart.temp}도 선택`}
              aria-pressed={selectedIndex === index}
              onClick={() => onSelect(index)}
            >
              {daypart.time} · {daypart.temp}°
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
