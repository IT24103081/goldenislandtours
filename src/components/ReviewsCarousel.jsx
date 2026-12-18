import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { reviews } from '../data/reviews.js';

function ReviewCard({ text, name, time }) {
  return (
    <div className="review-card">
      <div className="review-stars">
        <span className="star">★</span>
        <span className="star">★</span>
        <span className="star">★</span>
        <span className="star">★</span>
        <span className="star">★</span>
      </div>
      <p className="review-text">{text}</p>
      <div className="review-author">
        <div className="author-name">
          <strong>{name}</strong>
          <svg className="verified-tick" viewBox="0 0 24 24" fill="#007AFF" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"></path>
          </svg>
        </div>
        <span className="review-time">{time}</span>
      </div>
    </div>
  );
}

// Reviews slide one card left every 2s (starting 500ms after load). The first 3 cards are repeated at the end
// so the slide past the last card can jump back to the start without a visible jump. Resizing restarts it.
export default function ReviewsCarousel() {
  const ref = useRef(null);
  const [cloned, setCloned] = useState(false);

  useEffect(() => {
    let interval;
    let onResize;
    const start = setTimeout(() => {
      const carousel = ref.current;
      const originalCardCount = reviews.length;
      flushSync(() => setCloned(true));

      let currentIndex = 0;

      const getGapSize = () => {
        if (window.innerWidth <= 640) return 24; // 1.5rem on mobile
        return 32; // 2rem on desktop/tablet
      };

      const updateCarousel = () => {
        const allCards = Array.from(carousel.querySelectorAll('.review-card'));
        const firstCard = allCards[0];
        const cardWidth = firstCard.offsetWidth;
        const gapSize = getGapSize();
        const oneCardScrollDistance = cardWidth + gapSize;

        const scrollDistance = oneCardScrollDistance * currentIndex;
        carousel.style.transform = `translateX(-${scrollDistance}px)`;

        currentIndex++;

        // Past the last real card: once the slide ends, jump back to card 1 with the transition off.
        if (currentIndex > originalCardCount) {
          setTimeout(() => {
            carousel.style.transition = 'none';

            currentIndex = 1;
            const resetScrollDistance = oneCardScrollDistance * currentIndex;
            carousel.style.transform = `translateX(-${resetScrollDistance}px)`;

            // Force reflow so the jump happens before the transition comes back.
            void carousel.offsetHeight;

            carousel.style.transition = 'transform 0.6s ease-in-out';
          }, 600);
        }
      };

      interval = setInterval(updateCarousel, 2000);

      onResize = () => {
        currentIndex = 0;
        carousel.style.transition = 'none';
        carousel.style.transform = 'translateX(0)';
      };
      window.addEventListener('resize', onResize);
    }, 500);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="reviews-carousel" ref={ref}>
      {reviews.map((review, i) => (
        <ReviewCard key={i} {...review} />
      ))}
      {cloned && reviews.slice(0, 3).map((review, i) => <ReviewCard key={`clone-${i}`} {...review} />)}
    </div>
  );
}
