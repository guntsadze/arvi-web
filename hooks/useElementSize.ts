import { useEffect, useRef, useState } from "react";

/** The size of an element while it changes. Null until it is measured. */
export function useElementSize<T extends HTMLElement>() {
  const element = useRef<T>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );

  useEffect(() => {
    if (!element.current) return;
    const observer = new ResizeObserver(([{ contentRect }]) =>
      setSize({ width: contentRect.width, height: contentRect.height }),
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);

  return { element, size };
}
