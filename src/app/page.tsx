"use client";
import { useState } from "react";
import { useReadContract } from "wagmi";
import { GLOBALBITE_ABI } from "@/lib/web3";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RatingForm from "@/components/RatingForm";
import RatingFeed from "@/components/RatingFeed";
import Footer from "@/components/Footer";

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  const { data: ratingCount } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: GLOBALBITE_ABI,
    functionName: "ratingCount",
  });

  const totalRatings = ratingCount ? Number(ratingCount) : 0;

  const handleNewRating = () => {
    setRefreshKey((k) => k + 1);
  };

  return (
    <main>
      <Navbar />
      <Hero totalRatings={totalRatings} />
      <RatingFeed refreshKey={refreshKey} />
      <RatingForm onSuccess={handleNewRating} />
      <Footer />
    </main>
  );
}
