import { useEffect, useRef, useState, type VideoHTMLAttributes } from "react";

/**
 * Muted looping video that downloads nothing until it is about to scroll into view,
 * then plays while visible and pauses when it leaves. Respects reduced motion.
 */
export function LazyVideo({
  src,
  poster,
  className,
  label,
  ...rest
}: { src: string; poster?: string; className?: string; label?: string } & Omit<
  VideoHTMLAttributes<HTMLVideoElement>,
  "src" | "poster" | "autoPlay"
>) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          if (!reduce) el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      className={className}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      {...rest}
    />
  );
}
