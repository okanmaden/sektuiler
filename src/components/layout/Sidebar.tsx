"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUserStore } from "@/store/useUserStore";
import { useGameStore } from "@/store/useGameStore";
import { ASSETS } from "@/lib/figma-assets";

const NAV_ITEMS = [
  { href: "/office", label: "Tasks",     icon: ASSETS.tasksIcon,     w: 18, h: 20 },
  { href: "/quests", label: "Quests",    icon: ASSETS.questsIcon,    w: 16, h: 21 },
  { href: "/inventory", label: "Inventory", icon: ASSETS.inventoryIcon, w: 20, h: 20 },
  { href: "/guilds", label: "Guilds",    icon: ASSETS.guildsIcon,    w: 24, h: 12 },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useUserStore();
  const { openScroll } = useGameStore();

  return (
    <div
      className="w-[256px] h-full rounded-[12px] flex flex-col gap-[16px] items-start p-[17px]"
      style={{
        background: "rgba(19,19,20,0.8)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "4px 4px 0px 0px black",
      }}
    >
      {/* Avatar Header */}
      <div className="w-full shrink-0 pb-[8px]">
        <div className="border-b border-dashed border-[rgba(255,255,255,0.1)] flex flex-col items-center pb-[17px] pt-[16px] px-[16px] w-full">

          {/* Avatar portrait */}
          <div className="h-[76px] w-[64px] relative shrink-0 flex flex-col items-start pb-[12px]">
            <div
              className="size-[64px] rounded-full overflow-hidden flex items-center justify-center p-[2px] shrink-0"
              style={{
                background: "#353436",
                border: "2px solid #999077",
                boxShadow: "2px 2px 0px 0px black",
              }}
            >
              <div className="relative w-full flex-1 min-h-0 opacity-80 overflow-hidden rounded-full">
                <img
                  alt="character"
                  className="absolute left-0 top-0 w-full h-full object-cover"
                  src={ASSETS.characterPortrait}
                />
                <div className="absolute inset-0 bg-white mix-blend-saturation" />
              </div>
            </div>
          </div>

          {/* Level */}
          <span
            className="text-[#ffe16d] text-[14px] leading-[14px] text-center whitespace-nowrap"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            Level {user.level} Architect
          </span>

          {/* Gold */}
          <div className="flex gap-[4px] items-center mt-[4px]">
            <div className="size-[13px] relative shrink-0">
              <img alt="coin" className="absolute inset-0 w-full h-full object-contain" src={ASSETS.coinIcon} />
            </div>
            <span
              className="text-[#e9c400] text-[12px] leading-[12px] whitespace-nowrap"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              {user.gold.toLocaleString()} Gold
            </span>
          </div>
        </div>
      </div>

      {/* Nav Items */}
      <div className="flex-1 min-h-0 relative w-full">
        <div className="flex flex-col gap-[8px] items-start w-full h-full">

          {NAV_ITEMS.map((item) => {
            const active = item.href === "/office" && (pathname === "/" || pathname === "/office");
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex gap-[12px] items-center p-[12px] rounded-[8px] w-full shrink-0"
                style={{
                  background: active ? "#ffd700" : "transparent",
                  filter: active ? "drop-shadow(2px 2px 0px black)" : "none",
                }}
              >
                <div style={{ width: item.w, height: item.h }} className="relative shrink-0">
                  <img alt={item.label} className="absolute inset-0 w-full h-full object-contain" src={item.icon} />
                </div>
                <span
                  className="text-[14px] leading-[14px] whitespace-nowrap"
                  style={{ fontFamily: "'Space Mono', monospace", color: active ? "#705e00" : "#d0c6ab" }}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}

          {/* Settings — pushed to bottom */}
          <div className="flex-1 min-h-[65px] flex flex-col items-start justify-end w-full">
            <div className="border-t border-dashed border-[rgba(255,255,255,0.1)] pt-[17px] w-full">
              <Link
                href="/settings"
                className="flex gap-[12px] items-center p-[12px] rounded-[8px] w-full hover:bg-white/5 transition-colors"
              >
                <div className="h-[20px] w-[20px] relative shrink-0">
                  <img alt="settings" className="absolute inset-0 w-full h-full object-contain" src={ASSETS.settingsIcon} />
                </div>
                <span
                  className="text-[#d0c6ab] text-[14px] leading-[14px] whitespace-nowrap"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  Settings
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={openScroll}
        className="flex flex-col items-center justify-center pb-[16px] pt-[12px] rounded-[8px] w-full shrink-0 active:translate-y-0.5 transition-transform"
        style={{
          background: "#e9c400",
          borderBottom: "4px solid #c5a600",
          filter: "drop-shadow(2px 2px 0px black)",
        }}
      >
        <span
          className="text-[#705e00] text-[14px] leading-[14px] text-center whitespace-nowrap"
          style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700 }}
        >
          Open Scroll
        </span>
      </button>
    </div>
  );
}
