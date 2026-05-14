"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ASSETS } from "@/lib/figma-assets";

const NAV = [
  { href: "/office", label: "Office" },
  { href: "/arcade", label: "Arcade" },
  { href: "/graveyard", label: "Graveyard" },
  { href: "/market", label: "Market" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <div
      className="shrink-0 w-full border-b border-solid border-[rgba(255,255,255,0.1)] relative z-50 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      style={{ background: "rgba(19,19,20,0.6)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
    >
      <div className="max-w-[1280px] w-full relative">
        <div className="flex items-center justify-between pl-[64px] pr-[64px] py-[16px]">

          {/* Brand */}
          <div className="flex gap-[8px] items-center shrink-0">
            <div className="h-[31px] w-[24px] relative shrink-0">
              <img alt="logo" className="absolute inset-0 w-full h-full object-contain" src={ASSETS.logoIcon} />
            </div>
            <span
              className="text-[#ffd700] text-[24px] leading-[31.2px] whitespace-nowrap"
              style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700 }}
            >
              PixelTask Pro
            </span>
          </div>

          {/* Nav */}
          <div className="flex gap-[32px] items-center shrink-0">
            {NAV.map((link) => {
              const active = pathname === link.href || (link.href === "/office" && pathname === "/");
              return (
                <Link key={link.href} href={link.href} className="flex flex-col items-start shrink-0 pb-[6px]"
                  style={{ borderBottom: active ? "2px solid #ffd700" : "2px solid transparent" }}
                >
                  <span
                    className="text-[14px] leading-[14px] whitespace-nowrap"
                    style={{ fontFamily: "'Space Mono', monospace", color: active ? "#ffd700" : "#d0c6ab" }}
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-[16px] items-center shrink-0">
            <button className="flex items-center justify-center p-[8px] rounded-full hover:bg-white/10 transition-colors">
              <div className="h-[20px] w-[16px] relative">
                <img alt="notifications" className="absolute inset-0 w-full h-full object-contain" src={ASSETS.bellIcon} />
              </div>
            </button>
            <button className="flex items-center justify-center p-[8px] rounded-full hover:bg-white/10 transition-colors">
              <div className="size-[20px] relative">
                <img alt="account" className="absolute inset-0 w-full h-full object-contain" src={ASSETS.accountIcon} />
              </div>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
