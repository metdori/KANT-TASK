import type { Movie, ReviewInput } from "../types";
import MovieInfo from "./MovieInfo";
import Synopsis from "./Synopsis";
import CastList from "./CastList";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";
import RecommendedMovies from "./RecommendedMovies";

type Props = {
  movie: Movie; // 선택한 영화
  others: Movie[]; // 나머지 영화 (추천 영화 칸에 사용)
  isFavorite: boolean;
  onBack: () => void; // 목록으로
  onToggleFavorite: (id: number) => void; // 찜 토글
  onAddReview: (input: ReviewInput) => void; // 리뷰 등록
};

export default function MovieDetail({
  movie,
  others,
  isFavorite,
  onBack,
  onToggleFavorite,
  onAddReview,
}: Props) {
  return (
    <div>
      {/* 상단 버튼 2개 */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="cursor-pointer text-slate-300 hover:text-white"
        >
          ← 목록으로
        </button>
        <button
          onClick={() => onToggleFavorite(movie.id)}
          className="cursor-pointer rounded-full border border-rose-400 px-4 py-1 text-rose-400"
        >
          {isFavorite ? "♥ 찜함" : "♡ 찜하기"}
        </button>
      </div>

      {/* 1차 컴포넌트 재사용 */}
      <MovieInfo movie={movie} />
      <Synopsis synopsis={movie.synopsis} />
      <CastList cast={movie.cast} />
      <ReviewList reviews={movie.reviews} />

      {/* 리뷰 작성 폼 */}
      <ReviewForm onAdd={onAddReview} />

      {/* 1차 추천 영화 칸 (카드 3장을 번호로 쓰는 컴포넌트라 3편일 때만) */}
      {others.length >= 3 && <RecommendedMovies movies={others} />}
    </div>
  );
}
