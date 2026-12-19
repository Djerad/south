"use client";

import { Star, StarHalf } from "@phosphor-icons/react/dist/ssr";
import { getReviewsForProduct, averageRating } from "@/data/reviews";
import { formatDate } from "@/data/today";

function Stars({ rating, size = 15 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5 text-orange" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = rating >= i + 1;
        const half = !filled && rating > i && rating < i + 1;
        return half ? (
          <StarHalf key={i} size={size} weight="fill" />
        ) : (
          <Star key={i} size={size} weight={filled ? "fill" : "regular"} className={filled ? "" : "text-line"} />
        );
      })}
    </div>
  );
}

export function Reviews({ productId, kind }: { productId: string; kind: "car" | "part" | "cosmetic" | "other" }) {
  const reviews = getReviewsForProduct(productId, kind);
  const avg = averageRating(reviews);
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  return (
    <div>
      <h2 className="ds-heading text-[20px] lg:text-[24px] text-ink mb-4">Buyer reviews</h2>
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 border border-line p-5 mb-6">
        <div className="flex flex-col items-center justify-center sm:border-r sm:border-line sm:pr-10 shrink-0">
          <p className="text-[40px] font-extrabold text-ink leading-none tabular-nums">{avg.toFixed(1)}</p>
          <Stars rating={avg} size={16} />
          <p className="text-muted text-[13px] mt-1">{reviews.length} reviews</p>
        </div>
        <div className="flex-1 flex flex-col gap-1.5 justify-center">
          {distribution.map((d) => (
            <div key={d.star} className="flex items-center gap-2 text-[13px]">
              <span className="w-10 text-muted shrink-0">{d.star} star</span>
              <div className="flex-1 h-1.5 bg-line">
                <div
                  className="h-full bg-orange"
                  style={{ width: reviews.length ? `${(d.count / reviews.length) * 100}%` : "0%" }}
                />
              </div>
              <span className="w-6 text-muted text-right shrink-0">{d.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="divide-y divide-line border-t border-line">
        {reviews.map((r) => (
          <div key={r.id} className="py-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 bg-ink text-white font-bold text-[13px] flex items-center justify-center shrink-0">
                  {r.name.slice(0, 1)}
                </span>
                <div>
                  <p className="font-bold text-ink text-[14px] flex items-center gap-1.5">
                    {r.name}
                    <span className={`fi fi-${r.iso2} w-4 h-3 shrink-0`} aria-hidden />
                    <span className="text-muted font-normal">{r.country}</span>
                  </p>
                  <Stars rating={r.rating} />
                </div>
              </div>
              <span className="text-muted text-[13px] shrink-0">{formatDate(r.offsetDays)}</span>
            </div>
            <p className="font-bold text-ink text-[15px] mb-1">{r.title}</p>
            <p className="text-[14px] text-muted leading-relaxed">{r.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
