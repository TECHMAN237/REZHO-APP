import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';

/**
 * In-app history tracking.
 *
 * React Router stores the position of each browser-history entry in `history.state.idx`.
 * We remember which path lives at each position (also across reloads, per tab), so back
 * buttons can go *back* — instead of pushing the parent page again, which created loops
 * such as detail → booking → "back" (pushes detail) → "back" → booking.
 */
const STORAGE_KEY = 'rezho-nav-entries';
let entries: Record<number, string> = {};
try {
  entries = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '{}') as Record<number, string>;
} catch {
  entries = {};
}

function save() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    /* storage unavailable: tracking still works for this page load */
  }
}

function currentIdx(): number {
  const idx = (window.history.state as { idx?: number } | null)?.idx;
  return typeof idx === 'number' ? idx : 0;
}

/** Mount once in the app shell. */
export function useTrackHistory() {
  const location = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    const idx = currentIdx();
    if (type === 'PUSH') {
      // A push discards every "forward" entry.
      for (const k of Object.keys(entries)) if (Number(k) > idx) delete entries[Number(k)];
    }
    entries[idx] = location.pathname;
    save();
  }, [location, type]);
}

/** Path of the previous in-app entry, if the user came from inside the app. */
function previousPath(): string | undefined {
  const idx = currentIdx();
  return idx > 0 ? entries[idx - 1] : undefined;
}

/**
 * Back button behaviour: return to the previous in-app page; when there is none (deep link,
 * fresh tab) or it is not an acceptable parent (`accept`), replace the current page by
 * `fallback` so no loop is created.
 */
export function useGoBack(fallback: string, accept?: (prevPath: string) => boolean) {
  const navigate = useNavigate();
  return useCallback(() => {
    const prev = previousPath();
    if (prev !== undefined && (!accept || accept(prev))) navigate(-1);
    else navigate(fallback, { replace: true });
  }, [navigate, fallback, accept]);
}

/**
 * Leave a flow and land on `path`: unwind history to the most recent entry showing `path`
 * (e.g. back to home after a booking, dropping the booking pages), or replace if absent.
 */
export function useReturnTo() {
  const navigate = useNavigate();
  return useCallback(
    (path: string) => {
      const idx = currentIdx();
      for (let i = idx - 1; i >= 0; i--) {
        if (entries[i] === path) {
          navigate(i - idx);
          return;
        }
      }
      navigate(path, { replace: true });
    },
    [navigate],
  );
}
