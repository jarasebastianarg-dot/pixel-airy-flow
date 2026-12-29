import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { SectionLink } from "./SectionLink";
import { focusRing } from "./styles";

/**
 * On phones the menu has no room for the contact button, so it stays at the bottom of the screen.
 * It shows up after the first screen, and leaves while the form, the footer or another button that
 * goes to the form are in view, so there is never two of them.
 */
export function StickyCta() {
  const { t } = useLanguage();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const phone = window.matchMedia("(width < 48rem)");
    const inView = new Set<Element>();
    const update = () =>
      setShown(phone.matches && window.scrollY > window.innerHeight * 0.8 && !inView.size);
    const watcher = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) inView.add(target);
        else inView.delete(target);
      }
      update();
    });
    document
      .querySelectorAll("main .brand-cta, #contact, footer")
      .forEach((el) => watcher.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    phone.addEventListener("change", update);
    return () => {
      watcher.disconnect();
      window.removeEventListener("scroll", update);
      phone.removeEventListener("change", update);
    };
  }, []);

  return (
    <div
      data-cta="sticky"
      inert={!shown}
      className={`fixed inset-x-4 flex justify-center bottom-[max(16px,env(safe-area-inset-bottom))] z-30 transition-[transform,opacity] duration-200 motion-reduce:transition-none md:hidden ${
        shown ? "" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <SectionLink
        to="/#contact"
        className={`brand-cta min-h-[52px] rounded-full px-7 py-2.5 text-[17px] ${focusRing}`}
      >
        {t.cta}
        <ArrowRight aria-hidden className="h-5 w-5" />
      </SectionLink>
    </div>
  );
}
