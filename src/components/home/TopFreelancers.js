"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";

export default function TopFreelancers() {
  const { freelancers = [] } = useMarketplace() || {};

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <span className="font-sans text-xs font-bold text-violet-600 tracking-wider uppercase bg-violet-50 px-3 py-1 rounded-full border border-violet-100">
              Vetted Specialists
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Top Freelancers
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 max-w-xl">
              Collaborate with enterprise-ready independent contractors rated by clients.
            </p>
          </div>

          <Link
            href="/gigs"
            className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-violet-600 hover:text-violet-700 hover:underline transition self-start sm:self-auto"
          >
            <span>Explore All Specialists</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Freelancers Grid or Clean Empty State */}
        {freelancers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {freelancers.slice(0, 4).map((f) => (
              <div
                key={f.id}
                className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={f.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                      alt={f.name}
                      className="h-14 w-14 rounded-full object-cover border-2 border-slate-100"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <h3 className="font-sans text-sm font-bold text-slate-900 truncate">
                          {f.name}
                        </h3>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      </div>
                      <p className="font-sans text-xs text-slate-500 line-clamp-1">
                        {f.headline || f.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-slate-900">{(f.rating || 5.0).toFixed(1)}</span>
                    <span className="text-slate-400">({f.reviewsCount || 0} reviews)</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">
                    ${f.hourlyRate || 50}/hr
                  </span>
                  <Link
                    href={`/freelancers/${f.id}`}
                    className="text-xs font-semibold text-violet-600 hover:underline"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/50 p-12 text-center space-y-4 max-w-xl mx-auto shadow-2xs">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-headline text-lg font-bold text-slate-900">
              Join Our Verified Talent Network
            </h3>
            <p className="font-sans text-sm text-slate-500">
              Freelancers can sign up today, showcase portfolio projects, and connect directly with businesses hiring across 8 official categories.
            </p>
            <div className="pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700 transition shadow-sm"
              >
                <span>Register as a Specialist</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
