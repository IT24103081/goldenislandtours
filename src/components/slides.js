import { Children, cloneElement, isValidElement } from 'react';

// Mark the current slide 'active', like the original classList.toggle('active', index === current).
// `extraProps(element)` adds props to each slide (e.g. a click handler).
export function markActive(slides, current, extraProps) {
  let index = -1;
  return Children.map(slides, (slide) => {
    if (!isValidElement(slide)) return slide;
    index += 1;
    const base = slide.props.className
      .split(' ')
      .filter((c) => c !== 'active')
      .join(' ');
    return cloneElement(slide, { className: index === current ? `${base} active` : base, ...extraProps?.(slide) });
  });
}

export const countSlides = (slides) => Children.toArray(slides).filter(isValidElement).length;
