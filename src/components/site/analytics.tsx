import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site-config";

const preferenceKey = "sve-analytics";
const preferenceEvent = "site:analytics-preference";
const measurementId = /^G-[A-Z0-9]+$/.test(siteConfig.analyticsId) ? siteConfig.analyticsId : "";
let script: HTMLScriptElement | undefined;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

function preference() {
  try {
    return localStorage.getItem(preferenceKey) === "allow";
  } catch {
    return false;
  }
}

function updatePreference(allow: boolean) {
  try {
    localStorage.setItem(preferenceKey, allow ? "allow" : "deny");
  } catch {
    return;
  }
  window.dispatchEvent(new Event(preferenceEvent));
}

export function AnalyticsPreferences() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    setAllowed(preference());
  }, []);
  if (!measurementId) return null;
  return (
    <div className="analytics-preferences">
      <h2>Analytics preferences</h2>
      <p>{allowed ? "Optional analytics are enabled." : "Optional analytics are disabled."}</p>
      <button
        type="button"
        className="button button-outline"
        onClick={() => {
          updatePreference(!allowed);
          setAllowed(preference());
        }}
      >
        {allowed ? "Disable analytics" : "Allow analytics"}
      </button>
    </div>
  );
}

export function SiteAnalytics() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    if (!measurementId) return;
    const analytics = window as Window as AnalyticsWindow;
    const location = window.location.origin + path;
    const properties = { page_location: location, page_referrer: "" };
    function send(event: string) {
      if (preference()) analytics.gtag?.("event", event, properties);
    }
    function configure() {
      const allowed = preference();
      analytics[`ga-disable-${measurementId}`] = !allowed;
      if (!allowed) return;
      if (!script) {
        analytics.dataLayer ??= [];
        analytics.gtag = function () {
          analytics.dataLayer?.push(arguments);
        };
        analytics.gtag("js", new Date());
        analytics.gtag("config", measurementId, {
          ...properties,
          send_page_view: false,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
        });
        script = document.createElement("script");
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
        document.head.append(script);
      }
      send("page_view");
      if (path.startsWith("/services/")) send("service_view");
    }

    function click(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const action = event.target.closest<HTMLElement>("[data-track]")?.dataset["track"];
      if (
        action &&
        ["whatsapp_click", "call_click", "gallery_filter", "gallery_open"].includes(action)
      )
        send(action);
    }
    const enquiry = () => send("enquiry_whatsapp_opened");
    const installed = () => send("pwa_installed");
    configure();
    window.addEventListener(preferenceEvent, configure);
    window.addEventListener("storage", configure);
    window.addEventListener("site:enquiry-opened", enquiry);
    window.addEventListener("site:pwa-installed", installed);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener(preferenceEvent, configure);
      window.removeEventListener("storage", configure);
      window.removeEventListener("site:enquiry-opened", enquiry);
      window.removeEventListener("site:pwa-installed", installed);
      document.removeEventListener("click", click);
    };
  }, [path]);
  return null;
}
