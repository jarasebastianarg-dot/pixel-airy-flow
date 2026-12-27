import type { ComponentProps, MouseEvent } from "react";
import { LocalLink } from "@/components/LocalLink";

type Props = Omit<ComponentProps<typeof LocalLink>, "onClick"> & {
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};

/** A link to a section of the home ("/#works") that scrolls smoothly, unless the visitor asked for less motion */
export function SectionLink({ onClick, ...props }: Props) {
  const reducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scroll: ScrollIntoViewOptions = { behavior: reducedMotion ? "auto" : "smooth" };

  return (
    <LocalLink
      {...props}
      hashScrollIntoView={scroll}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        // The address already ends in this section: the router would not scroll, so do it here
        const { pathname, hash } = e.currentTarget;
        if (hash && pathname === window.location.pathname && hash === window.location.hash) {
          e.preventDefault();
          document.getElementById(hash.slice(1))?.scrollIntoView(scroll);
        }
      }}
    />
  );
}
