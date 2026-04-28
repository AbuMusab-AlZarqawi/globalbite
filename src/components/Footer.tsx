export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl">🍜</span>
          <span className="font-display font-bold text-cream/60">GlobalBite</span>
        </div>
        <div className="text-xs font-mono text-cream/20 text-center">
          Built on Arc Testnet · Powered by USDC · Onchain food culture
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-cream/20">
          <a
            href="https://testnet.arcscan.app"
            target="_blank"
            className="hover:text-cream/50 transition-colors"
          >
            Explorer ↗
          </a>
          <a
            href="https://faucet.circle.com"
            target="_blank"
            className="hover:text-cream/50 transition-colors"
          >
            Faucet ↗
          </a>
          <a
            href="https://docs.arc.network"
            target="_blank"
            className="hover:text-cream/50 transition-colors"
          >
            Arc Docs ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
