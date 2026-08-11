/**
 * lib/weather.js
 *
 * Open-Meteo fetch wrapper + pure summarizeForecast() logic.
 * The fetch wrapper is used by app/api/weather/route.js.
 * summarizeForecast() is a pure function (no fetch) so it can be unit-tested directly.
 */

const OPEN_METEO_BASE = "https://api.open-meteo.com/v1/forecast";

/**
 * Fetch a 3-day forecast from Open-Meteo.
 * Returns the raw API JSON — parsing is left to summarizeForecast().
 *
 * @param {number} lat
 * @param {number} lon
 * @returns {Promise<object>} raw Open-Meteo response
 */
export async function fetchForecast(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    daily: [
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_probability_max",
      "weathercode",
    ].join(","),
    current_weather: "true",
    timezone: "auto",
    forecast_days: "3",
  });

  const url = `${OPEN_METEO_BASE}?${params.toString()}`;
  const res = await fetch(url, { next: { revalidate: 1800 } }); // cache 30 min

  if (!res.ok) {
    throw new Error(`Open-Meteo error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

/**
 * Pure function — converts raw Open-Meteo daily data into a structured summary.
 * Indexes 0 = today, 1 = tomorrow, 2 = day-after-tomorrow.
 * We return tomorrow (index 1) and day-after (index 2).
 *
 * Input shape (subset of Open-Meteo daily object):
 * {
 *   time: string[],
 *   temperature_2m_max: number[],
 *   temperature_2m_min: number[],
 *   precipitation_probability_max: number[],
 *   weathercode: number[],
 * }
 *
 * @param {object} daily - the `daily` object from Open-Meteo response
 * @returns {{ tomorrow: DayForecast, dayAfter: DayForecast, sprayRisk: "safe"|"warn"|"alert" }}
 *
 * @typedef {{ date: string, tempMax: number, tempMin: number, rainChance: number, weathercode: number }} DayForecast
 */
export function summarizeForecast(daily) {
  if (!daily || !Array.isArray(daily.time) || daily.time.length < 3) {
    return null;
  }

  const pick = (arr, i) => (Array.isArray(arr) && arr[i] != null ? arr[i] : null);

  const makeDayForecast = (i) => ({
    date: pick(daily.time, i),
    tempMax: pick(daily.temperature_2m_max, i),
    tempMin: pick(daily.temperature_2m_min, i),
    rainChance: pick(daily.precipitation_probability_max, i),
    weathercode: pick(daily.weathercode, i),
  });

  const tomorrow = makeDayForecast(1);
  const dayAfter = makeDayForecast(2);

  // Spray risk is driven by the highest rain probability across both days
  const maxRain = Math.max(tomorrow.rainChance ?? 0, dayAfter.rainChance ?? 0);

  let sprayRisk;
  if (maxRain >= 80) {
    sprayRisk = "alert"; // Do not spray
  } else if (maxRain >= 60) {
    sprayRisk = "warn"; // Delay if possible
  } else {
    sprayRisk = "safe"; // Good window
  }

  return { tomorrow, dayAfter, sprayRisk };
}
