"use client";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { QuestLog } from "@/components/panels/QuestLog";
import { ScrollOverlay } from "@/components/panels/ScrollOverlay";
import { BottomChatBar } from "@/components/chat/BottomChatBar";
import { CollectionBoxes } from "@/components/game/CollectionBoxes";
import { OfficeBackground } from "@/components/game/OfficeBackground";
import { FlyingLetters } from "@/components/game/FlyingLetters";

export default function OfficePage() {
  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background: "#131314" }}>
      {/* Layer 1: Pixel art background — fills viewport */}
      <OfficeBackground />

      {/* Layer 2: Chests anchored to viewport (no canvas scaling) */}
      <CollectionBoxes />

      {/* Layer 3: Header pinned to top */}
      <div className="absolute top-0 left-0 right-0 z-40">
        <Header />
      </div>

      {/* Layer 4: Sidebar pinned to viewport LEFT */}
      <div className="absolute left-4 top-20 bottom-24 z-30">
        <Sidebar />
      </div>

      {/* Layer 5: QuestLog pinned to viewport RIGHT */}
      <div className="absolute right-4 top-20 z-30">
        <QuestLog />
      </div>

      {/* Layer 6: Chat bar bottom center */}
      <BottomChatBar />

      {/* Flying letters layer */}
      <FlyingLetters />

      {/* Modal overlay */}
      <ScrollOverlay />
    </div>
  );
}
