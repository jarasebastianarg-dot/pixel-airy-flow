import { StandardCasePage } from "@/components/case/StandardCasePage";
import { pawRoyalty, subscription } from "@/content/cases/paw-royalty";
import { useLocalized } from "@/i18n/text";

export function PawRoyaltyProject() {
  return (
    <StandardCasePage
      slug="paw-royalty"
      content={pawRoyalty}
      service="shopify-stores"
      coverClassName="max-h-[600px]"
      special={<Subscription />}
    />
  );
}

/** The purchase options, enlarged over the product page they belong to */
function Subscription() {
  const c = useLocalized(subscription);
  return (
    <div className="lift">
      <div className="lift-page">
        <img
          src="/work/paw-royalty/product-page.webp"
          alt={c.pageAlt}
          width={1165}
          height={1120}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flex flex-col gap-4 md:pt-2">
        <h3 className="brand-display text-balance text-[clamp(30px,3vw,42px)] leading-[1.04]">
          {c.title}
        </h3>
        <p className="text-[17px] leading-[1.45] text-muted-foreground md:text-[19px]">{c.text}</p>
      </div>
      <div className="lift-detail">
        <img
          src="/work/paw-royalty/product-subscription.webp"
          alt={c.detailAlt}
          width={1080}
          height={740}
          loading="lazy"
          decoding="async"
          className="w-full"
        />
      </div>
    </div>
  );
}
