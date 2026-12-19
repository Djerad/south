const SRC = {
  home: "/icons/nav/home.png",
  search: "/icons/nav/web-search-engine.png",
  paper: "/icons/nav/paper.png",
  cart: "/icons/nav/shopping-cart.png",
  user: "/icons/nav/user.png",
  arrowRight: "/icons/nav/arrow-right.png",
  port: "/icons/nav/port.png",
} as const;

export type NavIconName = keyof typeof SRC;

export function NavIcon({ name, className = "" }: { name: NavIconName; className?: string }) {
  const url = SRC[name];
  return (
    <span
      aria-hidden
      className={`inline-block bg-current shrink-0 ${className}`}
      style={{
        WebkitMaskImage: `url(${url})`,
        maskImage: `url(${url})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}
