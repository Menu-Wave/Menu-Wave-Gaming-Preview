export const visitKey = "menu-wave-arcade-visit-v3";
export const firstLevel = () => ({
  index: 0,
  found: [],
  bonuses: [],
  revealed: {},
  order: null,
  hints: 3,
  completed: false,
});

export const newVisit = () => ({
  word: firstLevel(),
  nativeScore: 0,
  points: 0,
  rounds: 0,
  lastAward: null,
});

export function readVisit() {
  try {
    const raw = sessionStorage.getItem(visitKey);
    if (raw) return JSON.parse(raw);
    const previous = JSON.parse(sessionStorage.getItem("menu-wave-arcade-visit-v2") ?? "null");
    if (previous) return { ...newVisit(), points: Number(previous.points) || 0 };
  } catch {
    // The arcade can still run in memory when storage is unavailable.
  }
  return newVisit();
}

export function finishRound(visit, { native, competitive, now = Date.now(), multiplayer = false }) {
  const nativeScore = visit.nativeScore + native;
  const points = Math.max(0, Math.min(100, Math.floor(competitive)));
  if (!points || multiplayer || visit.rounds >= 10 ||
      (visit.lastAward !== null && now - visit.lastAward < 20_000)) {
    return { ...visit, nativeScore };
  }
  return {
    ...visit,
    nativeScore,
    points: visit.points + points,
    rounds: visit.rounds + 1,
    lastAward: now,
  };
}
