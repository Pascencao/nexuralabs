"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics/track";
import type { AnalyticsEvent } from "@/lib/analytics/events";

/** Dispara `event` una vez por carga de página, cuando el elemento queda al menos 50 % visible. */
export function useTrackOnView<T extends HTMLElement>(event: AnalyticsEvent, key: string) {
  const ref = useRef<T>(null);
  const eventRef = useRef(event);
  eventRef.current = event;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          track(eventRef.current);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [key]);

  return ref;
}
