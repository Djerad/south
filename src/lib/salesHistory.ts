/**
 * A synthetic 30-day (and prior-month) daily sales series purely for the
 * admin money chart, so it reads as a busy, lived-in business rather than
 * our handful of interactive demo orders. Deterministic (seeded), not
 * wired to the live order/quote store — see DESIGN_SYSTEM.md.
 */
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export interface DayPoint {
  day: number;
  value: number;
  priorValue: number;
}

export function generateSalesSeries(days = 30, seed = 42, startValue = 14000, startPrior = 11000): DayPoint[] {
  const rand = seededRandom(seed);
  const points: DayPoint[] = [];
  let base = startValue;
  let priorBase = startPrior;
  const step = startValue * 0.157;
  const priorStep = startPrior * 0.145;
  for (let i = 0; i < days; i++) {
    const weekday = i % 7;
    const weekendDip = weekday === 5 || weekday === 6 ? 0.7 : 1;
    base += (rand() - 0.42) * step;
    base = Math.max(startValue * 0.43, base);
    priorBase += (rand() - 0.45) * priorStep;
    priorBase = Math.max(startPrior * 0.36, priorBase);
    points.push({
      day: i + 1,
      value: Math.round(base * weekendDip),
      priorValue: Math.round(priorBase * weekendDip),
    });
  }
  return points;
}
