"use client";
import { useEffect, useState } from "react";

const FOOD_WORDS = ["Ramen", "Tacos", "Jollof", "Pho", "Biryani", "Sushi", "Injera", "Shawarma", "Pierogi", "Rendang"];

export default function Hero({ totalRatings }: { totalRatings: number }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % FOOD_WORDS.length);
        setVisible(true);
      }, 300);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl animate-float"
          style={{ background: "radial-gradient(circle, #f4a025, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl animate-float"
          style={{ background: "radial-gradient(circle, #e85d2f, transparent 70%)", animationDelay: "3s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl"
          style={{ background: "radial-gradient(circle, #6b8f6e, transparent 70%)" }}
        />
      </div>

      {/* Marquee strip */}
      <div className="absolute top-20 left-0 right-0 overflow-hidden opacity-10 select-none pointer-events-none mt-4">
        <div className="flex gap-8 animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <span key={i} className="font-display text-6xl font-bold text-cream">
              {FOOD_WORDS.map((w) => `${w} · `).join("")}
            </span>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div
          className="inline-flex items-center gap-2 border border-saffron/30 rounded-full px-4 py-1.5 mb-8 text-saffron text-sm font-mono animate-fade-in"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
          Live on Arc Testnet · {totalRatings} dish{totalRatings !== 1 ? "es" : ""} rated
        </div>

        <h1 className="font-display text-6xl sm:text-8xl font-bold text-cream leading-none tracking-tight mb-4 animate-fade-up">
          The World
          <br />
          <span className="italic font-normal text-cream/40">tastes</span>{" "}
          <span
            className="text-saffron transition-all duration-300"
            style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(8px)", display: "inline-block" }}
          >
            {FOOD_WORDS[wordIndex]}
          </span>
        </h1>

        <p
          className="mt-6 text-lg text-cream/60 max-w-xl mx-auto font-body leading-relaxed animate-fade-up"
          style={{ animationDelay: "150ms" }}
        >
          Rate dishes from every corner of the world. Stake 1 USDC per rating —
          your opinion has skin in the game.
        </p>

        <div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{ animationDelay: "300ms" }}
        >
          <a
            href="#rate"
            className="bg-saffron text-ink font-body font-semibold px-8 py-3.5 rounded-sm hover:bg-saffron/90 transition-all active:scale-95 text-sm tracking-wide"
          >
            Rate a Dish → 1 USDC stake
          </a>
          <a
            href="#feed"
            className="border border-cream/20 text-cream/70 hover:text-cream hover:border-cream/40 font-body px-8 py-3.5 rounded-sm transition-all text-sm tracking-wide"
          >
            Browse Ratings
          </a>
        </div>

        {/* Stats row */}
        <div
          className="mt-16 flex items-center justify-center gap-12 animate-fade-in"
          style={{ animationDelay: "500ms" }}
        >
          {[
            { label: "Dishes Rated", value: totalRatings.toString() },
            { label: "Stake Per Rating", value: "1 USDC" },
            { label: "Chain", value: "Arc Testnet" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl font-bold text-cream">{stat.value}</div>
              <div className="text-xs text-cream/40 font-mono mt-1 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="text-xs font-mono text-cream uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-cream to-transparent" />
      </div>
    </section>
  );
}
