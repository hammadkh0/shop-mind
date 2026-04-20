import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import "./styles/globals.css";

import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import type { JSX } from "react";

type LinksDescriptor = {
  rel: string;
  href: string;
  crossOrigin?: string;
};

export const links = (): LinksDescriptor[] => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="bg-[#0F0F1A] font-['Plus_Jakarta_Sans'] text-[#F9F9FB]">
        <Navbar />
        <div className="pt-16">
          {children}
          <Footer />
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App(): JSX.Element {
  return <Outlet />;
}

export function ErrorBoundary({ error }: { error: unknown }): JSX.Element {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-2xl font-bold">{message}</h1>
      <p className="mt-2 text-white/70">{details}</p>
      {stack && (
        <pre className="mt-6 w-full overflow-x-auto rounded-2xl bg-white/5 p-4 text-sm text-white/80 ring-1 ring-white/10">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
