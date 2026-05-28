class IcecastPlayer {
  private audio: HTMLAudioElement | null = null;
  private streamUrl: string | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 10;
  private reconnectDelay = 5000;
  private isManualStop = false;

  constructor() {
    if (typeof window !== "undefined") {
      this.audio = new Audio();
      this.audio.preload = "none";
      this.audio.crossOrigin = "anonymous";
      this.attachListeners();
    }
  }

  private attachListeners() {
    if (!this.audio) return;

    this.audio.addEventListener("error", () => {
      if (!this.isManualStop) {
        this.handleReconnect();
      }
    });

    this.audio.addEventListener("ended", () => {
      if (!this.isManualStop) {
        this.handleReconnect();
      }
    });

    this.audio.addEventListener("stalled", () => {
      if (!this.isManualStop) {
        this.handleReconnect();
      }
    });
  }

  public async play(url: string) {
    if (!this.audio) return;

    this.streamUrl = url;
    this.isManualStop = false;

    this.audio.src = url;
    this.audio.load();

    try {
      await this.audio.play();
      this.reconnectAttempts = 0;
    } catch (err) {
      this.handleReconnect();
    }
  }

  public pause() {
    if (!this.audio) return;

    this.isManualStop = true;
    this.audio.pause();
  }

  public stop() {
    if (!this.audio) return;

    this.isManualStop = true;
    this.audio.pause();
    this.audio.src = "";
  }

  public setVolume(value: number) {
    if (!this.audio) return;
    this.audio.volume = Math.max(0, Math.min(1, value));
  }

  private handleReconnect() {
    if (!this.streamUrl) return;
    if (this.reconnectAttempts >= this.maxReconnectAttempts) return;

    this.reconnectAttempts++;

    setTimeout(() => {
      if (this.isManualStop) return;

      if (this.audio) {
        this.audio.src = this.streamUrl!;
        this.audio.load();
        this.audio.play().catch(() => this.handleReconnect());
      }
    }, this.reconnectDelay);
  }

  public getInstance() {
    return this.audio;
  }
}

export const icecastPlayer = new IcecastPlayer();