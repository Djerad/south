import type { CarBody, CarColour } from "@/data/cars";

const COLOUR_CLASS: Record<CarColour, string> = {
  white: "fill-car-white",
  blue: "fill-car-blue",
  black: "fill-car-black",
  red: "fill-car-red",
  grey: "fill-car-grey",
  orange: "fill-car-orange",
  green: "fill-car-green",
  silver: "fill-car-silver",
};

const BODY_PATH: Record<CarBody, string> = {
  sedan:
    "M10 78 C10 70 16 66 26 65 L40 64 L54 40 C58 33 66 29 76 29 L150 29 C160 29 167 33 171 40 L182 64 L206 66 C216 67 224 71 226 78 L228 90 L10 90 Z",
  suv:
    "M8 78 C8 69 15 65 26 64 L36 63 L48 36 C52 29 60 25 70 25 L156 25 C166 25 173 29 177 36 L188 63 L206 64 C217 65 226 70 228 78 L230 92 L8 92 Z",
  hatch:
    "M12 78 C12 70 18 66 27 65 L38 64 L50 42 C54 34 62 30 71 30 L138 30 C150 30 160 36 165 46 L178 65 L202 67 C212 68 219 72 221 79 L223 90 L12 90 Z",
  truck:
    "M8 80 L8 48 C8 40 14 34 22 34 L76 34 C84 34 90 40 90 48 L90 62 L140 62 L140 42 L230 42 L230 80 Z",
};

const WINDOW_PATH: Record<CarBody, string> = {
  sedan: "M62 62 L72 42 C74 38 78 36 82 36 L140 36 C145 36 149 38 151 42 L160 62 Z",
  suv: "M58 61 L68 40 C71 34 77 31 84 31 L148 31 C154 31 159 34 162 40 L172 61 Z",
  hatch: "M64 62 L74 44 C77 39 82 36 88 36 L132 36 C140 36 146 40 150 47 L158 62 Z",
  truck: "M20 58 L20 46 C20 42 23 39 27 39 L70 39 C74 39 77 42 77 46 L77 58 Z",
};

export function Car({
  body,
  colour,
  className = "",
}: {
  body: CarBody;
  colour: CarColour;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 120"
      className={className}
      role="img"
      aria-label={`${colour} ${body}`}
    >
      <ellipse cx="120" cy="96" rx="104" ry="6" className="fill-car-shade" />
      <path d={BODY_PATH[body]} className={COLOUR_CLASS[colour]} />
      <path d={WINDOW_PATH[body]} className="fill-car-glass" />
      <rect x={body === "truck" ? 80 : 190} y="70" width="10" height="8" className="fill-car-red" />
      <Wheel cx={body === "truck" ? 34 : 54} cy={90} />
      <Wheel cx={body === "truck" ? 200 : 188} cy={90} />
    </svg>
  );
}

function Wheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="16" className="fill-ink" />
      <circle cx={cx} cy={cy} r="9" className="fill-car-grey" />
      <circle cx={cx} cy={cy} r="3" className="fill-ink" />
    </g>
  );
}
