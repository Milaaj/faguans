import React, { useState, useEffect } from 'react';
import { Check, Mail, Phone, MapPin } from 'lucide-react';
import {
  SERVICES_LIST,
  PROJECTS_LIST,
  COMPANY_INFO,
  PORTFOLIO_GALLERY,
  WORK,
  ServiceItem,
  ProjectItem,
  BlogArticle,
} from '../data/grihoData';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { AnimatedCornerArrow, WhatsAppIcon } from '../components/Icons';
import { RollingText } from '../components/MotionPrimitives';
import { Navbar } from '../components/Navbar';
import { Reveal } from '../components/Reveal';
import { FaqSection } from '../components/FaqSection';
import { ProcessScroller } from '../components/ProcessScroller';
import { QuickContact } from '../components/ContactActions';
import { BlogCard, BlogCardSkeleton, NotFoundPage } from './ListPages';
import { LexicalContent } from '../components/LexicalContent';
import { useBlogPost, useBlogPosts } from '../lib/useBlogPosts';
import { applyMeta, metaForArticle } from '../seo';
import {
  childrenOf,
  LocationItem,
  locationProjects,
  parentService,
  PROPERTY_TYPES,
  SERVICE_LABELS,
  SubService,
  subPath,
} from '../data/serviceTree';
import {
  ClientStrip,
  Crumb,
  CONTAINER,
  HOVER_ZOOM,
  IMG_FX,
  ImageHero,
  NavProps,
  PageFade,
  SectionHeading,
  WhyUsCompact,
} from './PageParts';

const FIELD =
  'w-full px-4 py-3.5 bg-[#EDEDEB] border border-transparent text-sm sm:text-[15px] text-[#1C1C1E] placeholder:text-[#525252]/70 focus:outline-none focus:border-[#1C1C1E] focus:bg-white transition-colors';
const LABEL = 'block text-sm font-medium text-[#1C1C1E] mb-2';

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#1C1C1E]">
          <Check className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DarkButton({ text, onClick, full = false }: { text: string; onClick: () => void; full?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group griho-btn-dark inline-flex items-center justify-center gap-3 px-6 py-4 text-sm font-medium cursor-pointer min-h-[48px] ${full ? 'w-full' : ''}`}
    >
      <RollingText text={text} />
      <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

interface ContactEstimatePageProps extends NavProps {
  defaultService?: string;
}

export function ContactEstimatePage({ defaultService, onNavigateHome, onNavigateContact }: ContactEstimatePageProps) {
  const nav = { onNavigateHome, onNavigateContact };
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService || '');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const phoneDigits = phone.replace(/\D/g, '');
    if (!name.trim()) return setError('Please enter your full name.');
    if (!emailValid) return setError('Please enter a valid email address.');
    if (phoneDigits.length > 0 && phoneDigits.length < 7)
      return setError('Please enter a valid UAE phone number or leave it blank.');
    setError('');
    setSubmitted(true);
  };

  const infoCards = [
    {
      icon: <Mail className="w-5 h-5" strokeWidth={1.6} />,
      title: 'Email Us Anytime',
      value: COMPANY_INFO.email,
      href: `mailto:${COMPANY_INFO.email}`,
      note: 'Questions or project ideas? Reach out and hear back within one business day.',
    },
    {
      icon: <Phone className="w-5 h-5" strokeWidth={1.6} />,
      title: 'Call Our Experts',
      value: COMPANY_INFO.phoneDisplay,
      href: COMPANY_INFO.phoneHref,
      note: 'Speak with our design and fit-out team about your villa, apartment or commercial space.',
    },
    {
      icon: <WhatsAppIcon className="w-5 h-5" />,
      title: 'Chat on WhatsApp',
      value: 'Message us instantly',
      href: COMPANY_INFO.whatsappHref,
      note: 'Send photos, floor plans or questions and get a quick reply from our team.',
    },
    {
      icon: <MapPin className="w-5 h-5" strokeWidth={1.6} />,
      title: 'Visit Our Office',
      value: `${COMPANY_INFO.addressLine1}, Dubai`,
      href: 'https://www.google.com/maps?q=Al+Qusais,+Near+Al+Twar,+Dubai',
      note: `Serving clients across ${COMPANY_INFO.serviceAreas}.`,
    },
  ];

  return (
    <PageFade>
      <div className={`${CONTAINER} pt-5 sm:pt-7`}>
        <Navbar onNavigateHome={nav.onNavigateHome} onOpenContact={nav.onNavigateContact} />
      </div>

      <section className={`${CONTAINER} py-14 sm:py-20`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 flex flex-col justify-between gap-12">
            <Reveal variant="mask-up">
              <p className="text-sm sm:text-[15px] font-medium text-[#1C1C1E]">Contact Us</p>
              <h1 className="mt-4 font-display text-[#1C1C1E] font-semibold tracking-[-0.035em] leading-[1.02] text-[clamp(2.6rem,5.6vw,5rem)] text-balance">
                Contact Our Interior Design Team in Dubai
              </h1>
              <p className="mt-5 text-[15px] sm:text-base text-[#525252] max-w-md">
                Prefer to talk now? Message us on WhatsApp or call our team directly.
              </p>
              <QuickContact className="mt-6" />
            </Reveal>
            <ClientStrip />
          </div>

          <div className="lg:col-span-7 bg-white p-7 sm:p-10">
            {submitted ? (
              <div className="py-6">
                <div className="w-12 h-12 bg-[#1C1C1E] text-white inline-flex items-center justify-center mb-5">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1C1E] tracking-[-0.02em]">
                  Consultation Requested
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[#525252] leading-relaxed max-w-lg">
                  Thank you, <span className="font-medium text-[#1C1C1E]">{name}</span>. Our team will reach out to{' '}
                  <span className="font-medium text-[#1C1C1E]">{email}</span> within one business day
                  {service ? <> about <span className="font-medium text-[#1C1C1E]">{service}</span></> : null}.
                </p>
                <div className="mt-8">
                  <DarkButton text="Return to Home" onClick={() => onNavigateHome()} />
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {error && (
                  <div role="alert" className="p-3.5 bg-[#F9ECEA] border border-[#B84135]/30 text-sm text-[#8F281D]">
                    {error}
                  </div>
                )}
                <div>
                  <label htmlFor="c-name" className={LABEL}>Full Name</label>
                  <input id="c-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name here" className={FIELD} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-email" className={LABEL}>Email</label>
                    <input id="c-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className={FIELD} />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className={LABEL}>Phone</label>
                    <input id="c-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+971 5X XXX XXXX" className={FIELD} />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-service" className={LABEL}>Service</label>
                  <select id="c-service" value={service} onChange={(e) => setService(e.target.value)} className={FIELD}>
                    <option value="">Select one...</option>
                    {SERVICES_LIST.map((item) => (
                      <option key={item.id} value={item.title}>{item.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-notes" className={LABEL}>Message</label>
                  <textarea id="c-notes" rows={6} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Describe your project — emirate, property type and approximate area" className={`${FIELD} resize-y`} />
                </div>
                <button type="submit" className="group griho-btn-dark w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-sm font-medium cursor-pointer min-h-[50px]">
                  <RollingText text="Submit Form" />
                </button>
                <p className="text-sm text-[#525252]">We&apos;ll reply within one business day.</p>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className={`${CONTAINER} pb-24 sm:pb-28`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoCards.map((card, i) => (
            <Reveal key={card.title} variant="scale-fade" delay={0.06 * i}>
              <a
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
                className="group card-dark p-6 sm:p-7 min-h-[300px] flex flex-col hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(20,20,22,0.08)] transition-all duration-300"
              >
                <span className="w-12 h-12 bg-[#1C1C1E] text-white inline-flex items-center justify-center">{card.icon}</span>
                <h2 className="mt-6 font-display text-xl sm:text-2xl font-semibold text-[#1C1C1E] tracking-[-0.02em]">{card.title}</h2>
                <p className="mt-auto pt-10 text-[15px] text-[#1C1C1E] group-hover:underline">{card.value}</p>
                <p className="mt-3 min-h-[3.25em] text-sm sm:text-[15px] text-[#525252] leading-relaxed">{card.note}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </PageFade>
  );
}

/* ------------------------------------------------------------------ */
/* Service detail                                                      */
/* ------------------------------------------------------------------ */

interface ServiceDetailPageProps extends NavProps {
  service: ServiceItem;
  onSelectService: (serviceId: string) => void;
}

export function ServiceDetailPage({ service, onNavigateHome, onNavigateContact }: ServiceDetailPageProps) {
  const children = childrenOf(service.id);
  return (
    <ServiceLayout
      nav={{ onNavigateHome, onNavigateContact }}
      image={service.image}
      heading={`${service.title} in Dubai`}
      crumbs={[{ label: 'Services', href: '/services' }, { label: SERVICE_LABELS[service.id] }]}
      summary={service.summary}
      body={[
        `Every ${service.shortLabel.toLowerCase()} project is led by our in-house designers and site team, from first survey to final handover, so design intent, materials and MEP coordination stay aligned across Dubai, Sharjah and Ajman.`,
      ]}
      deliverables={service.deliverables}
      timeline={service.timeline}
      budget={service.startingBudget}
      quoteService={service.title}
      related={
        children.length > 0 && (
          <ServiceCards
            eyebrow={SERVICE_LABELS[service.id]}
            title={`${SERVICE_LABELS[service.id]} services`}
            items={children.map((c) => ({ label: c.label, href: subPath(c), image: c.image, text: c.summary }))}
          />
        )
      }
    />
  );
}

export function SubServiceDetailPage({ sub, nav }: { sub: SubService; nav: NavProps }) {
  const parent = parentService(sub);
  const siblings = childrenOf(sub.parentId).filter((c) => c.id !== sub.id);
  return (
    <ServiceLayout
      nav={nav}
      image={sub.image}
      heading={`${sub.title} in Dubai`}
      crumbs={[
        { label: 'Services', href: '/services' },
        { label: SERVICE_LABELS[parent.id], href: `/services/${parent.id}` },
        { label: sub.label },
      ]}
      summary={sub.summary}
      body={sub.body}
      deliverables={sub.deliverables}
      quoteService={parent.title}
      related={
        <ServiceCards
          eyebrow={`More ${SERVICE_LABELS[parent.id]}`}
          title={`Related ${SERVICE_LABELS[parent.id].toLowerCase()} services`}
          items={[
            ...siblings.map((c) => ({ label: c.label, href: subPath(c), image: c.image, text: c.summary })),
            { label: SERVICE_LABELS[parent.id], href: `/services/${parent.id}`, image: parent.image, text: parent.summary },
          ]}
        />
      }
    />
  );
}

export function LocationPage({ location, nav }: { location: LocationItem; nav: NavProps }) {
  const projects = locationProjects(location);
  return (
    <ServiceLayout
      nav={nav}
      image={location.image}
      heading={`Interior Design & Fit-Out in ${location.name}`}
      crumbs={[{ label: location.name }]}
      summary={location.summary}
      body={location.body}
      deliverables={SERVICES_LIST.map((s) => s.title)}
      deliverablesHeading={`Services in ${location.name}`}
      quoteService=""
      related={
        <>
          <ServiceCards
            eyebrow={`Fit-out in ${location.name}`}
            title={`Spaces we fit out in ${location.name}`}
            items={PROPERTY_TYPES.map((c) => ({ label: c.label, href: subPath(c), image: c.image, text: c.summary }))}
          />
          {projects.length > 0 && (
            <ServiceCards
              eyebrow="Our Works"
              title={`Projects in ${location.name}`}
              items={projects.map((p) => ({ label: p.title, href: `/works/${p.id}`, image: p.image, text: p.overview }))}
            />
          )}
        </>
      }
      faq={false}
    />
  );
}

/** Card grid linking related pages, keyword label as anchor text */
function ServiceCards({ eyebrow, title, items }: { eyebrow: string; title: string; items: { label: string; href: string; image: string; text: string }[] }) {
  return (
    <section className={`${CONTAINER} pb-20 sm:pb-24`}>
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, i) => (
          <Reveal key={item.href} variant="curtain" delay={0.05 * (i % 3)}>
            <a href={item.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#18181A]">
                <ArchitecturalImage src={item.image} alt={item.label} className={`${IMG_FX} ${HOVER_ZOOM}`} />
              </div>
              <h3 className="mt-4 font-display text-lg sm:text-xl font-semibold text-[#1C1C1E] tracking-[-0.02em] group-hover:underline">
                {item.label}
              </h3>
              <p className="mt-1.5 text-sm sm:text-[15px] text-[#525252] leading-relaxed line-clamp-2">{item.text}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

interface ServiceLayoutProps {
  nav: NavProps;
  image: string;
  heading: string;
  crumbs: Crumb[];
  summary: string;
  body: string[];
  deliverables: string[];
  deliverablesHeading?: string;
  timeline?: string;
  budget?: string;
  /** Pre-selected service on the contact form ('' = none) */
  quoteService: string;
  related?: React.ReactNode;
  faq?: boolean;
}

function ServiceLayout({ nav, image, heading, crumbs, summary, body, deliverables, deliverablesHeading = "What's included", timeline, budget, quoteService, related, faq = true }: ServiceLayoutProps) {
  return (
    <PageFade>
      <ImageHero image={image} title={heading} nav={nav} crumbs={crumbs} />

      <section className={`${CONTAINER} py-20 sm:py-24`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-8 bg-[#1C1C1E] text-white p-7 sm:p-9 max-w-md">
            {timeline ? (
              <>
                <p className="text-sm text-white/75">Typical Timeline</p>
                <p className="mt-2 font-display text-[clamp(2.2rem,4vw,3.2rem)] font-semibold tracking-[-0.03em] leading-none tabular-nums">
                  {timeline}
                </p>
                <p className="mt-2 text-sm text-white/75">{budget}</p>
              </>
            ) : (
              <>
                <p className="text-sm text-white/75">Site visit &amp; quote</p>
                <p className="mt-2 font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] leading-tight">
                  Dubai, Sharjah &amp; Ajman
                </p>
              </>
            )}
            <button
              type="button"
              onClick={() => nav.onNavigateContact(quoteService || undefined)}
              className="group griho-btn-light mt-8 w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-sm font-medium cursor-pointer min-h-[48px]"
            >
              <RollingText text="Request a Quote" />
              <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
            </button>
            <QuickContact tone="dark" full className="mt-3" />
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal variant="mask-up">
              <h2 className="font-display text-[#1C1C1E] font-semibold tracking-[-0.03em] leading-[1.15] text-[clamp(1.7rem,3vw,2.6rem)] text-balance">
                {summary}
              </h2>
            </Reveal>
            {body.map((para) => (
              <p key={para} className="mt-6 text-[15px] sm:text-base text-[#525252] leading-relaxed">
                {para}
              </p>
            ))}

            <h3 className="mt-12 font-display text-xl font-semibold text-[#1C1C1E]">{deliverablesHeading}</h3>
            <div className="mt-5">
              <Checklist items={deliverables} />
            </div>

            <h3 className="mt-12 font-display text-xl font-semibold text-[#1C1C1E]">Why clients choose us</h3>
            <div className="mt-5">
              <WhyUsCompact />
            </div>

            <h3 className="mt-12 font-display text-xl font-semibold text-[#1C1C1E]">From site to finished space</h3>
            <div className="mt-5">
              <BeforeAfterSlider className="h-[300px] sm:h-[420px]" />
            </div>
          </div>
        </div>
      </section>

      {related}

      <ProcessScroller />

      {faq && <FaqSection onOpenContact={nav.onNavigateContact} />}
    </PageFade>
  );
}

/* ------------------------------------------------------------------ */
/* Project detail                                                      */
/* ------------------------------------------------------------------ */

interface ProjectDetailPageProps extends NavProps {
  project: ProjectItem;
  onSelectProject: (projectId: string) => void;
}

export function ProjectDetailPage({ project, onNavigateHome, onNavigateContact, onSelectProject }: ProjectDetailPageProps) {
  const nav = { onNavigateHome, onNavigateContact };
  const group = project.category.startsWith('Commercial') ? 'Commercial' : 'Residential';
  const gallery = PORTFOLIO_GALLERY.filter((g) => g.group === group && g.src !== project.image).slice(0, 2);
  const others = PROJECTS_LIST.filter((p) => p.id !== project.id).slice(0, 2);

  const specs = [
    { label: 'Project type', value: project.category },
    { label: 'Location', value: project.location },
    { label: 'Space size', value: project.areaSqFt },
    { label: 'Duration', value: project.duration },
  ];

  return (
    <PageFade>
      <ImageHero image={project.image} title={project.title} nav={nav} />

      <section className={`${CONTAINER} py-20 sm:py-24`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-8 card-dark p-6 sm:p-7 max-w-md">
            <dl className="divide-y divide-[#1C1C1E]/10">
              {specs.map((s) => (
                <div key={s.label} className="py-4 first:pt-0">
                  <dt className="text-sm text-[#525252]">{s.label}</dt>
                  <dd className="mt-1 font-display text-lg font-semibold text-[#1C1C1E] tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6">
              <DarkButton full text="Plan a Similar Project" onClick={() => onNavigateContact(project.category)} />
              <QuickContact tone="dark" full className="mt-3" />
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal variant="mask-up">
              <h2 className="font-display text-[#1C1C1E] font-semibold tracking-[-0.03em] leading-[1.15] text-[clamp(1.7rem,3vw,2.6rem)] text-balance">
                {project.subtitle}
              </h2>
            </Reveal>
            <p className="mt-6 text-[15px] sm:text-base text-[#525252] leading-relaxed">{project.overview}</p>

            <h3 className="mt-12 font-display text-xl font-semibold text-[#1C1C1E]">Our approach</h3>
            <div className="mt-5">
              <Checklist items={project.highlights} />
            </div>

            <div className="mt-12 flex flex-col gap-6">
              {gallery.map((g) => (
                <div key={g.src} className="group aspect-[636/520] overflow-hidden bg-[#18181A]">
                  <ArchitecturalImage src={g.src} alt={`${g.label} by Faguans`} className={`${IMG_FX} ${HOVER_ZOOM}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${CONTAINER} pb-20 sm:pb-24`}>
        <SectionHeading eyebrow="More Projects" title="Keep exploring our work" />
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map((p) => (
            <a key={p.id} href={`/works/${p.id}`} className="inline-block group relative h-[360px] overflow-hidden bg-[#18181A] text-left cursor-pointer">
              <ArchitecturalImage src={p.image} alt={p.title} className={`${IMG_FX} ${HOVER_ZOOM}`} />
              <div className="absolute left-4 right-4 bottom-4 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[280px] card-dark p-5">
                <h3 className="font-display text-lg font-semibold text-[#1C1C1E]">{p.title}</h3>
                <p className="mt-1 text-sm text-[#525252]">{p.location}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </PageFade>
  );
}

/* ------------------------------------------------------------------ */
/* Blog detail                                                         */
/* ------------------------------------------------------------------ */

interface BlogDetailPageProps extends NavProps {
  slug: string;
  onSelectArticle: (articleId: string) => void;
}

/** Loads the post (Milaaj CMS first, local fallback), then renders it — 404 if the slug doesn't exist */
export function BlogDetailPage({ slug, ...props }: BlogDetailPageProps) {
  const post = useBlogPost(slug);
  useEffect(() => {
    if (post) applyMeta(metaForArticle(post));
  }, [post]);

  if (post === null) return <NotFoundPage nav={{ onNavigateHome: props.onNavigateHome, onNavigateContact: props.onNavigateContact }} />;
  if (post === undefined)
    return (
      <PageFade>
        <div aria-busy="true" className="min-h-[560px] lg:min-h-[760px] bg-[#18181A] animate-pulse" />
      </PageFade>
    );
  return <BlogArticleView article={post} {...props} />;
}

function BlogArticleView({ article, onNavigateHome, onNavigateContact, onSelectArticle }: NavProps & { article: BlogArticle; onSelectArticle: (articleId: string) => void }) {
  const nav = { onNavigateHome, onNavigateContact };
  const posts = useBlogPosts();
  const related = posts?.filter((a) => a.id !== article.id).slice(0, 3);
  const midImage = WORK.officeWorkstations;
  const [first, ...rest] = article.paragraphs;
  const half = Math.ceil(rest.length / 2);

  return (
    <PageFade>
      <ImageHero
        image={article.image}
        title={article.title}
        nav={nav}
        aside={<time className="text-sm sm:text-[15px] text-white/90">{article.date} · {article.readTime}</time>}
      />

      <article className={`${CONTAINER} py-20 sm:py-24`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-8 card-dark p-5 flex items-center gap-4 max-w-sm">
            <span aria-hidden="true" className="w-12 h-12 bg-[#1C1C1E] text-white font-display text-lg font-semibold flex items-center justify-center shrink-0">
              F
            </span>
            <span>
              <span className="block text-[15px] font-medium text-[#1C1C1E]">Faguans Design Team</span>
              <span className="block text-sm text-[#525252]">{article.category}</span>
            </span>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6 text-[15px] sm:text-base text-[#1C1C1E] leading-[1.75] space-y-5">
            <p className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-snug">{article.excerpt}</p>
            {article.content ? (
              <LexicalContent content={article.content} />
            ) : (
              <>
                <p>{first}</p>
                {rest.slice(0, half).map((p, i) => <p key={`a${i}`}>{p}</p>)}
                <div className="!my-10 aspect-[636/520] overflow-hidden bg-[#18181A]">
                  <ArchitecturalImage src={midImage} alt="" className={IMG_FX} />
                </div>
                {rest.slice(half).map((p, i) => <p key={`b${i}`}>{p}</p>)}
              </>
            )}
            <div className="!mt-10 pt-8 border-t border-[#1C1C1E]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-[15px] text-[#525252]">Planning a residential or commercial fit-out in the UAE?</p>
              <DarkButton text="Book Consultation" onClick={() => onNavigateContact()} />
            </div>
          </div>
        </div>
      </article>

      {related?.length !== 0 && (
        <section className={`${CONTAINER} pb-20 sm:pb-24`}>
          <SectionHeading eyebrow="Journal" title="More from the journal" />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {related
              ? related.map((a) => <BlogCard key={a.id} article={a} onSelect={onSelectArticle} />)
              : [0, 1, 2].map((i) => <BlogCardSkeleton key={i} />)}
          </div>
        </section>
      )}
    </PageFade>
  );
}
