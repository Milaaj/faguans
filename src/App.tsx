import React, { useState, useEffect, useCallback } from 'react';
import { AppRoute, legacyHashToPath, parsePath } from './routes';
import { applyMeta, metaFor } from './seo';
import { MotionConfig } from 'motion/react';
import { SERVICES_LIST, PROJECTS_LIST } from './data/grihoData';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { StrategySection } from './components/StrategySection';
import { ProjectsSection } from './components/ProjectsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyUsSection } from './components/WhyUsSection';
import { FaqSection } from './components/FaqSection';
import { BlogSection } from './components/BlogSection';
import { CtaFooter } from './components/CtaFooter';
import { FloatingContact } from './components/ContactActions';
import {
  ContactEstimatePage,
  ServiceDetailPage,
  ProjectDetailPage,
  BlogDetailPage,
  SubServiceDetailPage,
  LocationPage,
} from './pages/DetailPages';
import { findLocation, findSub } from './data/serviceTree';
import { PropertyTypesSection } from './components/PropertyTypesSection';
import { AboutPage, ServicesPage, WorksPage, BlogsPage, NotFoundPage } from './pages/ListPages';

/** Scroll to a home-page section ("#faq") or the top after a route change */
function scrollAfterNavigate(hash: string) {
  requestAnimationFrame(() =>
    setTimeout(() => {
      const el = hash ? document.querySelector(hash) : null;
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0 });
    }, 60)
  );
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parsePath(window.location.pathname));

  // Single navigation entry point: real URL in the address bar, no reload
  const navigate = useCallback((href: string, state?: AppRoute) => {
    const url = new URL(href, window.location.origin);
    if (url.pathname + url.hash !== window.location.pathname + window.location.hash) {
      window.history.pushState(null, '', url.pathname + url.hash);
    }
    setRoute(state ?? parsePath(url.pathname));
    scrollAfterNavigate(url.hash);
  }, []);

  useEffect(() => {
    // Old #/about style links → real URL
    const legacy = legacyHashToPath(window.location.hash);
    if (legacy) {
      window.history.replaceState(null, '', legacy);
      setRoute(parsePath(legacy));
    } else if (window.location.hash) {
      scrollAfterNavigate(window.location.hash);
    }

    const onPop = () => setRoute(parsePath(window.location.pathname));
    // Plain <a href="/about"> anywhere in the app navigates client-side
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest('a');
      const href = a?.getAttribute('href');
      if (!a || !href || !href.startsWith('/') || a.target === '_blank' || a.hasAttribute('download')) return;
      e.preventDefault();
      navigate(href);
    };
    window.addEventListener('popstate', onPop);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
  }, [navigate]);

  // Per-page <title>, description, canonical, Open Graph
  useEffect(() => {
    applyMeta(metaFor(route));
  }, [route]);

  const navigateHome = useCallback((scrollTo?: string) => navigate(`/${scrollTo ?? ''}`), [navigate]);
  const navigateContact = useCallback(
    (defaultService?: string) => navigate('/contact', { view: 'contact', defaultService }),
    [navigate]
  );
  const navigateService = useCallback((id: string) => navigate(`/services/${id}`), [navigate]);
  const navigateProject = useCallback((id: string) => navigate(`/works/${id}`), [navigate]);
  const navigateBlog = useCallback((id: string) => navigate(`/blog/${id}`), [navigate]);

  const nav = { onNavigateHome: navigateHome, onNavigateContact: navigateContact };

  const activeService =
    route.view === 'service' ? SERVICES_LIST.find((s) => s.id === route.serviceId) ?? null : null;
  const activeProject =
    route.view === 'project' ? PROJECTS_LIST.find((p) => p.id === route.projectId) ?? null : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F3F3F2] text-[#1C1C1E]">
        <main className="flex-1">
          {route.view === 'home' && (
            <>
              <Hero
                onNavigateHome={navigateHome}
                onOpenContact={navigateContact}
                onSelectService={navigateService}
              />
              <AboutSection />
              <ServicesSection
                onSelectService={(service) => navigateService(service.id)}
              />
              <PropertyTypesSection />
              <StrategySection />
              <ProjectsSection
                onSelectProject={(project) => navigateProject(project.id)}
              />
              <PortfolioSection />
              <TestimonialsSection />
              <WhyUsSection />
              <FaqSection onOpenContact={navigateContact} />
              <BlogSection
                onSelectArticle={(article) => navigateBlog(article.id)}
              />
            </>
          )}

          {route.view === 'about' && <AboutPage nav={nav} />}
          {route.view === 'services' && <ServicesPage nav={nav} onSelectService={navigateService} />}
          {route.view === 'works' && <WorksPage nav={nav} onSelectProject={navigateProject} />}
          {route.view === 'blogs' && <BlogsPage nav={nav} onSelectArticle={navigateBlog} />}
          {route.view === 'notFound' && <NotFoundPage nav={nav} />}

          {route.view === 'contact' && (
            <ContactEstimatePage
              defaultService={route.defaultService}
              onNavigateHome={navigateHome}
              onNavigateContact={navigateContact}
            />
          )}

          {activeService && (
            <ServiceDetailPage
              service={activeService}
              onNavigateHome={navigateHome}
              onNavigateContact={navigateContact}
              onSelectService={navigateService}
            />
          )}

          {route.view === 'subService' && findSub(route.subId) && (
            <SubServiceDetailPage key={route.subId} sub={findSub(route.subId)!} nav={nav} />
          )}

          {route.view === 'location' && findLocation(route.locationId) && (
            <LocationPage key={route.locationId} location={findLocation(route.locationId)!} nav={nav} />
          )}

          {activeProject && (
            <ProjectDetailPage
              project={activeProject}
              onNavigateHome={navigateHome}
              onNavigateContact={navigateContact}
              onSelectProject={navigateProject}
            />
          )}

          {route.view === 'blog' && (
            <BlogDetailPage
              key={route.articleId}
              slug={route.articleId}
              onNavigateHome={navigateHome}
              onNavigateContact={navigateContact}
              onSelectArticle={navigateBlog}
            />
          )}
        </main>

        <CtaFooter
          onNavigateHome={navigateHome}
          onOpenContact={navigateContact}
        />
        <FloatingContact />
      </div>
    </MotionConfig>
  );
}
