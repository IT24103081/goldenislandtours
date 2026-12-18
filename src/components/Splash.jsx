import { useEffect, useState } from 'react';

const SEEN_KEY = 'ceylonToursSplashSeen';

export const splashSeen = () => {
  try {
    return !!sessionStorage.getItem(SEEN_KEY);
  } catch (_error) {
    return false;
  }
};

// Shown once per browser session: 1.4s, then a 0.5s fade, with a 3s failsafe. Page scroll is locked meanwhile.
export default function Splash() {
  const [phase, setPhase] = useState('shown'); // shown -> hidden (fading) -> gone

  useEffect(() => {
    if (splashSeen()) {
      setPhase('gone');
      return;
    }
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch (_error) {
      // Ignore storage failures.
    }
    document.body.style.overflow = 'hidden';
    let gone = false;
    const remove = () => {
      gone = true;
      setPhase('gone');
    };
    setTimeout(() => {
      setPhase('hidden');
      document.body.style.overflow = '';
      setTimeout(remove, 500);
    }, 1400);
    setTimeout(() => {
      if (!gone) {
        remove();
        document.body.style.overflow = '';
      }
    }, 3000);
  }, []);

  if (phase === 'gone') return null;
  return (
    <div
      className={phase === 'hidden' ? 'splash-screen is-hidden' : 'splash-screen'}
      aria-label="Loading Golden Island Tours"
    >
      <div className="splash-screen__content">
        <img src="assets/splashscreen.webp" className="splash-screen__logo" alt="Golden Island Tours" />
        <div className="splash-screen__loader" aria-hidden="true"></div>
      </div>
    </div>
  );
}
