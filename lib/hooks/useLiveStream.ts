import { useAudioStore } from "@/lib/store/audioStore";

export const useLiveStream = () => {
  const {
    isLive,
    isPlaying,
    isConnected,
    streamUrl,
    playLive,
    pause,
    stop,
    setVolume
  } = useAudioStore();

  return {
    isLive,
    isPlaying,
    isConnected,
    streamUrl,
    playLive,
    pause,
    stop,
    setVolume
  };
};