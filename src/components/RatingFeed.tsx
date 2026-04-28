"use client";
import { useReadContract } from "wagmi";
import { GLOBALBITE_ABI } from "@/lib/web3";
import RatingCard from "./RatingCard";
import { useEffect } from "react";

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;

export default function RatingFeed({ refreshKey }: { refreshKey: number }) {
  const { data: ratings, refetch, isLoading } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: GLOBALBITE_ABI,
    functionName: "getRecentRatings",
    args: [BigInt(20)],
  });

  useEffect(() => {
    refetch();
  }, [refreshKey]);

  // Auto-refresh every 30s
  useEffect(() => {
    const interval = setInterval(refetch, 30_000);
    return () => clearInterval(interval);
  }, [refetch]);

  const hasRatings = ratings && ratings.length > 0;

  return (
    <section id="feed" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="font-mono text-xs text-ember uppercase tracking-widest mb-3">Live Feed</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream leading-tight">
              Recently Rated
            </h2>
          </div>
          <button
            onClick={() => refetch()}
            className="text-xs font-mono text-cream/30 hover:text-cream/60 transition-colors border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-sm"
          >
            ↻ Refresh
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-72 rounded-sm bg-white/[0.03] border border-white/[0.05] animate-pulse"
              />
            ))}
          </div>
        ) : !hasRatings ? (
          <div className="text-center py-24 border border-white/5 rounded-sm">
            <div className="text-5xl mb-4">🌍</div>
            <p className="font-display text-2xl text-cream/40 mb-2">No ratings yet</p>
            <p className="text-cream/30 text-sm font-body">Be the first to rate a dish from anywhere in the world</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {(ratings as any[]).map((rating, i) => (
              <RatingCard key={rating.id.toString()} rating={rating} index={i} />
            ))}
          </div>
        )}

        {/* Stats bar */}
        {hasRatings && (
          <StatsBar ratings={ratings as any[]} />
        )}
      </div>
    </section>
  );
}

function StatsBar({ ratings }: { ratings: any[] }) {
  // Count by origin country
  const countryCount: Record<string, number> = {};
  const avgScores: Record<string, { total: number; count: number }> = {};

  ratings.forEach((r) => {
    countryCount[r.originCountry] = (countryCount[r.originCountry] || 0) + 1;
    if (!avgScores[r.originCountry]) avgScores[r.originCountry] = { total: 0, count: 0 };
    avgScores[r.originCountry].total += r.score;
    avgScores[r.originCountry].count += 1;
  });

  const topCountries = Object.entries(countryCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="mt-12 border-t border-white/5 pt-8">
      <div className="font-mono text-xs text-cream/30 uppercase tracking-widest mb-4">Top Origins</div>
      <div className="flex flex-wrap gap-3">
        {topCountries.map(([country, count]) => {
          const avg = avgScores[country];
          const avgScore = (avg.total / avg.count).toFixed(1);
          return (
            <div
              key={country}
              className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.07] rounded-sm px-3 py-2"
            >
              <span className="text-sm">{ratings.find((r) => r.originCountry === country)?.originCountry ? "🌍" : ""}</span>
              <span className="text-sm font-body text-cream/60">{country}</span>
              <span className="font-mono text-xs text-saffron">{avgScore}★</span>
              <span className="font-mono text-xs text-cream/20">({count})</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
