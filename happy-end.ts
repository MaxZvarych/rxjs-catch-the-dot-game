import { getElement } from './dom-updater';

// ------------------------------
// PRELOAD ASSETS (executed once)
// ------------------------------
const SCREAM_IMAGE_SRC =
  'https://images.stockcake.com/public/e/f/e/efed3811-dd98-42ec-b895-45a7cc3d6ad8_large/creepy-witch-portrait-stockcake.jpg';

const SCREAM_AUDIO_SRC =
  'https://www.myinstants.com/media/sounds/female-scream.mp3';

// Preload image
const preloadedImg = new Image();
preloadedImg.src = SCREAM_IMAGE_SRC;

// Preload audio
const screamAudio = new Audio(SCREAM_AUDIO_SRC);
screamAudio.preload = 'auto';
screamAudio.volume = 1; // Maximum allowed
screamAudio.playbackRate = 1.1; // Slightly higher pitch = feels louder

let stylesInjected = false;

// ------------------------------
// HAPPY END FUNCTION
// ------------------------------
export const happyEnd = () => {
  // Inject CSS animations only once
  if (!stylesInjected) {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        25% { transform: translate(-10px, 10px) rotate(-2deg); }
        50% { transform: translate(10px, -10px) rotate(2deg); }
        75% { transform: translate(-10px, -10px) rotate(-1deg); }
      }
      @keyframes zoom {
        0% { transform: scale(0.5); }
        100% { transform: scale(1.2); }
      }
      @keyframes flash {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.8; }
      }
    `;
    document.head.appendChild(style);
    stylesInjected = true;
  }

  // Create full-screen overlay
  const overlay = document.createElement('div');
  overlay.id = 'screamer-overlay';
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    background: black;
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: center;
    animation: flash 0.1s infinite;
  `;

  // Clone preloaded image (no loading delay)
  const img = preloadedImg.cloneNode(true) as HTMLImageElement;
  img.style.cssText = `
    max-width: 100%;
    max-height: 100%;
    animation: shake 0.1s infinite, zoom 0.5s ease-out;
  `;

  overlay.appendChild(img);
  document.body.appendChild(overlay);

  // Play scream immediately
  screamAudio.currentTime = 0; // restart sound
  screamAudio.volume = 1; // ensure max
  screamAudio.play().catch(() => {});

  // Enable click-to-restart after 3s
  setTimeout(() => {
    overlay.style.cursor = 'pointer';

    overlay.addEventListener('click', () => {
      overlay.remove();
      screamAudio.pause();
      location.reload();
    });

    const text = document.createElement('div');
    text.textContent = 'Click to restart';
    text.style.cssText = `
      position: absolute;
      bottom: 50px;
      color: white;
      font-size: 24px;
      text-shadow: 2px 2px 4px black;
    `;
    overlay.appendChild(text);
  }, 3000);
};
