import { Lift } from "@/components/case/Lift";
import { StandardCasePage } from "@/components/case/StandardCasePage";
import { pawRoyalty, subscription } from "@/content/cases/paw-royalty";
import { useLocalized } from "@/i18n/text";

export function PawRoyaltyProject() {
  return (
    <StandardCasePage
      slug="paw-royalty"
      content={pawRoyalty}
      service="shopify-stores"
      coverClassName="max-h-[600px] bg-[#D3ECFF] sm:object-contain sm:object-bottom"
      special={<Subscription />}
    />
  );
}

/** The purchase options, enlarged over the product page they belong to */
function Subscription() {
  const c = useLocalized(subscription);
  return (
    <Lift
      title={c.title}
      text={c.text}
      page={{
        src: "/work/paw-royalty/product-page.webp",
        alt: c.pageAlt,
        width: 1165,
        height: 1120,
      }}
      detail={{
        src: "/work/paw-royalty/product-subscription.webp",
        alt: c.detailAlt,
        width: 1080,
        height: 740,
      }}
      origin={{ x: 0.655, y: 0.297, width: 0.27 }}
    />
  );
}
