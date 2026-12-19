import type { Car } from "@/data/cars";

export interface CarModelGroup {
  key: string;
  make: string;
  model: string;
  exportName?: string;
  photo: string;
  count: number;
  lowestPrice: number;
}

export function groupCarsByModel(cars: Car[]): CarModelGroup[] {
  const map = new Map<string, CarModelGroup>();
  for (const car of cars) {
    if (car.status !== "Available") continue;
    const key = `${car.make}-${car.model}`;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, {
        key,
        make: car.make,
        model: car.model,
        exportName: car.exportName,
        photo: car.photos[0],
        count: 1,
        lowestPrice: car.price,
      });
    } else {
      existing.count += 1;
      existing.lowestPrice = Math.min(existing.lowestPrice, car.price);
    }
  }
  return Array.from(map.values());
}
