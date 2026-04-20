import type { JSX, SVGProps } from "react";
import { useMemo, useState } from "react";
import { Link } from "react-router";

type Mode = "ai" | "browse";

function SearchIcon(props: SVGProps<SVGSVGElement>): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
      <path d="M16 16l5 5" />
    </svg>
  );
}

function CartIcon(props: SVGProps<SVGSVGElement>): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 6h15l-2 9H7L6 6Z" />
      <path d="M6 6 5 3H2" />
      <path d="M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
      <path d="M18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    </svg>
  );
}

export function Navbar(): JSX.Element {
  const [mode, setMode] = useState<Mode>("ai");

  const modeLabel = useMemo(() => {
    return mode === "ai" ? "AI Mode" : "Browse Mode";
  }, [mode]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#0F0F1A]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-[20px] font-bold tracking-tight text-indigo-400">
            ShopMind
          </Link>
          <span className="hidden text-xs text-white/50 md:inline">{modeLabel}</span>
        </div>

        <div className="flex items-center justify-center">
          <div className="flex rounded-full bg-white/5 p-1 ring-1 ring-white/10">
            <button
              type="button"
              onClick={() => setMode("ai")}
              className={[
                "rounded-full px-4 py-2 text-xs font-medium tracking-wide",
                "transition",
                mode === "ai"
                  ? "bg-indigo-500 text-white shadow-[inset_0_0_10px_rgba(99,102,241,0.5)]"
                  : "text-white/70 hover:text-white",
              ].join(" ")}
            >
              ✦ AI Mode
            </button>
            <button
              type="button"
              onClick={() => setMode("browse")}
              className={[
                "rounded-full px-4 py-2 text-xs font-medium tracking-wide",
                "transition",
                mode === "browse"
                  ? "bg-indigo-500 text-white shadow-[inset_0_0_10px_rgba(99,102,241,0.5)]"
                  : "text-white/70 hover:text-white",
              ].join(" ")}
            >
              ⊞ Browse Mode
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
          >
            <SearchIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
          >
            <CartIcon className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1 text-[11px] font-bold text-white">
              3
            </span>
          </button>

          <button
            type="button"
            aria-label="User menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white ring-1 ring-white/10"
          >
            JD
          </button>
        </div>
      </div>
    </header>
  );
}

