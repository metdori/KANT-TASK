import type { Movie } from "../types";
import { formatRuntime, getAverageRating } from "../utils/movie";

type Props = {
  movie: Movie; // 영화 한 편
  isFavorite: boolean; // 찜했는지 여부
  onSelect: (id: number) => void; // 카드 클릭 시 부모(App)에게 알릴 함수
  onToggleFavorite: (id: number) => void; // 하트 클릭 시 부모에게 알릴 함수
};

export default function MovieCard({
  movie,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: Props) {
  return (
    // 카드 전체 클릭 → 상세 화면
    <article
      onClick={() => onSelect(movie.id)}
      className="cursor-pointer overflow-hidden rounded-xl bg-slate-800 transition hover:ring-2 hover:ring-amber-400"
    >
      <img
        src={movie.poster}
        alt={movie.title}
        className="aspect-2/3 w-full object-cover"
      />

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <p className="font-bold">{movie.title}</p>

          {/* 하트 버튼 : 클릭이 바깥 article 로 퍼지지 않게 막기 */}
          <button
            onClick={(e) => {
              e.stopPropagation(); // 이벤트 전파 막기 → 상세 화면으로 안 넘어감
              onToggleFavorite(movie.id); // 찜 토글
            }}
            className="cursor-pointer text-xl text-rose-400"
            aria-label="찜하기"
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>

        <p className="text-sm text-slate-400">
          {movie.genre} · {formatRuntime(movie.runtime)}
        </p>

        {/* 리뷰 없으면 "리뷰 없음", 있으면 평균 평점 */}
        <p className="mt-1 text-sm text-amber-400">
          {movie.reviews.length === 0
            ? "리뷰 없음"
            : `★ ${getAverageRating(movie.reviews)}`}
        </p>
      </div>
    </article>
  );
}
