import { create } from "zustand";
import { icecastPlayer } from "@/lib/audio/icecastPlayer";

type AudioState = {
  isLive: boolean;
  isPlaying: boolean;
  isConnected: boolean;
  streamUrl: string | null;
  volume: number;

  playLive: (url: string) => Promise<void>;
  pause: () => void;
  stop: () => void;
  setVolume: (v: number) => void;
};

export const useAudioStore = create<AudioState>((set, get) => ({
  isLive: false,
  isPlaying: false,
  isConnected: false,
  streamUrl: null,
  volume: 1,

  playLive: async (url: string) => {
    await icecastPlayer.play(url);

    set({
      isLive: true,
      isPlaying: true,
      isConnected: true,
      streamUrl: url
    });
  },

  pause: () => {
    icecastPlayer.pause();
    set({ isPlaying: false });
  },

  stop: () => {
    icecastPlayer.stop();
    set({
      isPlaying: false,
      isLive: false,
      streamUrl: null
    });
  },

  setVolume: (v: number) => {
    icecastPlayer.setVolume(v);
    set({ volume: v });
  }
}));