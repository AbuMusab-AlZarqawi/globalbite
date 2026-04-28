"use client";
import { useState } from "react";
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useReadContract } from "wagmi";
import { parseUnits } from "viem";
import { GLOBALBITE_ABI, ERC20_ABI } from "@/lib/web3";
import { COUNTRIES } from "@/lib/countries";
import { ConnectButton } from "@rainbow-me/rainbowkit";

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;
const USDC_ADDRESS = process.env.NEXT_PUBLIC_USDC_ADDRESS as `0x${string}`;
const STAKE_AMOUNT = parseUnits("1", 6); // 1 USDC

type Step = "idle" | "approving" | "approved" | "submitting" | "success" | "error";

export default function RatingForm({ onSuccess }: { onSuccess: () => void }) {
  const { address, isConnected } = useAccount();
  const [step, setStep] = useState<Step>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    foodName: "",
    originCountry: "",
    raterCountry: "",
    score: 5,
    imageUrl: "",
    description: "",
  });

  const { writeContractAsync } = useWriteContract();

  // Check current allowance
  const { data: allowance } = useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: "allowance",
    args: address ? [address, CONTRACT_ADDRESS] : undefined,
    query: { enabled: !!address },
  });

  const hasAllowance = allowance !== undefined && allowance >= STAKE_AMOUNT;

  const handleSubmit = async () => {
    if (!isConnected) return;
    setError("");

    try {
      // Step 1: Approve USDC if needed
      if (!hasAllowance) {
        setStep("approving");
        await writeContractAsync({
          address: USDC_ADDRESS,
          abi: ERC20_ABI,
          functionName: "approve",
          args: [CONTRACT_ADDRESS, STAKE_AMOUNT],
        });
      }

      setStep("approved");

      // Step 2: Submit rating
      setStep("submitting");
      await writeContractAsync({
        address: CONTRACT_ADDRESS,
        abi: GLOBALBITE_ABI,
        functionName: "submitRating",
        args: [
          form.foodName,
          form.originCountry,
          form.raterCountry,
          form.score,
          form.imageUrl,
          form.description,
        ],
      });

      setStep("success");
      setForm({ foodName: "", originCountry: "", raterCountry: "", score: 5, imageUrl: "", description: "" });
      setTimeout(() => {
        setStep("idle");
        onSuccess();
      }, 2500);
    } catch (err: any) {
      setError(err?.shortMessage || err?.message || "Transaction failed");
      setStep("error");
      setTimeout(() => setStep("idle"), 4000);
    }
  };

  const isLoading = step === "approving" || step === "submitting";
  const isValid =
    form.foodName.trim() &&
    form.originCountry &&
    form.raterCountry &&
    form.score >= 1 &&
    form.score <= 5;

  return (
    <section id="rate" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="font-mono text-xs text-saffron uppercase tracking-widest mb-3">Rate a Dish</div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream leading-tight">
            Your taste,<br />
            <span className="italic font-normal text-cream/40">on the record.</span>
          </h2>
          <p className="mt-4 text-cream/50 font-body text-sm leading-relaxed">
            Each rating requires a 1 USDC stake on Arc Testnet — keeping things honest.
            Get testnet USDC free at{" "}
            <a href="https://faucet.circle.com" target="_blank" className="text-saffron underline underline-offset-2">
              faucet.circle.com
            </a>
          </p>
        </div>

        {!isConnected ? (
          <div className="text-center py-16 border border-white/10 rounded-sm">
            <div className="text-4xl mb-4">🔌</div>
            <p className="text-cream/50 font-body mb-6">Connect your wallet to submit a rating</p>
            <ConnectButton />
          </div>
        ) : step === "success" ? (
          <div className="text-center py-16 border border-sage/30 rounded-sm bg-sage/5 animate-fade-in">
            <div className="text-5xl mb-4">✅</div>
            <p className="font-display text-2xl text-cream mb-2">Rating submitted!</p>
            <p className="text-cream/50 text-sm font-body">Your 1 USDC stake is locked on-chain</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Food Name */}
            <div>
              <label className="block text-xs font-mono text-cream/40 uppercase tracking-widest mb-2">
                Dish Name *
              </label>
              <input
                type="text"
                value={form.foodName}
                onChange={(e) => setForm((f) => ({ ...f, foodName: e.target.value }))}
                placeholder="e.g. Jollof Rice, Tonkotsu Ramen, Mole Negro…"
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-cream font-body text-sm placeholder-cream/20 focus:outline-none focus:border-saffron/50 transition-colors"
              />
            </div>

            {/* Countries */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-cream/40 uppercase tracking-widest mb-2">
                  Dish Origin *
                </label>
                <select
                  value={form.originCountry}
                  onChange={(e) => setForm((f) => ({ ...f, originCountry: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-cream font-body text-sm focus:outline-none focus:border-saffron/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-ink">Select country…</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.name} className="bg-ink">
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-cream/40 uppercase tracking-widest mb-2">
                  Your Country *
                </label>
                <select
                  value={form.raterCountry}
                  onChange={(e) => setForm((f) => ({ ...f, raterCountry: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-cream font-body text-sm focus:outline-none focus:border-saffron/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-ink">Where are you from?</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.name} className="bg-ink">
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Score */}
            <div>
              <label className="block text-xs font-mono text-cream/40 uppercase tracking-widest mb-3">
                Your Rating *
              </label>
              <div className="flex gap-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setForm((f) => ({ ...f, score: s }))}
                    className={`flex-1 py-3 rounded-sm border text-sm font-mono transition-all ${
                      form.score === s
                        ? "border-saffron bg-saffron/10 text-saffron"
                        : "border-white/10 text-cream/30 hover:border-white/25 hover:text-cream/60"
                    }`}
                  >
                    {"★".repeat(s)}
                  </button>
                ))}
              </div>
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-xs font-mono text-cream/40 uppercase tracking-widest mb-2">
                Photo URL <span className="text-cream/20 normal-case font-body tracking-normal">(optional)</span>
              </label>
              <input
                type="url"
                value={form.imageUrl}
                onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
                placeholder="https://… link to a photo of the dish"
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-cream font-body text-sm placeholder-cream/20 focus:outline-none focus:border-saffron/50 transition-colors"
              />
              {form.imageUrl && (
                <div className="mt-2 h-24 rounded-sm overflow-hidden border border-white/10">
                  <img
                    src={form.imageUrl}
                    alt="preview"
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target as HTMLImageElement).style.opacity = "0.2"}
                  />
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-mono text-cream/40 uppercase tracking-widest mb-2">
                Review <span className="text-cream/20 normal-case font-body tracking-normal">(optional)</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Describe the flavors, texture, where you tried it…"
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-cream font-body text-sm placeholder-cream/20 focus:outline-none focus:border-saffron/50 transition-colors resize-none"
              />
            </div>

            {/* Error */}
            {step === "error" && (
              <div className="bg-ember/10 border border-ember/30 rounded-sm px-4 py-3 text-ember text-sm font-mono">
                ⚠️ {error}
              </div>
            )}

            {/* Status indicator */}
            {isLoading && (
              <div className="flex items-center gap-3 text-saffron text-sm font-mono">
                <div className="w-4 h-4 border-2 border-saffron border-t-transparent rounded-full animate-spin" />
                {step === "approving" ? "Approving USDC spend…" : "Submitting rating on-chain…"}
              </div>
            )}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={!isValid || isLoading}
              className={`w-full py-4 rounded-sm font-body font-semibold text-sm tracking-wide transition-all ${
                isValid && !isLoading
                  ? "bg-saffron text-ink hover:bg-saffron/90 active:scale-[0.99]"
                  : "bg-white/5 text-cream/20 cursor-not-allowed"
              }`}
            >
              {isLoading
                ? "Processing…"
                : hasAllowance
                ? "Submit Rating (1 USDC stake)"
                : "Approve + Submit Rating (1 USDC stake)"}
            </button>

            <p className="text-center text-xs font-mono text-cream/20">
              2 transactions: Approve USDC → Submit Rating · Gas paid in USDC
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
