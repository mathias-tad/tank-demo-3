// Deterministic telemetry mock data for SKI LIFT TANK

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
const round1 = (val) => Math.round(val * 10) / 10;
const round2 = (val) => Math.round(val * 100) / 100;

// 168 points (7 days x 24 hours): Nov 11 - Nov 17, 2026
// Sinusoidal daily fill/discharge cycle between 35.0 ft and 52.0 ft
export const tankLevelData = Array.from({ length: 168 }, (_, idx) => {
  const dayOffset = Math.floor(idx / 24);
  const hour = idx % 24;
  const dayNum = 11 + dayOffset;
  const mmdd = `11/${String(dayNum).padStart(2, '0')}`;
  const hh = `${String(hour).padStart(2, '0')}:00`;

  // Diurnal cycle peaking around 05:00-07:00 and troughing around 17:00-19:00
  const primaryWave = Math.sin(((hour - 1) / 24) * Math.PI * 2);
  const harmonic = 0.22 * Math.sin(((hour + 3) / 12) * Math.PI * 2);
  const multiDayDrift = 1.4 * Math.sin((idx / 168) * Math.PI * 2.5);
  const raw = 43.5 + 6.4 * primaryWave + 1.5 * harmonic + multiDayDrift;
  const value = round1(clamp(raw, 35.0, 52.0));

  return {
    timestamp: `${mmdd} ${hh}`,
    date: `${mmdd}/26`,
    hour: hh,
    value,
  };
});

// 17 days (11/01/26 - 11/17/26), each with 24 hourly readings (35 - 52 ft)
export const ridgelineData = Array.from({ length: 17 }, (_, dayIdx) => {
  const day = String(dayIdx + 1).padStart(2, '0');
  const date = `11/${day}/26`;

  // Subtle shift in fill timing and amplitude across the 17-day window
  // Recent days show slightly slower fill ramp (pump degradation signature)
  const phaseShift = dayIdx * 0.14;
  const dayAmplitude = 7.1 + 1.1 * Math.sin(dayIdx * 0.55);
  const degradationLag = dayIdx >= 12 ? (dayIdx - 11) * 0.35 : 0;

  const values = Array.from({ length: 24 }, (_, hour) => {
    const base =
      43.2 +
      dayAmplitude * Math.sin(((hour - 2 - phaseShift) / 24) * Math.PI * 2) +
      1.3 * Math.cos(((hour + dayIdx) / 12) * Math.PI * 2) -
      (hour >= 2 && hour <= 8 ? degradationLag * 0.45 : 0);

    return round1(clamp(base, 35.0, 52.0));
  });

  return { date, values };
});

// 30 daily values: -65 to -85 dBm (most recent day = -72 dBm)
export const rssiData = Array.from({ length: 30 }, (_, idx) => {
  if (idx === 29) return -72;
  const wave = -74 + 6.5 * Math.sin(idx * 0.42) + 3.2 * Math.cos(idx * 0.9);
  return Math.round(clamp(wave, -85, -65));
});

// 30 daily values: 0.8 to 2.1 s (most recent day = 1.2 s)
export const latencyData = Array.from({ length: 30 }, (_, idx) => {
  if (idx === 29) return 1.2;
  const wave = 1.35 + 0.42 * Math.sin(idx * 0.5 + 0.8) + 0.25 * Math.cos(idx * 1.1);
  return round2(clamp(wave, 0.8, 2.1));
});

// 30 daily values: 95 to 100 % (most recent day = 98.7 %)
export const uptimeData = Array.from({ length: 30 }, (_, idx) => {
  if (idx === 29) return 98.7;
  const wave = 98.2 + 1.4 * Math.sin(idx * 0.38) - (idx === 14 ? 2.1 : 0) - (idx === 22 ? 1.5 : 0);
  return round1(clamp(wave, 95.0, 100.0));
});

// 30 daily alarm counts: 0 to 8 (chronic threshold = 5/day)
export const alarmData = [
  1, 2, 0, 1, 3, 2, 1, 4, 6, 3,
  2, 1, 2, 5, 7, 4, 2, 1, 3, 2,
  4, 6, 8, 5, 3, 2, 4, 5, 6, 7,
];

export const dateLabels30 = Array.from({ length: 30 }, (_, idx) => {
  // 10/19/26 through 11/17/26
  const start = new Date(2026, 9, 19);
  start.setDate(start.getDate() + idx);
  const mm = String(start.getMonth() + 1).padStart(2, '0');
  const dd = String(start.getDate()).padStart(2, '0');
  return `${mm}/${dd}`;
});

export const dailyDateLabels = dateLabels30;
