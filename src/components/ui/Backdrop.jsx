// Decorative background with its own picture for phone, tablet and desktop. The parent needs "relative isolate".
export default function Backdrop({ images, desktopFrom = 1280, className = 'object-cover' }) {
  return (
    <picture className="absolute inset-0 -z-10 block" aria-hidden>
      <source media={`(min-width: ${desktopFrom}px)`} srcSet={images.desktop} />
      <source media="(min-width: 768px)" srcSet={images.tablet} />
      <img src={images.mobile} alt="" className={`absolute size-full ${className}`} />
    </picture>
  );
}
