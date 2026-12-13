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
        {reviews.length > 0 && (
          <span className="text-lg text-amber-400">
            평균 {getAverageRating(reviews)} ({reviews.length}개)
          </span>
        )}
      </h3>

      {/* 리뷰가 없을 때 */}
      {reviews.length === 0 && (
        <p className="mt-4 text-slate-400">아직 리뷰가 없습니다.</p>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-xl bg-slate-800 p-4">
            <p className="text-amber-400">{toStars(review.rating)}</p>
            <p className="mt-2">{review.comment}</p>
            <p className="mt-3 text-xs text-slate-500">{review.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
