import { LocalLink } from "@/components/LocalLink";
import { Arrow } from "@/components/site/Arrow";
import { focusRing } from "@/components/site/styles";
import { xtendoGlobal } from "@/content/cases/xtendo-global";
import { useLanguage } from "@/i18n/LanguageContext";
import { useLocalized } from "@/i18n/text";

/** The figures of the Xtendo case that can be proved. Never add one without its source. */
const [signups, opens] = xtendoGlobal.webinars.other.numbers;

export function Results() {
  const { t } = useLanguage();
  const r = t.results;
  const numbers = useLocalized([opens, signups]);
  return (
    <section className="results">
      <h2 className="brand-display max-w-[11em] text-balance text-[clamp(34px,4vw,56px)] leading-none">
        {r.heading}
      </h2>
      <dl>
        {[...numbers, r.time].map((n) => (
          <div key={n.label}>
            <dt>{n.label}</dt>
            <dd className="big">{n.value}</dd>
          </div>
        ))}
      </dl>
      <div className="results-source">
        <p>{r.source}</p>
        <LocalLink to="/projects/xtendo-global" className={`tap ${focusRing}`}>
          {r.link}
          <Arrow />
        </LocalLink>
      </div>
    </section>
  );
}
