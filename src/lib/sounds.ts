const PAGE_TURN_TRACKS = [
  "/sounds/page-turn-1.mp3",
  "/sounds/page-turn-2.mp3",
  "/sounds/page-turn-3.mp3",
  "/sounds/page-turn-4.mp3",
];

let pageTurnIndex = 0;
let activePageAudio: HTMLAudioElement | null = null;
let activePhoneAudio: HTMLAudioElement | null = null;
const cachedPageAudios: HTMLAudioElement[] = [];

/** Preloads page-turn audio clips into memory so playback has zero network delay. */
export function preloadPageTurnSounds(): void {
  if (typeof window === "undefined" || cachedPageAudios.length > 0) return;
  try {
    for (const src of PAGE_TURN_TRACKS) {
      const audio = new Audio(src);
      audio.preload = "auto";
      audio.volume = 0.75;
      cachedPageAudios.push(audio);
    }
  } catch {
    // Ignore audio errors
  }
}

/** Plays a single real page-turn clip sliced from the book sound effect. */
export function playPageTurnSound(): void {
  if (typeof window === "undefined") return;
  try {
    preloadPageTurnSounds();
    if (activePageAudio) {
      activePageAudio.pause();
      activePageAudio.currentTime = 0;
    }
    const idx = pageTurnIndex % PAGE_TURN_TRACKS.length;
    pageTurnIndex += 1;
    const audio = cachedPageAudios[idx] ?? new Audio(PAGE_TURN_TRACKS[idx]);
    audio.volume = 0.75;
    audio.currentTime = 0;
    activePageAudio = audio;
    audio.play().catch(() => {});
  } catch {
    // Ignore autoplay or audio errors
  }
}

/** Plays a single vintage telephone ring clip when clicking the Contact card. */
export function playVintagePhoneRing(): void {
  if (typeof window === "undefined") return;
  try {
    if (!activePhoneAudio) {
      activePhoneAudio = new Audio("/sounds/phone-ring.mp3");
      activePhoneAudio.volume = 0.55;
    } else {
      activePhoneAudio.pause();
      activePhoneAudio.currentTime = 0;
    }
    activePhoneAudio.play().catch(() => {});
  } catch {
    // Ignore autoplay or audio errors
  }
}

let activePinKeyAudio: HTMLAudioElement | null = null;
let activeLockAudio: HTMLAudioElement | null = null;

/** Plays a single iPhone keyboard click sound once per PIN key press. */
export function playPinKeySound(): void {
  if (typeof window === "undefined") return;
  try {
    if (!activePinKeyAudio) {
      activePinKeyAudio = new Audio("/sounds/pin-key.mp3");
      activePinKeyAudio.volume = 0.65;
    } else {
      activePinKeyAudio.pause();
      activePinKeyAudio.currentTime = 0;
    }
    activePinKeyAudio.play().catch(() => {});
  } catch {
    // Ignore autoplay or audio errors
  }
}

/** Plays the iPhone lock sound when locking the device. */
export function playDeviceLockSound(): void {
  if (typeof window === "undefined") return;
  try {
    if (!activeLockAudio) {
      activeLockAudio = new Audio("/sounds/lock-click.mp3");
      activeLockAudio.volume = 0.7;
    } else {
      activeLockAudio.pause();
      activeLockAudio.currentTime = 0;
    }
    activeLockAudio.play().catch(() => {});
  } catch {
    // Ignore autoplay or audio errors
  }
}
