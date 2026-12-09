import React from 'react';
import { Globe, Instagram, Mail } from 'lucide-react';
import { COMPANY_INFO, IMAGES } from '../data/grihoData';
import { FaguansLogo, AnimatedCornerArrow, WhatsAppIcon } from './Icons';
import { ParallaxImage, RollingText } from './MotionPrimitives';
import { Reveal } from './Reveal';
import { QuickContact } from './ContactActions';
import { FOOTER_GROUPS } from '../data/serviceTree';

interface CtaFooterProps {
  onNavigateHome: (scrollTo?: string) => void;
  onOpenContact: (defaultService?: string) => void;
}

export function CtaFooter({ onNavigateHome, onOpenContact }: CtaFooterProps) {
  return (
    <footer className="w-full bg-[#18181A]">
      {/* Final Architectural CTA Banner */}
      <div className="group relative w-full min-h-[420px] sm:min-h-[520px] flex items-center justify-center overflow-hidden">
        <ParallaxImage
          src={IMAGES.afterLiving}
          alt="Finished architectural interior by Faguans"
          yRange={['-8%', '8%']}
          scaleRange={[1.12, 1.12]}
          className="w-full h-full object-cover object-center grayscale-[28%] contrast-[1.05] transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />

        {/* Charcoal-obsidian atmospheric overlay blending into #18181A footer base */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#141416]/55 via-[#18181A]/65 to-[#18181A]"
        />

        <Reveal variant="mask-up" className="relative z-10 max-w-3xl mx-auto px-4 sm:px-8 text-center py-20">
          <h2 className="font-display text-white font-semibold tracking-[-0.03em] leading-[1.08] text-[clamp(2rem,4.4vw,3.5rem)] text-balance">
            Let&apos;s bring your vision to life
          </h2>

          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-xl mx-auto">
            Discuss your residential or commercial fit-out across Dubai, Sharjah, and Ajman with{' '}
            {COMPANY_INFO.tradingName}.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="group/btn griho-btn-light inline-flex items-center gap-3 px-6 py-3.5 sm:px-7 sm:py-4 text-sm font-medium cursor-pointer min-h-[44px]"
            >
              <RollingText text="Book Consultation" />
              <AnimatedCornerArrow className="relative z-10 w-4 h-4" />
            </button>
            <QuickContact tone="dark" />
          </div>
        </Reveal>
      </div>

      {/* Inset Crisp White Footer Card framed by #18181A */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 pb-10 sm:pb-14 -mt-6 relative z-20">
        <Reveal variant="scale-fade" className="bg-white p-7 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand & Office Info */}
            <div className="md:col-span-5">
              <a
                href="/"
                aria-label="Back to top"
                className="inline-block transition-opacity duration-150 hover:opacity-80"
              >
                <FaguansLogo variant="dark" showSubtitle />
              </a>

              <address className="not-italic mt-5 text-sm text-[#1C1C1E] leading-relaxed">
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
              </address>

              <div className="mt-5 flex flex-col gap-1 text-sm text-[#1C1C1E]">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:underline w-fit tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:underline w-fit"
                >
                  {COMPANY_INFO.email}
                </a>
                <span className="text-[#525252]">{COMPANY_INFO.website}</span>
              </div>
            </div>

            {/* Footer Link Columns */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#1C1C1E] mb-4">
                  Pages
                </h3>
                <ul className="space-y-3 text-sm text-[#525252]">
                  <li>
                    <a
                      href="/"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="/services"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      Services
                    </a>
                  </li>
                  <li>
                    <a
                      href="/#process"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      Our Process
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-[#1C1C1E] mb-4">
                  Explore
                </h3>
                <ul className="space-y-3 text-sm text-[#525252]">
                  <li>
                    <a
                      href="/works"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      Works
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="/contact" className="hover:text-[#1C1C1E] transition-colors">
                      Contact
                    </a>
                  </li>
                  <li>
                    <a
                      href="/#faq"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      FAQ&apos;s
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-[#1C1C1E] mb-4">
                  Connect
                </h3>
                <ul className="space-y-3 text-sm text-[#525252]">
                  <li>
                    <a
                      href="/#testimonials"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      Client Stories
                    </a>
                  </li>
                  <li>
                    <a
                      href="/#why-us"
                      className="hover:text-[#1C1C1E] transition-colors"
                    >
                      Why Faguans
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenContact('Commercial Fit Out & Renovation')}
                      className="hover:text-[#1C1C1E] transition-colors cursor-pointer text-left"
                    >
                      Commercial Quote
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenContact('Residential Fit Out & Renovation')}
                      className="hover:text-[#1C1C1E] transition-colors cursor-pointer text-left"
                    >
                      Book Site Visit
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Service and area pages: linked from every page (Plan B) */}
          <div className="mt-12 pt-10 border-t border-[#1C1C1E]/12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-sm font-semibold text-[#1C1C1E] mb-4">{group.title}</h3>
                <ul className="space-y-3 text-sm text-[#525252]">
                  {group.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="hover:text-[#1C1C1E] transition-colors">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Copyright & Social Row */}
          <div className="mt-14 pt-6 border-t border-[#1C1C1E]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-sm text-[#1C1C1E]">
                &copy; 2026 {COMPANY_INFO.legalName}. All rights reserved.
              </p>

              <div className="mt-4 flex items-center gap-2">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  aria-label="Email Faguans"
                  className="w-10 h-10 bg-[#F3F3F2] text-[#1C1C1E] inline-flex items-center justify-center hover:bg-[#1C1C1E] hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-150"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Faguans on WhatsApp"
                  className="w-10 h-10 bg-[#F3F3F2] text-[#1C1C1E] inline-flex items-center justify-center hover:bg-[#1C1C1E] hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-150"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  aria-label="Request consultation online"
                  className="w-10 h-10 bg-[#F3F3F2] text-[#1C1C1E] inline-flex items-center justify-center hover:bg-[#1C1C1E] hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-150 cursor-pointer"
                >
                  <Globe className="w-4 h-4" />
                </button>
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Faguans on Instagram ${COMPANY_INFO.instagramHandle}`}
                  className="w-10 h-10 bg-[#F3F3F2] text-[#1C1C1E] inline-flex items-center justify-center hover:bg-[#1C1C1E] hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-150"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            <p className="text-sm text-[#525252]">
              {COMPANY_INFO.serviceAreas} &middot; {COMPANY_INFO.instagramHandle} &middot; Since{' '}
              {COMPANY_INFO.establishedYear}
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
