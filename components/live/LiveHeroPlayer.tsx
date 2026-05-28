"use client";

import { useLiveStream } from "@/lib/hooks/useLiveStream";

export default function LiveHeroPlayer() {
  const { playLive, isPlaying } = useLiveStream();

  const STREAM_URL = "https://YOUR_ICECAST_URL/live";

  return (
    <section className="relative">
      <div className="glass-card rounded-xl overflow-hidden">

        <div className="p-4 space-y-2">
          <h2 className="text-xl font-bold">Sunday Second Service</h2>
          <p className="text-sm text-text-secondary">
            Pastor Japheth Joseph
          </p>

          <button
            onClick={() => playLive(STREAM_URL)}
            className="w-full mt-3 py-3 rounded-xl bg-live-red text-white font-bold active:scale-95"
          >
            {isPlaying ? "LIVE Playing..." : "Join Live / Stream"}
          </button>
        </div>

      </div>
    </section>
  );
}