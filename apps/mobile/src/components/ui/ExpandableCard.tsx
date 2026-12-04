import { useId, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface ExpandableCardProps {
  /** Always-visible summary row (thumbnail, name, price…). It is not a link: the card no longer opens on tap. */
  children: ReactNode;
  /** Preview revealed by the drop-down button at the right end of the card. */
  details: ReactNode;
  /** Page opened by the small "Voir plus" button inside the preview. */
  moreTo: string;
  moreLabel?: string;
  /** Item name, used in the accessible labels of the drop-down button. */
  title: string;
  /** Optional full-width media block rendered above the summary row. */
  media?: ReactNode;
  /** Optional extra action shown next to "Voir plus" (e.g. pick this room). */
  extraAction?: ReactNode;
  /** When set, the summary row becomes a button (used by pickers, e.g. choosing a room). */
  onSelect?: () => void;
  selected?: boolean;
  defaultOpen?: boolean;
  className?: string;
}

/**
 * Card used everywhere an item can be booked: a drop-down button at the right end of
 * the card shows a short preview with a small "Voir plus" button that opens the full page.
 */
export function ExpandableCard({
  children,
  details,
  moreTo,
  moreLabel = 'Voir plus',
  title,
  media,
  extraAction,
  onSelect,
  selected,
  defaultOpen = false,
  className = '',
}: ExpandableCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  // `inert` keeps the collapsed preview out of the tab order and the accessibility tree.
  const inertProps = (open ? {} : { inert: '' }) as Record<string, string>;

  const summaryClass = 'flex flex-1 min-w-0 gap-3 text-left';
  return (
    <article
      className={`overflow-hidden rounded-[16px] bg-white shadow-card ${selected ? 'ring-2 ring-brand-600' : ''} ${className}`}
    >
      {media}
      <div className="flex items-center gap-2.5 p-2.5">
        {onSelect ? (
          <button type="button" onClick={onSelect} aria-pressed={selected} className={summaryClass}>
            {children}
          </button>
        ) : (
          <div className={summaryClass}>{children}</div>
        )}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? 'Masquer' : 'Afficher'} les détails de ${title}`}
          className={`flex h-9 w-9 shrink-0 items-center justify-center self-center rounded-full border transition-colors ${
            open ? 'border-brand-700 bg-brand-700 text-white' : 'border-ink-200 bg-white text-ink-900 hover:border-ink-300'
          }`}
        >
          <ChevronDown size={18} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </div>
      <div
        id={panelId}
        role="region"
        aria-label={`Détails de ${title}`}
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
        {...inertProps}
      >
        <div className="min-h-0 overflow-hidden">
          <div className={`mx-2.5 border-t border-ink-100 pb-3 pt-3 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}>
            {details}
            <div className="mt-3 flex items-center justify-end gap-2">
              {extraAction}
              <Link
                to={moreTo}
                className="inline-flex h-8 items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 text-[12px] font-bold text-brand-700 transition-colors hover:bg-brand-100"
              >
                {moreLabel} <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
