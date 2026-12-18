// Tour card that opens its tour on click (unless a link or button inside was clicked) or on Enter/Space.
export default function SelectableTourCard({ children, ...props }) {
  const tourLink = props['data-tour-link'];
  const onClick = (event) => {
    if (event.target.closest('a, button')) return;
    window.location.href = tourLink;
  };
  const onKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      window.location.href = tourLink;
    }
  };
  return (
    <article {...props} onClick={onClick} onKeyDown={onKeyDown}>
      {children}
    </article>
  );
}
