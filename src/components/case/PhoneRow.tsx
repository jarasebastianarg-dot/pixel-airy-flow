import { useEffect, useRef, useState, type ComponentProps } from "react";

type Props = ComponentProps<"div"> & { label: string };

/** A row of pictures that slides sideways on a phone. There, the keyboard can reach it and move it too. */
export function PhoneRow({ label, className = "", ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [slides, setSlides] = useState(false);
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const watcher = new ResizeObserver(() => setSlides(row.scrollWidth > row.clientWidth + 1));
    watcher.observe(row);
    return () => watcher.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      {...props}
      {...(slides ? { tabIndex: 0, role: "group", "aria-label": label } : null)}
      className={`phone-row ${className}`}
    />
  );
}
