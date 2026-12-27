import { focusRing, sectionTitle } from "@/components/site/styles";

type Item = { q: string; a: string };

/** Questions and answers. Every answer is in the HTML, and only one is open at a time. */
export function Faq({ items }: { items: readonly Item[] }) {
  return items.map((f, i) => (
    // The shared name keeps one answer open at a time
    <details key={f.q} name="faq" open={i === 0} className="group border-b border-border">
      <summary
        className={`flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-[22px] hover:text-accent-1 [&::-webkit-details-marker]:hidden ${focusRing}`}
      >
        <h3 className="text-xl font-medium leading-[1.35]">{f.q}</h3>
        <span aria-hidden className="text-[26px] leading-none text-accent-1">
          <span className="group-open:hidden">+</span>
          <span className="hidden group-open:inline">−</span>
        </span>
      </summary>
      <p className="pb-7 pr-12 text-[17px] leading-relaxed text-muted-foreground">{f.a}</p>
    </details>
  ));
}

/** The questions of a service or a topic, with their title on the left */
export function FaqSection({ title, items }: { title: string; items: readonly Item[] }) {
  return (
    <section className="flex flex-wrap gap-x-20 gap-y-8 px-2 py-8">
      <h2 className={`min-w-0 flex-[1_1_320px] max-sm:basis-full ${sectionTitle}`}>{title}</h2>
      <div className="min-w-0 flex-[2_1_520px] border-t border-border max-sm:basis-full">
        <Faq items={items} />
      </div>
    </section>
  );
}
