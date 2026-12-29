import { Lift } from "@/components/case/Lift";
import { PhoneRow } from "@/components/case/PhoneRow";
import { StandardCasePage } from "@/components/case/StandardCasePage";
import { details, folkways, subscription, wines } from "@/content/cases/folkways";
import { useLocalized } from "@/i18n/text";

export function FolkwaysProject() {
  return (
    <StandardCasePage
      slug="folkways"
      content={folkways}
      coverClassName="max-h-[700px] object-[50%_44%]"
      service="shopify-stores"
      special={
        <div className="flex flex-col gap-5">
          <Details />
          <Subscription />
          <Wines />
        </div>
      }
    />
  );
}

/** Grape, country and region, enlarged over the product page they belong to */
function Details() {
  const c = useLocalized(details);
  return (
    <Lift
      title={c.title}
      text={c.text}
      note={c.note}
      paper="#FAF4F0"
      page={{
        src: "/work/folkways/product-page.webp",
        alt: c.pageAlt,
        width: 1800,
        height: 1590,
      }}
      detail={{
        src: "/work/folkways/product-details.webp",
        alt: c.detailAlt,
        width: 1080,
        height: 460,
      }}
      origin={{ x: 0.702, y: 0.403, width: 0.32 }}
    />
  );
}

/** The subscription, enlarged over the lower part of the same page */
function Subscription() {
  const c = useLocalized(subscription);
  return (
    <Lift
      title={c.title}
      text={c.text}
      note={c.note}
      paper="#FAF4F0"
      from={0.24}
      page={{
        src: "/work/folkways/product-page.webp",
        alt: c.pageAlt,
        width: 1800,
        height: 1590,
      }}
      detail={{
        src: "/work/folkways/product-subscription.webp",
        alt: c.detailAlt,
        width: 1080,
        height: 440,
      }}
      origin={{ x: 0.702, y: 0.555, width: 0.31 }}
    />
  );
}

/** Three wines of the catalog on the same layout, each with its own data */
function Wines() {
  const c = useLocalized(wines);
  return (
    <div className="flex flex-col gap-6 rounded-[26px] bg-raised pb-6 pt-7 md:gap-10 md:rounded-[36px] md:p-14">
      <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-4 px-[22px] md:px-0">
        <h3 className="brand-display max-w-[12em] text-balance text-[clamp(30px,3vw,42px)] leading-[1.04]">
          {c.title}
        </h3>
        <p className="max-w-[19em] text-[17px] leading-[1.45] text-muted-foreground md:text-[19px]">
          {c.text}
        </p>
      </div>
      <PhoneRow
        label={c.title}
        className="wines max-md:mx-0 max-md:px-[22px] md:grid md:grid-cols-3 md:gap-5"
      >
        {c.list.map((wine) => (
          <article key={wine.name} className="overflow-hidden rounded-[22px] bg-white text-ink">
            <img
              src={wine.src}
              alt={wine.alt}
              width={800}
              height={896}
              loading="lazy"
              decoding="async"
              className="aspect-[1/1.04] w-full object-cover"
            />
            <div className="px-6 pb-3.5 pt-[22px]">
              <h4 className="mb-3 min-h-12 text-[21px] font-medium leading-[1.15] tracking-[-0.025em]">
                {wine.name}
              </h4>
              <dl>
                {wine.data.map((d) => (
                  <div
                    key={d.label}
                    className="flex justify-between gap-4 border-t border-[#D9D5CC] py-3 text-base leading-[1.3]"
                  >
                    <dt className="text-[#5A5853]">{d.label}</dt>
                    <dd className="text-right font-medium">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}
      </PhoneRow>
      <p className="px-[22px] text-sm text-muted-foreground md:-mt-4 md:px-0">{c.note}</p>
    </div>
  );
}
