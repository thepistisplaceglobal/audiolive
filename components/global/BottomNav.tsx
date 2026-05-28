"use client";

import Link from "next/link";

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-xl border-t border-glass flex justify-around items-center h-20 max-w-[480px] mx-auto">

      <Link href="/live" className="text-live-gold flex flex-col items-center">
        🎧
        <span className="text-xs">LIVE</span>
      </Link>

      <Link href="/sermons" className="flex flex-col items-center text-text-secondary">
        📖
        <span className="text-xs">Sermons</span>
      </Link>

      <Link href="/schedule" className="flex flex-col items-center text-text-secondary">
        📅
        <span className="text-xs">Schedule</span>
      </Link>

      <Link href="/media" className="flex flex-col items-center text-text-secondary">
        🎬
        <span className="text-xs">Media</span>
      </Link>

      <Link href="/settings" className="flex flex-col items-center text-text-secondary">
        ⚙️
        <span className="text-xs">Settings</span>
      </Link>

    </nav>
  );
}