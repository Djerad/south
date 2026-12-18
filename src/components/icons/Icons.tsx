import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
};

export function IconHome(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 11 L12 4 L20 11 V20 H14 V14 H10 V20 H4 Z" />
    </svg>
  );
}

export function IconGrid(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="7" height="7" />
      <rect x="13" y="4" width="7" height="7" />
      <rect x="4" y="13" width="7" height="7" />
      <rect x="13" y="13" width="7" height="7" />
    </svg>
  );
}

export function IconDocument(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3 H15 L18 6 V21 H6 Z" />
      <path d="M9 10 H15 M9 13 H15 M9 16 H13" />
    </svg>
  );
}

export function IconBox(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8 L12 4 L20 8 L12 12 Z" />
      <path d="M4 8 V17 L12 21 V12" />
      <path d="M20 8 V17 L12 21" />
    </svg>
  );
}

export function IconUser(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="3" width="16" height="18" />
      <circle cx="12" cy="10" r="3" />
      <path d="M7 18 C7 15 9.5 14 12 14 C14.5 14 17 15 17 18" />
    </svg>
  );
}

export function IconHeart(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20 L4 12.5 C2 10.5 2 7 4.5 5.3 C6.7 3.8 9.6 4.3 11 6.3 L12 7.6 L13 6.3 C14.4 4.3 17.3 3.8 19.5 5.3 C22 7 22 10.5 20 12.5 Z" />
    </svg>
  );
}

export function IconHeartFilled(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M12 20 L4 12.5 C2 10.5 2 7 4.5 5.3 C6.7 3.8 9.6 4.3 11 6.3 L12 7.6 L13 6.3 C14.4 4.3 17.3 3.8 19.5 5.3 C22 7 22 10.5 20 12.5 Z" />
    </svg>
  );
}

export function IconSearch(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="11" height="11" />
      <path d="M15 15 L20 20" />
    </svg>
  );
}

export function IconBell(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 17 V11 C6 7.5 8.5 5 12 5 C15.5 5 18 7.5 18 11 V17 L20 19 H4 Z" />
      <path d="M10 19 C10 20 10.9 21 12 21 C13.1 21 14 20 14 19" />
    </svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 6 H20 M4 12 H20 M4 18 H20" />
    </svg>
  );
}

export function IconShield(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 L19 6 V12 C19 16 16 19.5 12 21 C8 19.5 5 16 5 12 V6 Z" />
    </svg>
  );
}

export function IconShieldCheck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 L19 6 V12 C19 16 16 19.5 12 21 C8 19.5 5 16 5 12 V6 Z" />
      <path d="M9 12 L11 14 L15 9.5" />
    </svg>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 8 L12 15 L19 8" />
    </svg>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 5 L16 12 L9 19" />
    </svg>
  );
}

export function IconChevronLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M15 5 L8 12 L15 19" />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 5 L19 19 M19 5 L5 19" />
    </svg>
  );
}

export function IconCamera(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8 H8 L10 5 H14 L16 8 H20 V19 H4 Z" />
      <circle cx="12" cy="13" r="3.2" />
    </svg>
  );
}

export function IconCopy(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="8" y="8" width="12" height="12" />
      <path d="M16 8 V4 H4 V16 H8" />
    </svg>
  );
}

export function IconDownload(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 V15 M7 11 L12 16 L17 11" />
      <path d="M4 19 H20" />
    </svg>
  );
}

export function IconUpload(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 16 V4 M7 8 L12 3 L17 8" />
      <path d="M4 19 H20" />
    </svg>
  );
}

export function IconChart(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20 V4 M4 20 H20" />
      <path d="M8 16 V12 M12.5 16 V8 M17 16 V13" />
    </svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5 V19 M5 12 H19" />
    </svg>
  );
}

export function IconCard(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="6" width="18" height="12" />
      <path d="M3 10 H21" />
    </svg>
  );
}

export function IconCompany(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="8" cy="8" r="2.5" />
      <circle cx="17" cy="9" r="2" />
      <path d="M3 20 C3 16.5 5.2 15 8 15 C10.8 15 13 16.5 13 20" />
      <path d="M14 20 C14 17.3 15.5 16 17.5 16 C19.5 16 21 17.3 21 20" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12.5 L9.5 18 L20 6" />
    </svg>
  );
}

export function IconPercent(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 19 L19 5" />
      <circle cx="7.5" cy="7.5" r="2.3" />
      <circle cx="16.5" cy="16.5" r="2.3" />
    </svg>
  );
}

export function IconClock(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="16" height="16" />
      <path d="M12 8 V12 L15 14" />
    </svg>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12 H20 M14 6 L20 12 L14 18" />
    </svg>
  );
}

export function IconSignOut(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M13 4 H5 V20 H13" />
      <path d="M10 12 H21 M17 8 L21 12 L17 16" />
    </svg>
  );
}

export function IconInfo(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="16" height="16" />
      <path d="M12 11 V16 M12 8 V8.2" />
    </svg>
  );
}

export function IconWarning(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 L21 19 H3 Z" />
      <path d="M12 9 V13.5 M12 16 V16.2" />
    </svg>
  );
}

export function IconShip(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 14 H19 L17 19 H7 Z" />
      <path d="M8 14 V7 H14 V14" />
      <path d="M11 7 V3" />
      <path d="M3 14 H21" />
    </svg>
  );
}

export function IconTruck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 6 H14 V17 H3 Z" />
      <path d="M14 10 H18 L21 13 V17 H14 Z" />
      <circle cx="7" cy="19" r="1.6" />
      <circle cx="18" cy="19" r="1.6" />
    </svg>
  );
}
