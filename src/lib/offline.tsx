import { useEffect, useRef, useState } from 'react';
import { CloudOff, Wifi } from 'lucide-react';

/** Turns on the offline helper (public/sw.js). Only in the built site: in `npm run dev` it would serve stale files. */
export function registerOffline() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  // tell the helper which app files this page already has, so it keeps them for offline use
  const keep = () =>
    navigator.serviceWorker.controller?.postMessage({
      type: 's2c-keep',
      urls: performance
        .getEntriesByType('resource')
        .map((e) => e.name)
        .filter((n) => n.startsWith(`${location.origin}/assets/`)),
    });
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        if (navigator.serviceWorker.controller) keep();
        else navigator.serviceWorker.addEventListener('controllerchange', keep, { once: true });
        // lessons opened later in this visit
        document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && keep());
        window.setInterval(keep, 60000);
      })
      .catch(() => {
        /* private window or blocked: the site still works, just not offline */
      });
  });
}

/** Empties the box of paid lesson files and the remembered login (call on logout). */
export async function forgetOffline() {
  try {
    navigator.serviceWorker?.controller?.postMessage('s2c-forget');
    if ('caches' in window) await caches.delete('s2c-private');
  } catch {
    /* nothing saved */
  }
}

/** true while the browser has an internet connection. */
export function useOnline() {
  const [on, setOn] = useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine));
  useEffect(() => {
    const up = () => setOn(true);
    const down = () => setOn(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
    };
  }, []);
  return on;
}

/** A strip at the top of every page while offline; says "Back online" for a few seconds when the internet returns. */
export function OfflineBanner() {
  const online = useOnline();
  const [back, setBack] = useState(false);
  const was = useRef(online);
  useEffect(() => {
    if (online && !was.current) {
      setBack(true);
      const t = window.setTimeout(() => setBack(false), 4000);
      was.current = online;
      return () => window.clearTimeout(t);
    }
    was.current = online;
  }, [online]);

  if (online && !back) return null;
  return (
    <div className={`offline-bar ${online ? 'back' : ''}`} role="status" aria-live="polite">
      {online ? (
        <>
          <Wifi aria-hidden /> <b>Back online.</b> <span>Saving your progress now.</span>
        </>
      ) : (
        <>
          <CloudOff aria-hidden /> <b>You are offline.</b>
          <span>Lessons you opened before still work, and your progress is saved on this device. It goes to your account when the internet is back.</span>
        </>
      )}
    </div>
  );
}
