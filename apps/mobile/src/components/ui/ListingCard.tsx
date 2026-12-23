import { useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';

interface ListingCardProps {
  /** Photos to scroll horizontally in the landscape gallery. */
  images: string[];
  /** Item title (used for image alt text and accessibility). */
  title: string;
  /** Route opened by the "Voir plus" button. */
  moreTo: string;
  moreLabel?: string;
  /** Optional overlay badge at top-left of the image (discount, cuisine, availability…). */
  topLeft?: ReactNode;
  /** Optional overlay action at top-right of the image (e.g. FavoriteButton). */
  topRight?: ReactNode;
  /** Main content below the image (title, rating, description…). */
  children: ReactNode;
  /** Optional left side of the bottom row (typically the price), opposite "Voir plus". */
  footerLeft?: ReactNode;
  /** Details shown at the end of the description, before the "Voir plus" row. */
  details?: ReactNode;
  /** Neighbourhood / address shown on the photo. */
  location?: string;
  className?: string;
}

/**
 * Full-width landscape card with a horizontally scrollable photo gallery and 3 centered
 * indicator dots at the bottom of the image (even when there are more than 3 photos).
 * Displays the description and "Voir plus" button directly without any expand arrow.
 */
export function ListingCard({
  images,
  title,
  moreTo,
  moreLabel = 'Voir plus',
  topLeft,
  topRight,
  children,
  footerLeft,
  details,
  location,
  className = '',
}: ListingCardProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const safeImages = images.length > 0 ? images : [''];
  const n = safeImages.length;

  // Always show at most 3 indicator dots centered at the bottom of the image.
  const dotCount = Math.min(n, 3);
  const activeDot =
    dotCount <= 1
      ? 0
      : n <= 3
        ? slide
        : slide === 0
          ? 0
          : slide === n - 1
            ? 2
            : 1;

  const scrollToDot = (dotIdx: number) => {
    const el = trackRef.current;
    if (!el || n <= 1) return;
    let target = dotIdx;
    if (n > 3) {
      if (dotIdx === 0) target = 0;
      else if (dotIdx === 2) target = n - 1;
      else target = Math.floor(n / 2);
    }
    el.scrollTo({ left: target * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <article className={`overflow-hidden rounded-[10px] bg-white shadow-card ${className}`}>
      <div className="relative h-[196px] w-full bg-ink-100">
        <div
          ref={trackRef}
          className="flex h-full w-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
          aria-label={`Photos de ${title}`}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (!el.clientWidth) return;
            const i = Math.min(Math.max(Math.round(el.scrollLeft / el.clientWidth), 0), n - 1);
            if (i !== slide) setSlide(i);
          }}
        >
          {safeImages.map((src, i) => (
            <img
              key={`${src}-${i}`}
              src={src}
              alt={`${title} photo ${i + 1}`}
              className="h-full w-full shrink-0 snap-center object-cover"
              loading="lazy"
            />
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/40 to-transparent" />

        {topLeft && <div className="absolute left-3 top-3 z-10">{topLeft}</div>}
        {topRight && <div className="absolute right-3 top-3 z-10">{topRight}</div>}
        {location && (
          <span className="absolute bottom-2.5 left-3 z-10 inline-flex max-w-[36%] items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold text-white">
            <MapPin size={10} className="shrink-0" /> <span className="truncate">{location}</span>
          </span>
        )}

        {dotCount > 1 && (
          <div
            className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-[2px]"
            aria-label={`Photo ${slide + 1} sur ${n}`}
          >
            {Array.from({ length: dotCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToDot(idx)}
                aria-label={`Afficher photo ${idx + 1}`}
                aria-current={activeDot === idx ? 'true' : undefined}
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  activeDot === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/55'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-3.5">
        {children}
        {details && <div className="mt-2.5">{details}</div>}
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-ink-100 pt-2.5">
          <div className="min-w-0">{footerLeft}</div>
          <Link
            to={moreTo}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3.5 text-[12px] font-bold text-brand-700 transition-colors hover:bg-brand-100"
          >
            {moreLabel} <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
