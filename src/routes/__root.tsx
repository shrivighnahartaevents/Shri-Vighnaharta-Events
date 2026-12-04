import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import logo from "@/assets/logo main.png";
import { SiteShell } from "@/components/site/shell";
import { SiteAnalytics } from "@/components/site/analytics";
import { JsonLd } from "@/components/site/primitives";
import { businessSchema, pageHead } from "@/lib/seo";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <section className="wrap section not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>Let’s get you back to the celebration.</p>
      <Link to="/" className="button button-primary">
        Back to Home
      </Link>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#500e20" },
      ...pageHead(
        "Page not found",
        "Find event design and decoration services.",
        "/",
        undefined,
        false,
      ).meta.filter(({ name }) => name !== "robots"),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: logo, type: "image/png" },
      { rel: "apple-touch-icon", href: "/icons/icon-192.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (location.pathname === "/" && performance.getEntriesByType("navigation")[0]?.type === "reload") {
              history.scrollRestoration = "manual";
              if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
            }`,
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    let current = true;
    async function savePublicPage() {
      const registration = await navigator.serviceWorker.ready;
      if (!current) return;
      const assets = performance
        .getEntriesByType("resource")
        .map(({ name }) => name)
        .filter((name) => name.startsWith(window.location.origin + "/assets/"));
      registration.active?.postMessage({
        type: "SAVE_PUBLIC_PAGE",
        path,
        assets: [...new Set(assets)].slice(-20),
      });
    }
    const frame = window.requestAnimationFrame(() => {
      void savePublicPage();
    });
    return () => {
      current = false;
      window.cancelAnimationFrame(frame);
    };
  }, [path]);

  return (
    <QueryClientProvider client={queryClient}>
      <SiteAnalytics />
      <JsonLd data={businessSchema} />
      <SiteShell>
        <Outlet />
      </SiteShell>
    </QueryClientProvider>
  );
}
