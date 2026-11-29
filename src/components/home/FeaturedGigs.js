"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Heart, Sparkles, Star } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";

export default function FeaturedGigs() {
  const { gigs = [] } = useMarketplace() || {};
  const [favorites, setFavorites] = useState({});

  function toggleFavorite(id, e) {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="explore" className="py-16 sm:py-20 lg:py-24 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <span className="font-sans text-xs font-bold text-violet-600 tracking-wider uppercase bg-violet-50 px-3 py-1 rounded-full border border-violet-100">
              Hand-Picked Services
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Featured Gigs
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 max-w-xl">
              High-output services delivered by vetted professionals with guaranteed escrow protection.
            </p>
          </div>

          <Link
            href="/gigs"
            className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-violet-600 hover:text-violet-700 hover:underline transition self-start sm:self-auto"
          >
            <span>Explore All Gigs</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Gigs Grid or Clean Empty State */}
        {gigs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {gigs.slice(0, 6).map((gig) => {
              const isFav = favorites[gig.id];
              return (
                <div
                  key={gig.id}
                  className="group rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Gig Cover Image & Favorite Button */}
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      <img
                        src={gig.image || gig.cover || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80"}
                        alt={gig.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />

                      {/* Category Tag on Image */}
                      <span className="absolute top-3 left-3 rounded-full bg-slate-900/80 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white">
                        {gig.category}
                      </span>

                      {/* Save/Favorite Heart Icon */}
                      <button
                        type="button"
                        onClick={(e) => toggleFavorite(gig.id, e)}
                        aria-label="Save gig to favorites"
                        className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition shadow-sm cursor-pointer ${
                          isFav
                            ? "bg-rose-500 text-white"
                            : "bg-white/90 text-slate-600 hover:text-rose-500 hover:bg-white"
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? "fill-current" : ""}`} />
                      </button>
                    </div>

                    {/* Gig Body Content */}
                    <div className="p-5 space-y-3">
                      {/* Gig Title */}
                      <Link href={`/gigs/${gig.id}`}>
                        <h3 className="font-sans text-sm font-semibold text-slate-900 line-clamp-2 hover:text-violet-600 transition-colors leading-snug">
                          {gig.title}
                        </h3>
                      </Link>

                      {/* Rating & Review Count */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-600">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                        <span className="font-bold text-slate-900">{(gig.rating || 5.0).toFixed(1)}</span>
                        <span className="text-slate-400">({gig.reviewsCount || 0} reviews)</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Starting Price */}
                  <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <span className="font-sans text-xs text-slate-500">Starting at</span>
                    <div className="font-headline text-lg font-bold text-slate-900">
                      ${Number(gig.price || gig.startingPrice || 0).toLocaleString("en-US")}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-4 max-w-xl mx-auto shadow-2xs">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center border border-violet-100">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-lg font-bold text-slate-900">
              Marketplace Ready for First Listings
            </h3>
            <p className="font-sans text-sm text-slate-500">
              Are you a specialist? Create and publish your gig on GigMarket to reach verified clients worldwide.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/freelancer/gigs/new"
                className="px-5 py-2.5 rounded-xl bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700 transition shadow-sm"
              >
                Create a Gig
              </Link>
              <Link
                href="/register"
                className="px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 transition"
              >
                Join as Freelancer
              </Link>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
