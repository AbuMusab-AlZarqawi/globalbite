"use client";
import { getFlagByName } from "@/lib/countries";

interface RatingData {
  id: bigint;
  rater: string;
  foodName: string;
  originCountry: string;
  raterCountry: string;
  score: number;
  imageUrl: string;
  description: string;
  timestamp: bigint;
  stake: bigint;
  active: boolean;
}

export default function RatingCard({ rating, index }: { rating: RatingData; index: number }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < rating.score);
  const timeAgo = getTimeAgo(Number(rating.timestamp));
  const originFlag = getFlagByName(rating.originCountry);
  const raterFlag = getFlagByName(rating.raterCountry);

  return (
    <div
      className="group relative bg-white/[0.03] border border-white/[0.07] rounded-sm overflow-hidden hover:border-saffron/30 transition-all duration-300 hover:-translate-y-1"
      style={{
        animationDelay: `${index * 80}ms`,
        opacity: 0,
        animation: `fadeUp 0.6s ease forwards ${index * 80}ms`,
      }}
    >
      {/* Food image */}
      <div className="relative h-48 overflow-hidden bg-white/5">
        {rating.imageUrl ? (
          <img
            src={rating.imageUrl}
            alt={rating.foodName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl opacity-30">
            🍽️
          </div>
        )}
        {/* Score badge */}
        <div className="absolute top-3 right-3 bg-ink/80 backdrop-blur-sm border border-saffron/40 rounded-sm px-2 py-1 flex items-center gap-1">
          <span className="text-saffron font-display font-bold text-lg leading-none">{rating.score}</span>
          <span className="text-saffron/60 text-xs">/5</span>
        </div>
        {/* Origin flag */}
        <div className="absolute top-3 left-3 bg-ink/70 backdrop-blur-sm rounded-sm px-2 py-1 text-sm">
          {originFlag}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display text-lg font-semibold text-cream leading-tight mb-1">
          {rating.foodName}
        </h3>

        <div className="flex items-center gap-2 text-xs text-cream/40 font-mono mb-3">
          <span>{originFlag} {rating.originCountry}</span>
          <span className="text-cream/20">·</span>
          <span>rated by {raterFlag} {rating.raterCountry}</span>
        </div>

        {/* Stars */}
        <div className="flex gap-0.5 mb-3">
          {stars.map((filled, i) => (
            <span key={i} className={`text-base ${filled ? "text-saffron" : "text-white/10"}`}>
              ★
            </span>
          ))}
        </div>

        {rating.description && (
          <p className="text-sm text-cream/50 font-body leading-relaxed line-clamp-2 mb-3">
            {rating.description}
          </p>
        )}

        <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-auto">
          <span className="text-xs font-mono text-cream/30">{timeAgo}</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-sage/60" />
            <span className="text-xs font-mono text-cream/30">
              {rating.rater.slice(0, 6)}…{rating.rater.slice(-4)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function getTimeAgo(timestamp: number): string {
  const now = Math.floor(Date.now() / 1000);
  const diff = now - timestamp;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}
