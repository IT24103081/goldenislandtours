import { Children, useEffect, useRef, useState } from 'react';

// Marker for one day of the itinerary; ItineraryAccordion renders its header (title, optional icon) and content (children).
export function AccordionItem() {
  return null;
}

// One open day at a time; an open day's content gets max-height = its scrollHeight. Items marked `open` start open.
export default function ItineraryAccordion({ children }) {
  const items = Children.toArray(children);
  const contents = useRef([]);
  const [active, setActive] = useState(() => items.map((item) => Boolean(item.props.open)));
  const [heights, setHeights] = useState([]);
  const measure = (i) => contents.current[i].scrollHeight + 'px';
  useEffect(() => {
    setHeights(active.map((isActive, i) => (isActive ? measure(i) : null)));
  }, []);
  const toggle = (i) => {
    const opening = !active[i];
    setActive(items.map((_, j) => opening && j === i));
    setHeights(items.map((_, j) => (opening && j === i ? measure(i) : null)));
  };
  return (
    <div className="itinerary-accordion">
      {items.map((item, i) => (
        <div className="accordion-item" key={i}>
          <div className={active[i] ? 'accordion-header active' : 'accordion-header'} onClick={() => toggle(i)}>
            {item.props.title}
            {item.props.icon && <span className="icon"></span>}
          </div>
          <div
            className="accordion-content"
            ref={(el) => (contents.current[i] = el)}
            style={heights[i] ? { maxHeight: heights[i] } : undefined}
          >
            {item.props.children}
          </div>
        </div>
      ))}
    </div>
  );
}
