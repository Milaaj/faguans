import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  SERVICES_LIST,
  PROJECTS_LIST,
  ABOUT_STATS,
  COMPANY_INFO,
  WORK,
} from '../data/grihoData';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { AnimatedCornerArrow } from '../components/Icons';
import { RollingText } from '../components/MotionPrimitives';
import { Reveal } from '../components/Reveal';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { useBlogPosts } from '../lib/useBlogPosts';
import type { BlogArticle } from '../data/grihoData';
import { ProjectsSection } from '../components/ProjectsSection';
import { PortfolioSection } from '../components/PortfolioSection';
import {
  ArrowChip,
  ClientStrip,
  CONTAINER,
  HOVER_ZOOM,
  IMG_FX,
  ImageHero,
  NavProps,
  PageFade,
  PageHeader,
  SectionHeading,
  WhyUsGrid,
} from './PageParts';

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export function ServicesPage({ nav, onSelectService }: { nav: NavProps; onSelectService: (id: string) => void }) {
  const [activeId, setActiveId] = useState(SERVICES_LIST[0].id);
  const active = SERVICES_LIST.find((s) => s.id === activeId) ?? SERVICES_LIST[0];

  return (
    <PageFade>
      <PageHeader eyebrow="Our Services" title="Interior Design & Fit-Out Services in Dubai" nav={nav} />

      <section className={`${CONTAINER} py-20 sm:py-24`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12">
          {SERVICES_LIST.map((service, i) => (
            <Reveal key={service.id} variant="curtain" delay={0.05 * (i % 2)}>
              <a href={`/services/${service.id}`} className="group block w-full text-left cursor-pointer">
                <div className="relative aspect-[636/520] overflow-hidden bg-[#18181A]">
                  <ArchitecturalImage src={service.image} alt={service.title} className={`${IMG_FX} ${service.imagePosition ?? 'object-center'} ${HOVER_ZOOM}`} />
                  <ArrowChip />
                </div>
                <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 border-t border-[#1C1C1E]/15 pt-4">
                  <span className="font-display text-sm font-semibold text-[#525252] tabular-nums pt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-[#1C1C1E] tracking-[-0.02em]">
                      {service.title}
                    </h2>
                    <p className="mt-1.5 text-sm sm:text-[15px] text-[#525252] leading-relaxed line-clamp-2">{service.summary}</p>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${CONTAINER} pb-24 sm:pb-28`}>
        <SectionHeading eyebrow="Scope of Work" title="Pick a service to see what's included" intro="Every package covers design, materials, site supervision and handover, scaled to your space and timeline." />
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 card-dark px-6 sm:px-10 py-4" role="tablist" aria-label="Choose a service">
            {SERVICES_LIST.map((service) => {
              const selected = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(service.id)}
                  className={`relative w-full flex items-center justify-between gap-6 py-7 text-left border-b border-[#1C1C1E]/10 last:border-b-0 cursor-pointer transition-opacity ${
                    selected ? '' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  {selected && <span aria-hidden="true" className="absolute -left-6 sm:-left-10 top-0 bottom-0 w-[3px] bg-[#1C1C1E]" />}
                  <span>
                    <span className="block font-display text-lg sm:text-xl font-semibold text-[#1C1C1E] tracking-[-0.02em]">
                      {service.title}
                    </span>
                    <span className="mt-1 block text-sm sm:text-[15px] text-[#525252] line-clamp-1">{service.shortLabel} · {service.timeline}</span>
                  </span>
                  <span className="w-24 h-[72px] sm:w-[120px] sm:h-[88px] shrink-0 overflow-hidden bg-[#E2E2E0]">
                    <ArchitecturalImage src={service.image} alt="" className={IMG_FX} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-[#2A2B2E] text-white p-8 sm:p-10 flex flex-col">
            <p className="text-sm text-white/75">Typical Timeline</p>
            <p className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em] leading-none tabular-nums">
              {active.timeline}
            </p>
            <p className="mt-2 text-sm text-white/75">{active.startingBudget}</p>
            <h3 className="mt-9 font-display text-xl font-semibold">What&apos;s Included</h3>
            <ul className="mt-4 space-y-3 flex-1">
              {active.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-white/90">
                  <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href={`/services/${active.id}`}
              className="group griho-btn-light mt-10 w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-sm font-medium cursor-pointer min-h-[48px]"
            >
              <RollingText text={`Explore ${active.shortLabel}`} />
              <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </PageFade>
  );
}

/* ------------------------------------------------------------------ */
/* Works                                                               */
/* ------------------------------------------------------------------ */

export function WorksPage({ nav, onSelectProject }: { nav: NavProps; onSelectProject: (id: string) => void }) {
  return (
    <PageFade>
      <PageHeader eyebrow="Our Works" title="Interior Fit-Out Projects Across the UAE" nav={nav} />

      <ProjectsSection hideHeader onSelectProject={(project) => onSelectProject(project.id)} />
      <PortfolioSection />

      <TestimonialsSection />
      <WhyUsGrid />
    </PageFade>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

const MOSAIC = [
  { src: WORK.resDiningFeature, alt: 'Feature dining wall', cls: 'w-[260px] sm:w-[380px] h-[260px] sm:h-[360px]' },
  { src: WORK.officeWorkstations, alt: 'Open-plan office fit-out', cls: 'w-[340px] sm:w-[560px] h-[300px] sm:h-[440px]' },
  { src: WORK.resBath, alt: 'Bathroom renovation', cls: 'w-[260px] sm:w-[380px] h-[260px] sm:h-[360px]' },
  { src: WORK.villaLiving, alt: 'Villa living room', cls: 'w-[340px] sm:w-[560px] h-[300px] sm:h-[440px]' },
  { src: WORK.diningBooth, alt: 'Dining booths', cls: 'w-[260px] sm:w-[380px] h-[260px] sm:h-[360px]' },
  { src: WORK.mobileStore, alt: 'Mobile store fit-out', cls: 'w-[340px] sm:w-[560px] h-[300px] sm:h-[440px]' },
  { src: WORK.resLounge, alt: 'Residential lounge', cls: 'w-[260px] sm:w-[380px] h-[260px] sm:h-[360px]' },
  { src: WORK.salon, alt: 'Salon interior', cls: 'w-[340px] sm:w-[560px] h-[300px] sm:h-[440px]' },
];

export function AboutPage({ nav }: { nav: NavProps }) {
  return (
    <PageFade>
      <ImageHero
        image={WORK.livingPanorama}
        title="About Faguans: Interior Design & Contracting Since 2017"
        nav={nav}
        aside={
          <>
            <p className="text-white/90 text-[15px] sm:text-base leading-relaxed">
              From villas and apartments to offices, cafes and salons, we bring creative design,
              quality craftsmanship and turnkey execution to every space across the UAE.
            </p>
            <button
              type="button"
              onClick={() => nav.onNavigateContact()}
              className="group griho-btn-light mt-6 inline-flex items-center gap-3 px-6 py-3.5 text-sm font-medium cursor-pointer min-h-[44px]"
            >
              <RollingText text="Book Consultation" />
              <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
            </button>
          </>
        }
      />

      {/* About company statement + stats */}
      <section className={`${CONTAINER} py-20 sm:py-28`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <p className="lg:col-span-4 text-sm sm:text-[15px] font-medium text-[#1C1C1E]">About Company</p>
          <div className="lg:col-span-8">
            <Reveal variant="mask-up">
              <h2 className="font-display text-[#1C1C1E] font-semibold tracking-[-0.03em] leading-[1.15] text-[clamp(1.7rem,3.2vw,2.75rem)] text-balance">
                {COMPANY_INFO.tradingName} is a premier interior design and fit-out company in the UAE,
                transforming residential and commercial spaces into works of art since{' '}
                {COMPANY_INFO.establishedYear}.
              </h2>
            </Reveal>
            <div className="mt-8">
              <ClientStrip />
            </div>
            <Reveal variant="scale-fade" className="mt-14 card-dark grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.id} className="p-6 sm:p-8">
                  <p className="font-display text-[clamp(2.6rem,4.4vw,3.8rem)] font-semibold tracking-[-0.03em] leading-none text-[#1C1C1E] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-4 text-sm sm:text-[15px] text-[#525252] whitespace-pre-line">{stat.label}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Auto-scrolling work marquee (pauses on hover; static under reduced motion) */}
      <section aria-label="Faguans project gallery" className="group w-full overflow-hidden py-4">
        <div className="flex w-max items-center animate-griho-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-4 sm:gap-6 pr-4 sm:pr-6">
              {MOSAIC.map((m) => (
                <div key={m.src} className={`shrink-0 overflow-hidden bg-[#18181A] ${m.cls}`}>
                  <ArchitecturalImage src={m.src} alt={copy === 0 ? `${m.alt} by Faguans` : ''} className={`${IMG_FX} transition-transform duration-700 hover:scale-[1.05]`} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <WhyUsGrid />

      {/* Leadership — founder + vision + mission */}
      <section className={`${CONTAINER} pb-20 sm:pb-24`}>
        <SectionHeading eyebrow="Leadership" title="Led by design, built on good values" intro="Founded in 2017 by architectural designer Shamnaz, Faguans pairs creative direction with hands-on site delivery." />
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal variant="curtain" className="group relative aspect-[4/5] overflow-hidden bg-[#18181A]">
            <ArchitecturalImage src="/assets/profile/founder.jpg" alt={`${COMPANY_INFO.founderName}, ${COMPANY_INFO.founderTitle}`} className={`${IMG_FX} object-top ${HOVER_ZOOM}`} />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
            <p className="absolute top-5 left-5 text-sm text-white/90">{COMPANY_INFO.founderTitle}</p>
            <p className="absolute bottom-5 right-5 font-display text-xl sm:text-2xl font-semibold text-white">{COMPANY_INFO.founderName}</p>
          </Reveal>
          {[
            { label: 'Our Vision', text: COMPANY_INFO.vision },
            { label: 'Our Mission', text: COMPANY_INFO.mission },
          ].map((card, i) => (
            <Reveal key={card.label} variant="scale-fade" delay={0.08 * (i + 1)}>
              <div className="card-dark p-7 sm:p-8 h-full min-h-[280px] flex flex-col justify-between">
                <p className="text-sm sm:text-[15px] font-medium text-[#525252]">{card.label}</p>
                <p className="mt-10 font-display text-xl sm:text-2xl font-semibold text-[#1C1C1E] tracking-[-0.02em] leading-snug">
                  {card.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm sm:text-[15px] text-[#525252] max-w-2xl">
          {COMPANY_INFO.founderName} — {COMPANY_INFO.founderBio}
        </p>
      </section>

      {/* Service areas */}
      <section className="bg-[#E6E6E4] py-20 sm:py-24">
        <div className={CONTAINER}>
          <SectionHeading eyebrow="Where We Work" title="Serving Dubai, Sharjah and Ajman" intro="Residential and commercial projects managed from our head office in Al Qusais, Dubai." />
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 flex flex-col gap-4">
              {['Dubai', 'Sharjah', 'Ajman'].map((city) => (
                <div key={city} className="card-dark p-6 flex items-center justify-between">
                  <span className="font-display text-xl font-semibold text-[#1C1C1E]">{city}</span>
                  <span className="text-sm text-[#525252]">Residential &amp; Commercial</span>
                </div>
              ))}
              <div className="bg-[#1C1C1E] text-white p-6 mt-auto">
                <p className="text-sm text-white/75">Head Office</p>
                <p className="mt-1 font-medium">
                  {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
                </p>
              </div>
            </div>
            <div className="lg:col-span-8 min-h-[360px] bg-white">
              <iframe
                title="Faguans office location — Al Qusais, Dubai"
                src="https://www.google.com/maps?q=Al+Qusais,+Near+Al+Twar,+Dubai&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] border-0 grayscale"
              />
            </div>
          </div>
        </div>
      </section>
    </PageFade>
  );
}

/* ------------------------------------------------------------------ */
/* Blogs                                                               */
/* ------------------------------------------------------------------ */

/** Same footprint as BlogCard while posts load from the CMS */
export function BlogCardSkeleton() {
  return <div aria-hidden="true" className="w-full aspect-[4/4.6] bg-[#E6E6E4] animate-pulse" />;
}

export function BlogCard({ article }: { article: BlogArticle; onSelect?: (id: string) => void }) {
  return (
    <a
      href={`/blog/${article.id}`}
      className="group relative block w-full aspect-[4/4.6] overflow-hidden bg-[#18181A] text-left cursor-pointer"
    >
      <ArchitecturalImage src={article.image} alt={article.title} className={`${IMG_FX} ${article.imagePosition ?? 'object-center'} ${HOVER_ZOOM}`} />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40" />
      <span className="absolute top-5 left-5 px-3 py-1.5 text-xs font-medium tracking-wide text-white bg-white/15 backdrop-blur-xs">
        {article.category}
      </span>
      <ArrowChip light />
      <div className="absolute left-5 right-5 bottom-6">
        <time className="text-sm text-white/75">{article.date} · {article.readTime}</time>
        <h3 className="mt-2 font-display text-xl sm:text-[22px] font-semibold text-white leading-snug tracking-[-0.02em]">
          {article.title}
        </h3>
      </div>
    </a>
  );
}

export function BlogsPage({ nav, onSelectArticle }: { nav: NavProps; onSelectArticle: (id: string) => void }) {
  const posts = useBlogPosts();
  return (
    <PageFade>
      <PageHeader eyebrow="Our Blog" title="Interior Design & Fit-Out Blog" nav={nav} />
      <section className={`${CONTAINER} py-20 sm:py-24`}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts
            ? posts.map((article, i) => (
                <Reveal key={article.id} variant="curtain" delay={0.06 * (i % 3)}>
                  <BlogCard article={article} onSelect={onSelectArticle} />
                </Reveal>
              ))
            : [0, 1, 2].map((i) => <BlogCardSkeleton key={i} />)}
          {posts?.length === 0 && (
            <p className="md:col-span-2 lg:col-span-3 py-10 text-[15px] sm:text-base text-[#525252]">
              No articles published yet. Check back soon for guides and ideas from the Faguans team.
            </p>
          )}
        </div>
      </section>
    </PageFade>
  );
}


/* ------------------------------------------------------------------ */
/* 404                                                                 */
/* ------------------------------------------------------------------ */

export function NotFoundPage({ nav }: { nav: NavProps }) {
  return (
    <PageFade>
      <PageHeader eyebrow="404" title="This page could not be found" nav={nav} />
      <section className={`${CONTAINER} py-20 text-center`}>
        <p className="text-[15px] text-[#525252]">The link may be old or mistyped.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="/" className="griho-btn-dark inline-flex px-6 py-3.5 text-sm font-medium">Back to Home</a>
          <a href="/services" className="px-6 py-3.5 text-sm font-medium bg-[#E6E6E4] text-[#1C1C1E]">View Services</a>
        </div>
      </section>
    </PageFade>
  );
}
