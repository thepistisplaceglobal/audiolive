"use client";

import { useLiveStream } from "@/lib/hooks/useLiveStream";

export default function MiniAudioPlayer() {
  const { isPlaying, pause, stop } = useLiveStream();

  if (!isPlaying) return null;

  return (
    <div className="fixed bottom-20 left-0 right-0 z-40 px-4">
      <div className="bg-surface/80 backdrop-blur-xl border border-glass rounded-xl p-3 flex items-center gap-3">
        
        {/* ICON */}
        <div className="w-10 h-10 bg-live-gold rounded-md" />

        {/* INFO */}
        <div className="flex-1">
          <p className="text-sm font-bold text-text-primary">
            Live Worship Stream
          </p>

          <div className="h-1 bg-white/10 rounded overflow-hidden mt-1">
            <div className="h-full bg-live-gold w-[60%] animate-pulse" />
          </div>
        </div>

        {/* CONTROLS */}
        <button
          onClick={pause}
          className="text-text-primary text-xl px-2"
        >
          ⏸
        </button>

        <button
          onClick={stop}
          className="text-text-primary text-xl px-2"
        >
          ✕
        </button>
      </div>
    </div>
  );
}