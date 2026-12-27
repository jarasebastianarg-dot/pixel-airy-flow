import type { EmailPlan } from "@/content/cases/types";
import type { Localized } from "@/i18n/text";

/** Three parts of an email, up close, and what each one is there for */
export function EmailParts({ plan }: { plan: Localized<EmailPlan> }) {
  return (
    <div className="flex flex-col gap-7 rounded-[26px] bg-raised px-[22px] py-7 md:gap-9 md:rounded-[36px] md:p-14">
      <h3 className="brand-display max-w-[14em] text-balance text-[clamp(30px,3vw,42px)] leading-[1.04]">
        {plan.title}
      </h3>
      <ol className="grid gap-x-6 gap-y-9 md:grid-cols-3">
        {plan.parts.map((part) => (
          <li key={part.src} className="flex flex-col gap-2">
            <img
              src={part.src}
              alt={part.alt}
              width={plan.width}
              height={plan.height}
              loading="lazy"
              decoding="async"
              className="mb-3 h-auto w-full rounded-[16px]"
            />
            <h4 className="text-[21px] font-medium leading-[1.2] tracking-[-0.025em]">
              {part.title}
            </h4>
            <p className="text-[17px] leading-[1.5] text-muted-foreground">{part.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
