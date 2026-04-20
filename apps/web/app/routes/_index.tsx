import type { JSX, SVGProps } from "react";

type Category = {
  name: string;
  emoji: string;
  itemsCount: number;
};

type StockStatus = "in" | "low" | "out";

type Product = {
  name: string;
  price: string;
  stock: StockStatus;
  emoji: string;
};

function SectionHeading({ title }: { title: string }): JSX.Element {
  return <h2 className="text-xl font-bold tracking-tight md:text-2xl">{title}</h2>;
}

function StockBadge({ stock }: { stock: StockStatus }): JSX.Element {
  const config: Record<
    StockStatus,
    { label: string; className: string }
  > = {
    in: { label: "In Stock", className: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/20" },
    low: { label: "Low Stock", className: "bg-amber-500/15 text-amber-200 ring-1 ring-amber-500/20" },
    out: { label: "Out of Stock", className: "bg-white/10 text-white/60 ring-1 ring-white/10" },
  };

  const { label, className } = config[stock];

  return (
    <span className={["inline-flex items-center rounded-full px-3 py-1 text-xs font-medium", className].join(" ")}>
      {label}
    </span>
  );
}

function HeartIcon(props: SVGProps<SVGSVGElement>): JSX.Element {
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
      <path d="M12 21s-7-4.5-9.5-8.7C.3 8.6 2.6 5.5 6 5.5c1.9 0 3.3 1 4 2 0.7-1 2.1-2 4-2 3.4 0 5.7 3.1 3.5 6.8C19 16.5 12 21 12 21Z" />
    </svg>
  );
}

function TrustBadge({ text }: { text: string }): JSX.Element {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10">
      {text}
    </span>
  );
}

export default function IndexRoute(): JSX.Element {
  const categories: Category[] = [
    { name: "Bakery", emoji: "🥐", itemsCount: 124 },
    { name: "Dairy", emoji: "🥛", itemsCount: 86 },
    { name: "Produce", emoji: "🥬", itemsCount: 203 },
    { name: "Meat", emoji: "🥩", itemsCount: 72 },
    { name: "Beverages", emoji: "🧃", itemsCount: 98 },
    { name: "Snacks", emoji: "🍫", itemsCount: 141 },
  ];

  const products: Product[] = [
    { name: "Organic Pasta Spaghetti", price: "£1.49", stock: "in", emoji: "🍝" },
    { name: "Free Range Eggs x12", price: "£3.29", stock: "in", emoji: "🥚" },
    { name: "Pancetta Cubes 150g", price: "£2.79", stock: "low", emoji: "🥓" },
    { name: "Pecorino Romano 200g", price: "£4.99", stock: "out", emoji: "🧀" },
  ];

  return (
    <main>
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.20),rgba(15,15,26,1)_60%)]" />
        <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col items-center justify-center px-4 py-16 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-indigo-400">
            AI-First Shopping Experience
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">
            Shop smarter.
            <br />
            Chat naturally.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Ask ShopMind anything. Find products, check recipes, manage your cart — all through a conversation.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-bold text-white shadow-[0_18px_60px_rgba(99,102,241,0.25)] transition hover:bg-indigo-400"
            >
              Start Chatting →
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-white/5 px-6 py-3 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-white/10"
            >
              Browse Products
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <TrustBadge text="✓ 10,000+ products" />
            <TrustBadge text="✓ Real-time stock" />
            <TrustBadge text="✓ AI-powered search" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading title="Shop by Category" />
          <p className="hidden text-sm text-white/50 md:block">Swipe on mobile • Explore on desktop</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories.map((c) => (
            <div
              key={c.name}
              className={[
                "rounded-2xl bg-[#1A1A2E] p-5 ring-1 ring-white/10 transition",
                "hover:-translate-y-0.5 hover:ring-indigo-500/40 hover:shadow-[0_30px_80px_rgba(99,102,241,0.14)]",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{c.emoji}</span>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10">
                  {c.itemsCount} items
                </span>
              </div>
              <p className="mt-4 text-base font-bold">{c.name}</p>
              <p className="mt-1 text-sm text-white/50">Curated essentials for your next shop.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading title="Featured Products" />
          <p className="hidden text-sm text-white/50 md:block">Hardcoded preview</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {products.map((p) => {
            const isOut = p.stock === "out";
            return (
              <div
                key={p.name}
                className={[
                  "group rounded-2xl bg-[#1A1A2E] p-4 ring-1 ring-white/10 transition",
                  "hover:-translate-y-0.5 hover:ring-indigo-500/40 hover:shadow-[0_30px_80px_rgba(99,102,241,0.14)]",
                ].join(" ")}
              >
                <div className="relative flex h-28 items-center justify-center rounded-2xl bg-[#12121d] ring-1 ring-white/10">
                  <span className="text-3xl">{p.emoji}</span>
                  <button
                    type="button"
                    aria-label="Add to wishlist"
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/70 ring-1 ring-white/10 transition hover:bg-white/10 hover:text-white"
                  >
                    <HeartIcon className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-4">
                  <p className="text-sm font-bold leading-snug">{p.name}</p>
                  <p className="mt-2 text-sm font-bold text-indigo-400">{p.price}</p>
                  <div className="mt-3">
                    <StockBadge stock={p.stock} />
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isOut}
                  className={[
                    "mt-4 inline-flex w-full items-center justify-center rounded-full px-4 py-2 text-sm font-bold transition",
                    isOut
                      ? "cursor-not-allowed bg-white/10 text-white/40"
                      : "bg-indigo-500 text-white hover:bg-indigo-400",
                  ].join(" ")}
                >
                  Add to Cart
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-3xl bg-[#1A1A2E] p-6 ring-1 ring-white/10 md:p-10">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-2xl font-bold tracking-tight md:text-3xl">Ask ShopMind anything</h3>
              <p className="mt-3 text-base leading-relaxed text-white/70">
                Type naturally. ShopMind understands context.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "I want to make pasta carbonara 🍝",
                  "What's on sale today?",
                  "Add eggs to my cart",
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className="rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-white/80 ring-1 ring-white/10 transition hover:bg-white/10"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-bold text-white shadow-[0_18px_60px_rgba(99,102,241,0.22)] transition hover:bg-indigo-400"
              >
                Try AI Chat →
              </button>
            </div>

            <div className="rounded-3xl bg-[#12121d] p-5 ring-1 ring-white/10">
              <div className="space-y-3">
                <div className="flex">
                  <div className="max-w-[85%] rounded-2xl bg-indigo-500/15 p-4 text-sm text-white/85 ring-1 ring-indigo-500/20">
                    Hi! Tell me what you’re cooking or craving — I’ll find the best matches.
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl bg-white/5 p-4 text-sm text-white/85 ring-1 ring-white/10">
                    I want to make pasta carbonara 🍝
                  </div>
                </div>
                <div className="flex">
                  <div className="max-w-[85%] rounded-2xl bg-indigo-500/15 p-4 text-sm text-white/85 ring-1 ring-indigo-500/20">
                    Great choice. I recommend:
                    <div className="mt-3 rounded-2xl bg-[#1A1A2E] p-4 ring-1 ring-white/10">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#12121d] ring-1 ring-white/10">
                          <span className="text-xl">🧀</span>
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold">Pecorino Romano 200g</p>
                          <p className="mt-1 text-sm font-bold text-indigo-400">£4.99</p>
                        </div>
                        <span className="ml-auto rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 ring-1 ring-emerald-500/20">
                          Recommended
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-white/50">
                <span>Mock chat preview</span>
                <span>Decorative only</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

