import type { Review } from "../types";
import { getAverageRating } from "../utils/movie";

type Props = {
  reviews: Review[];
};

// 별점 숫자 → 별 문자열 : 4 → "★★★★☆"
function toStars(rating: number): string {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

export default function ReviewList({ reviews }: Props) {
  return (
    <section id="review" className="mt-14">
      <h3 className="text-2xl font-bold">
        관객 리뷰{" "}
        <span className="text-lg text-amber-400">
          평균 {getAverageRating(reviews)}
        </span>
      </h3>

      {/* 모바일 1칸, md(768px) 이상 3칸 */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">{toStars(reviews[0].rating)}</p>
          <p className="mt-2">{reviews[0].comment}</p>
          <p className="mt-3 text-xs text-slate-500">{reviews[0].author}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">{toStars(reviews[1].rating)}</p>
          <p className="mt-2">{reviews[1].comment}</p>
          <p className="mt-3 text-xs text-slate-500">{reviews[1].author}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-amber-400">{toStars(reviews[2].rating)}</p>
          <p className="mt-2">{reviews[2].comment}</p>
          <p className="mt-3 text-xs text-slate-500">{reviews[2].author}</p>
        </div>
      </div>
    </section>
  );
}
