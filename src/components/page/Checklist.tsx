import { sectionTitle } from "@/components/site/styles";

/** What a service or a topic includes, marked with the bar of the logo */
export function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="flex flex-wrap gap-x-20 gap-y-8 px-2 pb-2 pt-14">
      <h2 className={`min-w-0 flex-[1_1_320px] max-sm:basis-full ${sectionTitle}`}>{title}</h2>
      <ul className="min-w-0 flex-[2_1_520px] border-t border-border max-sm:basis-full">
        {items.map((item) => (
          <li
            key={item}
            className="grid grid-cols-[24px_1fr] gap-3.5 border-b border-border py-[18px] text-[17px] leading-normal"
          >
            <span aria-hidden className="slant ml-1.5 mt-1 h-[18px] w-1.5" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
