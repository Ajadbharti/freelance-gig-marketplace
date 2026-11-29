"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Clock, Heart, Star, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useMarketplace } from "@/context/MarketplaceContext";
import { useToast } from "@/components/ui/ToastProvider";
import SafeImage from "@/components/ui/SafeImage";
import { formatPrice } from "@/lib/utils";

export default function GigCard({ gig }) {
  const router = useRouter();
  const { user } = useAuth();
  const { getFreelancer, getGigRating } = useMarketplace();
  const { isSaved, toggle } = useFavorites();
  const { showToast } = useToast();

  const freelancer = getFreelancer(gig.freelancerId);
  const ratingData = getGigRating(gig.id);
  const avgRating = ratingData.average || gig.rating || 5.0;
  const reviewCount = ratingData.count || gig.reviewsCount || 0;
  const saved = isSaved(gig.id);

  async function handleSave(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showToast("Please log in to save services.", "info");
      router.push("/login");
      return;
    }
    const result = await toggle(gig.id);
    if (result.ok) {
      showToast(result.saved ? "Saved service to your vault." : "Removed service from vault.");
    }
  }

  const tier = (gig.tier || freelancer?.tier || "TOP RATED").toUpperCase();

  const tierBadgeStyle =
    tier === "PRO VERIFIED"
      ? "bg-violet-600 text-white"
      : tier === "RISING TALENT"
      ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
      : "bg-amber-50 text-amber-700 border border-amber-200";

  const deliveryText =
    gig.deliveryBadge ||
    (gig.deliveryDays === 1 ? "24h Express" : `${gig.deliveryDays}-day delivery`);

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-xs hover:shadow-xl hover:shadow-violet-500/5 hover:border-violet-300/80 transition-all duration-200">
      {/* Top Image Box */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        {/* Tier Badge Top Left */}
        <div className={`absolute left-3 top-3 z-10 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide shadow-xs ${tierBadgeStyle}`}>
          {tier}
        </div>

        {/* Heart Top Right */}
        <button
          type="button"
          onClick={handleSave}
          aria-label={saved ? "Remove from saved" : "Save service"}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-xs text-slate-700 shadow-md hover:bg-white hover:scale-105 transition cursor-pointer"
        >
          <Heart className={`h-4 w-4 ${saved ? "fill-rose-500 text-rose-500" : "text-slate-600 hover:text-rose-500"}`} />
        </button>

        {/* Main Image */}
        <Link href={`/gigs/${gig.id}`} className="block h-full w-full">
          <SafeImage
            src={gig.image}
            alt={gig.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Delivery Badge at Bottom Left */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-medium shadow-xs">
          <Clock className="h-3 w-3 text-violet-300" />
          <span>{deliveryText}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Author & Rating Row */}
        <div className="flex items-center justify-between gap-2">
          <Link
            href={freelancer?.id ? `/freelancers/${freelancer.id}` : "/freelancers"}
            className="flex items-center gap-2 group/author min-w-0"
          >
            <div className="h-7 w-7 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-violet-50">
              {freelancer?.avatar ? (
                <SafeImage
                  src={freelancer.avatar}
                  alt={freelancer?.name || "Specialist"}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-bold text-[10px] text-violet-700">
                  {freelancer?.initials || (freelancer?.name ? freelancer.name.slice(0, 2).toUpperCase() : "SP")}
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 min-w-0">
              <span className="truncate text-xs font-bold text-slate-800 group-hover/author:text-violet-600 transition">
                {freelancer?.name || "Specialist"}
              </span>
              {freelancer?.verified && (
                <CheckCircle2 className="h-3.5 w-3.5 text-violet-600 shrink-0" />
              )}
            </div>
          </Link>

          {reviewCount > 0 ? (
            <div className="flex items-center gap-1 text-xs font-semibold shrink-0">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span className="text-slate-800">{Number(avgRating).toFixed(1)}</span>
              <span className="font-normal text-slate-400">({reviewCount})</span>
            </div>
          ) : (
            <span className="text-[11px] font-semibold text-slate-400 shrink-0">
              New Service
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/gigs/${gig.id}`} className="mt-3 block">
          <h3 className="line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-violet-600 transition leading-snug">
            {gig.title}
          </h3>
        </Link>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {(gig.skills?.slice(0, 3) || gig.tags?.slice(0, 3) || []).map((s) => (
            <span
              key={s}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200/60"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Footer: Price + View Button */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3.5 mt-4">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              Starting at
            </p>
            <p className="text-lg font-bold text-slate-900">
              {formatPrice(gig.price)}
            </p>
          </div>
          <Link
            href={`/gigs/${gig.id}`}
            className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold text-xs rounded-xl shadow-xs transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
