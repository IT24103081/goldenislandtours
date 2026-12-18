import { useEffect, useRef, useState } from 'react';

// Background video: muted, played at 0.7x, faded in (is-ready) once it has data.
export default function HeroVideo({ children, ...props }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const show = () => setReady(true);
  useEffect(() => {
    const heroVideo = ref.current;
    heroVideo.muted = true;
    heroVideo.volume = 0;
    heroVideo.defaultPlaybackRate = 0.7;
    heroVideo.playbackRate = 0.7;
    const playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
    if (heroVideo.readyState >= 2) show();
  }, []);
  return (
    <video
      id="heroVideo"
      className={ready ? 'hero-video is-ready' : 'hero-video'}
      ref={ref}
      onLoadedData={show}
      onCanPlay={show}
      {...props}
    >
      {children}
    </video>
  );
}
