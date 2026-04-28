"use client";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🍜</span>
          <span
            className="font-display text-xl font-bold text-cream tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            GlobalBite
          </span>
          <span className="hidden sm:block text-xs font-mono text-saffron/70 border border-saffron/30 rounded px-2 py-0.5 ml-1">
            Arc Testnet
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#rate"
            className="hidden sm:block text-sm text-cream/60 hover:text-cream transition-colors font-body"
          >
            Rate a Dish
          </a>
          <a
            href="#feed"
            className="hidden sm:block text-sm text-cream/60 hover:text-cream transition-colors font-body"
          >
            Feed
          </a>
          <ConnectButton
            accountStatus="avatar"
            chainStatus="icon"
            showBalance={false}
          />
        </div>
      </div>
    </nav>
  );
}
