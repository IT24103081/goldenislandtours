import { useEffect, useState } from 'react';
import { countSlides, markActive } from './slides.js';

// Destination slideshow: next slide every 3s.
export default function DestSlideshow({ children }) {
  const count = countSlides(children);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % count), 3000);
    return () => clearInterval(timer);
  }, [count]);
  return <div className="dest-slides">{markActive(children, current)}</div>;
}
