import { useEffect, useRef, useState } from 'react';
import { countSlides, markActive } from './slides.js';

// Feature slideshow: next slide every 3s, paused while the pointer is over it.
export default function FeatureSlider({ children, ...props }) {
  const count = countSlides(children);
  const [current, setCurrent] = useState(0);
  const timer = useRef(null);
  const start = () => {
    clearInterval(timer.current);
    timer.current = setInterval(() => setCurrent((c) => (c + 1) % count), 3000);
  };
  useEffect(() => {
    start();
    return () => clearInterval(timer.current);
  }, []);
  return (
    <section
      className="honeymoon-feature-showcase"
      {...props}
      onMouseEnter={() => clearInterval(timer.current)}
      onMouseLeave={start}
    >
      <div className="honeymoon-feature-slider">
        {markActive(children, current)}
        <div className="kandy-slider-overlay"></div>
      </div>
    </section>
  );
}
