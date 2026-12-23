import type { LucideIcon } from 'lucide-react';
import { Building2, Coffee, Moon, Martini, Soup, Umbrella, Utensils } from 'lucide-react';

export interface FactItem {
  icon: LucideIcon;
  label: string;
  value: string;
}

/** Tiles with icon, small label and bold value (Lit / Capacité / Surface). */
export function FactTiles({ items }: { items: FactItem[] }) {
  return (
    <dl className="grid grid-cols-3 gap-1.5">
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="rounded-[10px] bg-ink-50 p-2">
          <Icon size={16} className="text-brand-700" aria-hidden="true" />
          <dt className="mt-1 text-[9.5px] text-ink-500">{label}</dt>
          <dd className="text-[11px] font-bold leading-tight text-ink-900">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Icon-only tiles (Wi-Fi, piscine, clim…), the name stays available as tooltip / screen-reader label. */
export function IconTiles({ items, max = 6 }: { items: { icon: LucideIcon; label: string }[]; max?: number }) {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {shown.map(({ icon: Icon, label }) => (
        <li key={label} title={label} aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink-50 text-brand-700">
          <Icon size={17} aria-hidden="true" />
        </li>
      ))}
      {rest > 0 && <li className="flex h-9 min-w-9 items-center justify-center rounded-[10px] bg-ink-100 px-1.5 text-[11px] font-bold text-ink-700">+{rest}</li>}
    </ul>
  );
}

/** Tiles with icon and label underneath. */
export function LabelTiles({ items }: { items: { icon: LucideIcon; label: string }[] }) {
  return (
    <ul className="grid grid-cols-4 gap-1.5">
      {items.map(({ icon: Icon, label }) => (
        <li key={label} className="flex flex-col items-center gap-1 rounded-[10px] bg-ink-50 px-1 py-2">
          <Icon size={17} className="text-brand-700" aria-hidden="true" />
          <span className="text-[10px] font-medium leading-tight text-ink-700">{label}</span>
        </li>
      ))}
    </ul>
  );
}

const SERVICE_ICON: Record<string, LucideIcon> = {
  Brunch: Soup,
  Cocktail: Martini,
  Lunch: Utensils,
  Dinner: Moon,
  Breakfast: Coffee,
  Rooftop: Building2,
  Terrace: Umbrella,
};
const SERVICES = Object.keys(SERVICE_ICON);

/** Deterministic set of services offered by a restaurant (Brunch, Cocktail, Lunch, Dinner, Breakfast, Rooftop, Terrace). */
export function restaurantServices(id: string): { icon: LucideIcon; label: string }[] {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  const picked = SERVICES.filter((_, i) => ((h >> i) & 1) === 1 || i === 2 || i === 3);
  const list = picked.length >= 4 ? picked : [...picked, ...SERVICES.filter((s) => !picked.includes(s))].slice(0, 4);
  return list.slice(0, 8).map((label) => ({ icon: SERVICE_ICON[label]!, label }));
}
