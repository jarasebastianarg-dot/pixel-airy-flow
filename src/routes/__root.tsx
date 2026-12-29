import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { LanguageProvider, pageLang } from "../i18n/LanguageContext";
import { listenForContactClicks } from "../lib/analytics";
import { themeScript } from "../lib/theme";
import { ErrorPage, NotFoundPage } from "../pages/error";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Defaults for pages without their own head (each route sets its own title, canonical and social tags)
      { title: "Freelance Brand & Shopify Designer | Sebastián Jara" },
      {
        name: "description",
        content:
          "I design your brand identity and packaging, and build the Shopify store or landing page that sells it. One person from logo to launch. Remote, EN and ES.",
      },
      { name: "author", content: "Sebastián Jara" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "preload",
        href: "/fonts/geist-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
    scripts: [
      // Applies a saved light theme and starts the first screen before the first paint, so the page does not flash
      { children: themeScript },
      {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=G-NHX7CSFHDW",
      },
      {
        children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-NHX7CSFHDW');`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorPage,
});

function RootShell({ children }: { children: ReactNode }) {
  const lang = useRouterState({ select: pageLang });
  return (
    <html lang={lang} suppressHydrationWarning className="w-full [overflow-x:clip]">
      <head>
        <HeadContent />
      </head>
      <body className="w-full [overflow-x:clip]">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  // GA4: count clicks on email, LinkedIn and "copy email" as contact intent
  useEffect(() => listenForContactClicks(), []);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
