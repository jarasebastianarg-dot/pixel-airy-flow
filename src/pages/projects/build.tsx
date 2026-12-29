import { BuildLogo } from "@/components/case/BuildLogo";
import { CaseLayout } from "@/components/case/CaseLayout";
import { Comparison } from "@/components/case/Comparison";
import { Deck } from "@/components/case/Deck";
import { SectionIntro } from "@/components/case/SectionIntro";
import { build } from "@/content/cases/build";
import { useLocalized } from "@/i18n/text";
import { withPhoneVersion } from "@/lib/images";

/** The colors of Build's own brand */
const CARBON = "#1F2226";
const BONE = "#ECEBE6";
const CORAL = "#FF5546";

const colors = [
  { name: "Carbón", hex: "#1F2226", rgb: "31 34 38", share: "50%", tile: "carbon" },
  { name: "Hueso", hex: "#ECEBE6", rgb: "236 235 230", share: "35%", tile: "bone" },
  { name: "Grafito", hex: "#3A3E44", rgb: "58 62 68", share: "10%", tile: "graphite" },
  { name: "Coral", hex: "#FF5546", rgb: "255 85 70", share: "5%", tile: "coral" },
];

const subtitle =
  "brand-display pb-2.5 text-balance text-[clamp(28px,2.6vw,38px)] leading-[1.04] md:pb-[18px]";
const typeLabel = "text-[13px] font-bold uppercase leading-[1.3] tracking-[0.14em] opacity-80";

export function BuildProject() {
  const c = useLocalized(build);
  return (
    <CaseLayout
      slug="build"
      content={build}
      service="brand-identity"
      cover={
        <div className="build-brand grid aspect-video max-h-[600px] min-h-[420px] w-full place-items-center">
          <img
            src="/work/build/welder.webp"
            srcSet={withPhoneVersion("/work/build/welder.webp", 1800)}
            sizes="(min-width: 768px) 1360px, 170vw"
            alt={c.coverAlt}
            width={1800}
            height={1200}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-b from-ink/15 to-ink/60" />
          <div className="build-pieces relative w-[min(78%,980px)]">
            <BuildLogo version="tagline" color={BONE} dot={CORAL} label="Build" />
          </div>
        </div>
      }
    >
      <Comparison content={c.comparison} />

      <div className="build-brand flex flex-col gap-16 px-2 pt-[72px]">
        <section className="flex flex-col gap-8">
          <SectionIntro {...c.logo} />
          <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
            <div className="build-tile bone build-pieces grid min-h-[280px] place-items-center sm:col-span-2 md:row-span-2 md:min-h-[312px]">
              <BuildLogo color={CARBON} dot={CORAL} label="Build" className="w-[86%]" />
            </div>
            <div className="build-tile carbon grid min-h-[152px] place-items-center">
              <BuildLogo color={BONE} dot={CORAL} label="Build" className="w-[72%]" />
            </div>
            <div className="build-tile coral grid min-h-[152px] place-items-center">
              <BuildLogo color={CARBON} dot={BONE} label="Build" className="w-[72%]" />
            </div>
          </div>
        </section>

        <section>
          <h2 className={subtitle}>{c.color}</h2>
          <ul className="urbanist grid grid-cols-2 gap-2 lg:grid-cols-4">
            {colors.map((color) => (
              <li
                key={color.hex}
                className={`build-tile flex h-[190px] flex-col justify-between md:h-[170px] ${color.tile}`}
              >
                <div>
                  <p className="text-[clamp(24px,2.4vw,36px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
                    {color.name}
                  </p>
                  <p className="text-sm opacity-90">
                    {color.hex} · RGB {color.rgb}
                  </p>
                </div>
                <p className="text-[clamp(28px,3vw,48px)] font-extrabold leading-none tracking-[-0.03em]">
                  {color.share}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-x-14 pb-1">
            <h2 className={subtitle}>{c.type.title}</h2>
            <p className="max-w-[620px] pb-4 text-[17px] leading-[1.55] text-muted-foreground md:pb-[18px]">
              {c.type.why}
            </p>
          </div>
          <div className="urbanist grid gap-2 md:grid-cols-3">
            <div className="build-tile carbon flex flex-col justify-between gap-6">
              <p className={typeLabel}>{c.type.main}</p>
              <p
                aria-hidden
                className="text-[clamp(80px,9vw,140px)] font-extrabold leading-[0.8] tracking-[-0.06em]"
              >
                Aa
              </p>
              <p className={typeLabel}>Regular · SemiBold · Bold · ExtraBold</p>
            </div>
            <div className="build-tile bone grid [&>div]:grid [&>div]:gap-2 [&>div]:py-3.5 [&>div+div]:border-t [&>div+div]:border-[#1F2226]/15 md:col-span-2">
              <div>
                <p className={typeLabel}>{c.type.uses[0]}</p>
                <p className="text-[clamp(28px,2.8vw,40px)] font-extrabold leading-none tracking-[-0.03em]">
                  {c.type.headline}
                </p>
              </div>
              <div>
                <p className={typeLabel}>{c.type.uses[1]}</p>
                <p className="text-[22px] font-bold tracking-[-0.01em]">{c.type.subhead}</p>
              </div>
              <div>
                <p className={typeLabel}>{c.type.uses[2]}</p>
                <p lang="es" className="text-sm font-semibold uppercase tracking-[0.16em]">
                  Diseño y construcción de stands
                </p>
              </div>
              <div>
                <p className={typeLabel}>{c.type.uses[3]}</p>
                <p className="text-base leading-normal">{c.type.body}</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className={subtitle}>{c.photos.title}</h2>
          <div className="grid gap-2 md:grid-cols-2">
            {c.photos.list.map((photo, i) => (
              <div key={photo.src} className="relative overflow-hidden rounded-xl">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1600}
                  height={1067}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/2] w-full object-cover"
                />
                <BuildLogo
                  version="symbol"
                  color={i === 0 ? CARBON : BONE}
                  label={c.symbolAlt}
                  className="absolute bottom-[6.5%] left-[4.5%] w-[10%] md:w-[9%]"
                />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={subtitle}>{c.versions}</h2>
          <div className="grid gap-2 md:grid-cols-2 [&>div]:grid [&>div]:min-h-[190px] [&>div]:place-items-center">
            <div className="build-tile bone">
              <BuildLogo
                version="tagline"
                color={CARBON}
                dot={CORAL}
                label="Build"
                className="max-h-[120px] w-[76%]"
              />
            </div>
            <div className="build-tile carbon">
              <BuildLogo color={BONE} dot={CORAL} label="Build" className="max-h-[120px] w-[88%]" />
            </div>
            <div className="build-tile bone">
              <BuildLogo color={CARBON} label="Build" className="max-h-[120px] w-[88%]" />
            </div>
            <div className="build-tile graphite">
              <BuildLogo
                version="symbol"
                color={BONE}
                dot={CORAL}
                label={c.symbolAlt}
                className="h-[106px] w-auto"
              />
            </div>
          </div>
        </section>
      </div>

      <section className="flex flex-col gap-6 px-2 pt-[72px]">
        <SectionIntro title={c.deck.title} text={c.deck.text} />
        <Deck {...c.deck} />
      </section>

      <section className="flex flex-col gap-7 px-2 pt-[72px]">
        <SectionIntro title={c.video.title} text={c.video.text} />
        <video
          src="/work/build/brand-video.mp4"
          poster="/work/build/brand-video-poster.webp"
          controls
          playsInline
          preload="none"
          aria-label={c.video.title}
          className="mx-auto aspect-video w-full max-w-[960px] rounded-[28px] bg-[#1F2226] object-cover"
        />
      </section>
    </CaseLayout>
  );
}
