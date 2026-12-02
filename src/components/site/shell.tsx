import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Download, Menu, MessageCircle, Phone, CalendarDays, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { mainNavigation, services, siteConfig } from "@/data/site-config";
import { whatsappLink } from "@/lib/enquiry";
import { Brand } from "./brand";
import { WhatsApp } from "./primitives";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

export function SiteShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const subject = services.find(({ slug }) => path === `/services/${slug}`)?.title;
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header key={path} path={path} />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <a
        className="floating-contact"
        href={whatsappLink(subject)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-track="whatsapp_click"
      >
        <span className="floating-whatsapp-logo" aria-hidden="true" />
      </a>
      <nav className="mobile-contact" aria-label="Quick contact">
        <a href={siteConfig.phoneHref} data-track="call_click">
          <Phone aria-hidden="true" />
          Call Now
        </a>
        <a
          href={whatsappLink(subject)}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
        >
          <MessageCircle aria-hidden="true" />
          WhatsApp
        </a>
        <Link to="/contact">
          <CalendarDays aria-hidden="true" />
          Plan Event
        </Link>
      </nav>
    </>
  );
}

function Header({ path }: { path: string }) {
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const dropdown = useRef<HTMLDetailsElement>(null);
  const mobile = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      header.current?.style.setProperty(
        "--scroll-progress",
        String(total > 0 ? window.scrollY / total : 0),
      );
    }
    function onOutside(event: PointerEvent) {
      if (!dropdown.current?.contains(event.target as Node))
        dropdown.current?.removeAttribute("open");
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onOutside);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, []);

  const active = (href: string) => path === href || (href !== "/" && path.startsWith(href + "/"));
  const links = (small: boolean) =>
    mainNavigation.map(({ href, label }) =>
      href === "/services" ? (
        <details
          className="service-menu"
          key={href}
          ref={small ? undefined : dropdown}
          onKeyDown={(event) => {
            if (event.key === "Escape" && event.currentTarget.open) {
              event.stopPropagation();
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary className={active(href) ? "active-link" : undefined}>
            {label}
            <ChevronDown size={14} aria-hidden="true" />
          </summary>
          <div className="service-menu-links">
            <Link
              to="/services"
              onClick={
                small
                  ? () => mobile.current?.close()
                  : () => dropdown.current?.removeAttribute("open")
              }
            >
              All services
            </Link>
            {services.map((service) => (
              <Link
                to="/services/$slug"
                params={{ slug: service.slug }}
                key={service.slug}
                onClick={
                  small
                    ? () => mobile.current?.close()
                    : () => dropdown.current?.removeAttribute("open")
                }
              >
                {service.navLabel}
              </Link>
            ))}
          </div>
        </details>
      ) : (
        <Link
          className={active(href) ? "active-link" : undefined}
          key={href}
          to={href}
          aria-current={path === href ? "page" : undefined}
          onClick={small ? () => mobile.current?.close() : undefined}
        >
          {label}
        </Link>
      ),
    );

  return (
    <header
      ref={header}
      className={`site-header ${path === "/" && !scrolled ? "header-clear" : ""}`}
    >
      <div className="header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links(false)}
        </nav>
        <Link to="/contact" className="button button-gold header-cta">
          Plan Your Event
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          onClick={() => mobile.current?.showModal()}
        >
          <Menu aria-hidden="true" />
        </button>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
      <dialog className="mobile-menu" ref={mobile} aria-label="Menu">
        <div className="mobile-menu-head">
          <div onClick={() => mobile.current?.close()}>
            <Brand />
          </div>
          <button
            className="menu-toggle"
            type="button"
            autoFocus
            aria-label="Close navigation"
            onClick={() => mobile.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile navigation">{links(true)}</nav>
        <WhatsApp className="button button-gold" />
      </dialog>
    </header>
  );
}

function Footer() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [ios, setIos] = useState(false);
  useEffect(() => {
    function capture(event: Event) {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    }
    function installed() {
      setPrompt(null);
      setIos(false);
      window.dispatchEvent(new Event("site:pwa-installed"));
    }
    const appleMobile =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setIos(appleMobile && !(navigator as Navigator & { standalone?: boolean }).standalone);
    window.addEventListener("beforeinstallprompt", capture);
    window.addEventListener("appinstalled", installed);
    return () => {
      window.removeEventListener("beforeinstallprompt", capture);
      window.removeEventListener("appinstalled", installed);
    };
  }, []);

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-intro">
          <Brand />
          <p>{siteConfig.supportingTagline}</p>
          <p>
            Event design and decoration for weddings, family milestones and corporate gatherings.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          {mainNavigation.map(({ label, href }) => (
            <Link key={href} to={href}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h2>Services</h2>
          {services.map((service) => (
            <Link to="/services/$slug" params={{ slug: service.slug }} key={service.slug}>
              {service.navLabel}
            </Link>
          ))}
        </div>
        <div>
          <h2>Get in touch</h2>
          <a href={siteConfig.phoneHref} data-track="call_click">
            {siteConfig.phoneDisplay}
          </a>
          {siteConfig.address && <address>{siteConfig.address}</address>}
          {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>}
          {siteConfig.socialLinks.map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click"
          >
            WhatsApp
          </a>
          {prompt && (
            <button
              type="button"
              className="install-button"
              onClick={async () => {
                try {
                  await prompt.prompt();
                  await prompt.userChoice;
                } finally {
                  setPrompt(null);
                }
              }}
            >
              <Download size={16} /> Install website
            </button>
          )}
          {ios && (
            <details className="ios-install">
              <summary>Install on iPhone or iPad</summary>
              <p>In Safari, choose Share, then Add to Home Screen.</p>
            </details>
          )}
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <div>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-and-conditions">Terms and Conditions</Link>
        </div>
      </div>
    </footer>
  );
}
