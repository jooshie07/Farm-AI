import { describe, it, expect } from "vitest";
import { summarizeForecast } from "../lib/weather";

/* ── Helpers ───────────────────────────────────────────────── */

function makeDailyData(overrides = {}) {
  return {
    time: ["2024-07-01", "2024-07-02", "2024-07-03"],
    temperature_2m_max: [35, 36, 34],
    temperature_2m_min: [24, 25, 23],
    precipitation_probability_max: [10, 20, 30],
    weathercode: [0, 1, 2],
    ...overrides,
  };
}

/* ── Tests ─────────────────────────────────────────────────── */

describe("summarizeForecast()", () => {
  it("returns null when daily is undefined", () => {
    expect(summarizeForecast(undefined)).toBeNull();
  });

  it("returns null when daily.time has fewer than 3 entries", () => {
    const sparse = { time: ["2024-07-01", "2024-07-02"], temperature_2m_max: [35, 36] };
    expect(summarizeForecast(sparse)).toBeNull();
  });

  it("returns null when daily is null", () => {
    expect(summarizeForecast(null)).toBeNull();
  });

  it("extracts tomorrow (index 1) correctly", () => {
    const daily = makeDailyData();
    const result = summarizeForecast(daily);
    expect(result.tomorrow.date).toBe("2024-07-02");
    expect(result.tomorrow.tempMax).toBe(36);
    expect(result.tomorrow.tempMin).toBe(25);
    expect(result.tomorrow.rainChance).toBe(20);
    expect(result.tomorrow.weathercode).toBe(1);
  });

  it("extracts dayAfter (index 2) correctly", () => {
    const daily = makeDailyData();
    const result = summarizeForecast(daily);
    expect(result.dayAfter.date).toBe("2024-07-03");
    expect(result.dayAfter.tempMax).toBe(34);
    expect(result.dayAfter.rainChance).toBe(30);
  });

  /* ── sprayRisk thresholds ───────────────────────────────── */

  it("sprayRisk is 'safe' when max rain < 60%", () => {
    const daily = makeDailyData({
      precipitation_probability_max: [50, 55, 40],
    });
    expect(summarizeForecast(daily).sprayRisk).toBe("safe");
  });

  it("sprayRisk is 'warn' when max rain is exactly 60%", () => {
    const daily = makeDailyData({
      precipitation_probability_max: [10, 60, 30],
    });
    expect(summarizeForecast(daily).sprayRisk).toBe("warn");
  });

  it("sprayRisk is 'warn' when max rain is between 60% and 79%", () => {
    const daily = makeDailyData({
      precipitation_probability_max: [10, 70, 20],
    });
    expect(summarizeForecast(daily).sprayRisk).toBe("warn");
  });

  it("sprayRisk is 'alert' when max rain is exactly 80%", () => {
    const daily = makeDailyData({
      precipitation_probability_max: [10, 80, 20],
    });
    expect(summarizeForecast(daily).sprayRisk).toBe("alert");
  });

  it("sprayRisk is 'alert' when max rain exceeds 80%", () => {
    const daily = makeDailyData({
      precipitation_probability_max: [10, 90, 85],
    });
    expect(summarizeForecast(daily).sprayRisk).toBe("alert");
  });

  it("sprayRisk considers both tomorrow and dayAfter (takes the max)", () => {
    // Tomorrow low, dayAfter high → should be alert
    const daily = makeDailyData({
      precipitation_probability_max: [10, 30, 85],
    });
    expect(summarizeForecast(daily).sprayRisk).toBe("alert");
  });

  /* ── Edge cases ─────────────────────────────────────────── */

  it("handles null entries in arrays gracefully", () => {
    const daily = makeDailyData({
      temperature_2m_max: [35, null, 34],
      precipitation_probability_max: [10, null, 30],
    });
    const result = summarizeForecast(daily);
    expect(result.tomorrow.tempMax).toBeNull();
    expect(result.tomorrow.rainChance).toBeNull();
    // sprayRisk: null ?? 0 = 0, so max is 30 → safe
    expect(result.sprayRisk).toBe("safe");
  });

  it("handles missing array fields without throwing", () => {
    const daily = {
      time: ["2024-07-01", "2024-07-02", "2024-07-03"],
    };
    const result = summarizeForecast(daily);
    expect(result).not.toBeNull();
    expect(result.tomorrow.tempMax).toBeNull();
    expect(result.sprayRisk).toBe("safe"); // 0 < 60 → safe
  });

  it("sprayRisk 0% rain → safe", () => {
    const daily = makeDailyData({
      precipitation_probability_max: [0, 0, 0],
    });
    expect(summarizeForecast(daily).sprayRisk).toBe("safe");
  });

  it("sprayRisk 100% rain → alert", () => {
    const daily = makeDailyData({
      precipitation_probability_max: [100, 100, 100],
    });
    expect(summarizeForecast(daily).sprayRisk).toBe("alert");
  });
});
