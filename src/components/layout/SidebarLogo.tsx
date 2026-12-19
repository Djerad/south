import Image from "next/image";

export function SidebarLogo() {
  return (
    <div className="flex items-center gap-2 mb-1">
      <span className="bg-white p-0.5 shrink-0 inline-flex">
        <Image src="/images/logo/safe-trading-icon-512.png" alt="" width={512} height={512} className="w-5 h-5" />
      </span>
      <span className="font-extrabold">SAFE TRADING</span>
    </div>
  );
}
