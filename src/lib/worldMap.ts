import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";

export interface MapPoint {
  lon: number;
  lat: number;
}

const WIDTH = 980;
const HEIGHT = 460;

const projection = geoNaturalEarth1()
  .scale(170)
  .translate([WIDTH / 2, HEIGHT / 2 + 10]);

const path = geoPath(projection);

export function worldCountryPaths(): { id: string; d: string }[] {
  const topo = worldData as unknown as Topology;
  const geo = feature(topo, topo.objects.countries as GeometryCollection);
  return geo.features
    .map((f, i) => ({ id: `${f.id ?? "country"}-${i}`, d: path(f) ?? "" }))
    .filter((f) => f.d);
}

export function project(point: MapPoint): [number, number] {
  return projection([point.lon, point.lat]) ?? [0, 0];
}

export const MAP_WIDTH = WIDTH;
export const MAP_HEIGHT = HEIGHT;

export const INCHEON: MapPoint = { lon: 126.7, lat: 37.45 };

export const PORT_COORDS: Record<string, MapPoint> = {
  "jebel-ali": { lon: 55.06, lat: 25.0 },
  mombasa: { lon: 39.66, lat: -4.05 },
  durres: { lon: 19.45, lat: 41.32 },
  algiers: { lon: 3.06, lat: 36.75 },
  iquique: { lon: -70.15, lat: -20.2 },
  lagos: { lon: 3.38, lat: 6.45 },
  poti: { lon: 41.67, lat: 42.15 },
  "umm-qasr": { lon: 47.95, lat: 30.03 },
  aqaba: { lon: 35.0, lat: 29.53 },
  misrata: { lon: 15.09, lat: 32.38 },
  aden: { lon: 45.03, lat: 12.78 },
  "dar-es-salaam": { lon: 39.28, lat: -6.8 },
  tema: { lon: 0.0, lat: 5.67 },
  karachi: { lon: 67.0, lat: 24.86 },
  vladivostok: { lon: 131.9, lat: 43.1 },
};
