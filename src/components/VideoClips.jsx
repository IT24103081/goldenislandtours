import { useEffect, useRef } from 'react';

// Click a clip to play it (pausing the others) or pause it; a click anywhere else pauses all clips.
export default function VideoClips({ children }) {
  const grid = useRef(null);
  const pauseAllClips = (exceptVideo) => {
    grid.current.querySelectorAll('.video-clip-video').forEach((video) => {
      if (video !== exceptVideo) video.pause();
    });
  };
  useEffect(() => {
    const onDocumentClick = (event) => {
      if (!event.target.closest('.video-clip-video')) pauseAllClips();
    };
    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);
  const onClick = (event) => {
    const video = event.target.closest('.video-clip-video');
    if (!video) return;
    event.preventDefault();
    event.stopPropagation();
    if (video.paused) {
      pauseAllClips(video);
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
      return;
    }
    video.pause();
  };
  return (
    <div className="video-clips-grid" ref={grid} onClick={onClick}>
      {children}
    </div>
  );
}
