const PAGE_TURN_TRACKS = [
  "/sounds/page-turn-1.mp3",
  "/sounds/page-turn-2.mp3",
  "/sounds/page-turn-3.mp3",
  "/sounds/page-turn-4.mp3",
];

let pageTurnIndex = 0;
let activePageAudio: HTMLAudioElement | null = null;
let activePhoneAudio: HTMLAudioElement | null = null;

/** Plays a single real page-turn clip sliced from the book sound effect. */
export function playPageTurnSound(): void {
  if (typeof window === "undefined") return;
  try {
    if (activePageAudio) {
      activePageAudio.pause();
      activePageAudio.currentTime = 0;
    }
    const src = PAGE_TURN_TRACKS[pageTurnIndex % PAGE_TURN_TRACKS.length];
    pageTurnIndex += 1;
    const audio = new Audio(src);
    audio.volume = 0.75;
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
