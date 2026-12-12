"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";

const NAME = "Josué";
const TYPE_INTERVAL_MS = 90;
// Minimum time the loader stays on screen so the typing animation always
// plays to the end, even when the chunk loads instantly from cache.
const MIN_DISPLAY_MS = 1200;

export function useMinDisplayTime(active = true, ms = MIN_DISPLAY_MS) {
  const [elapsed, setElapsed] = useState(!active);
  useEffect(() => {
    if (!active) {
      setElapsed(true);
      return;
    }
    const t = setTimeout(() => setElapsed(true), ms);
    return () => clearTimeout(t);
  }, [active, ms]);
  return elapsed;
}

interface EditorialLoaderProps {
  fullScreen?: boolean;
}

export function EditorialLoader({ fullScreen = true }: EditorialLoaderProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(NAME.length);
      return;
    }
    if (count >= NAME.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), TYPE_INTERVAL_MS);
    return () => clearTimeout(t);
  }, [count]);

  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? "min-h-[90vh]" : "min-h-[50vh]"
      }`}
    >
      <p
        role="status"
        aria-label="Loading"
        style={{ fontFamily: "var(--font-instrument-serif), Georgia, serif" }}
        className="text-4xl md:text-5xl"
      >
        <span>{NAME.slice(0, count)}</span>
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] animate-pulse bg-current"
        />
      </p>
    </div>
  );
}

// A language switch swaps the page for the same page in another language.
// The old site changed the text in place without the loader, so the switch
// marks the next reveal to skip it.
let skipNextLoader = false;

export function skipNextEditorialLoader() {
  skipNextLoader = true;
  // Pages without a loader never read the flag; drop it so a later visit
  // to the home page still plays the loader.
  setTimeout(() => {
    skipNextLoader = false;
  }, 5000);
}

/**
 * Shows editorial content behind the typed-name loader.
 *
 * The content is rendered on the server, so the HTML that search engines
 * and link previews read holds the full page. The loader sits on top as a
 * fixed white layer, placed exactly where the old in-flow loader was, for
 * the same minimum time. When it lifts, the content remounts once so its
 * entrance animations play as they did when it loaded after the loader.
 */
export function EditorialReveal({ children }: { children: ReactNode }) {
  const [showLoader] = useState(() => {
    const show = !skipNextLoader;
    skipNextLoader = false;
    return show;
  });
  const ready = useMinDisplayTime(showLoader);

  // Keep the page from scrolling under the loader.
  useEffect(() => {
    if (ready) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [ready]);

  return (
    <>
      <Fragment key={ready ? "shown" : "behind-loader"}>{children}</Fragment>
      {!ready && (
        <div className="editorial-loader-overlay fixed inset-0 z-40 bg-white pt-16">
          <EditorialLoader />
        </div>
      )}
    </>
  );
}

export default EditorialLoader;
