import { useEffect, useRef, useState } from 'react';
import { countSlides, markActive } from './slides.js';

// Full-width day slideshow on the trip details page. Hidden until `active`; then it starts from slide 1,
// moves on every 3s, and an indicator click jumps to its slide and restarts the 3s timer.
export default function HeroSlider({ active, indicatorsId, indicators, children, ...props }) {
  const count = countSlides(children);
  // Like the original, a slider without slides or indicators is shown but never started.
  const running = active && count > 0 && countSlides(indicators.props.children) > 0;
  const [current, setCurrent] = useState(0);
  const timer = useRef(null);
  const start = () => {
    clearInterval(timer.current);
    timer.current = setInterval(() => setCurrent((c) => (c + 1) % count), 3000);
  };
  useEffect(() => {
    if (!running) return;
    start();
    return () => clearInterval(timer.current);
  }, [running]);
  const goTo = (indicator) => () => {
    const index = Number(indicator.props['data-index']);
    setCurrent(Number.isNaN(index) ? 0 : index);
    start();
  };
  return (
    <section {...props} className={active ? 'kandy-hero' : 'kandy-hero hidden'}>
      <div className="kandy-hero-slider">
        {running ? markActive(children, current) : children}
        <div className="kandy-slider-overlay"></div>
      </div>
      <div className="kandy-slider-indicators" id={indicatorsId}>
        {running
          ? markActive(indicators.props.children, current, (indicator) => ({ onClick: goTo(indicator) }))
          : indicators.props.children}
      </div>
    </section>
  );
}
