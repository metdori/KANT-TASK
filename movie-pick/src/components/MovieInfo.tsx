import type { Movie } from "../types";
import {
  formatRuntime,
  getAgeBadgeClass,
  getAverageRating,
} from "../utils/movie";

// App 에게 받을 props : 영화 한 편
type Props = {
  movie: Movie;
};

export default function MovieInfo({ movie }: Props) {
  return (
    // 모바일 : 세로 배치(flex-col), md(768px) 이상 : 가로 배치(md:flex-row)
    <section className="flex flex-col gap-8 md:flex-row md:items-center">
      {/* 포스터 이미지 : src 에 public 기준 경로 */}
      <img
        src={movie.poster}
        alt={`${movie.title} 포스터`}
        className="aspect-2/3 w-60 rounded-2xl object-cover shadow-lg"
      />

      <div>
        {/* 배지 2개 */}
        <div className="flex gap-2">
          {/* 등급 배지 : 함수가 돌려준 색 class 를 템플릿 문자열로 끼워 넣음 */}
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold text-white ${getAgeBadgeClass(movie.ageRating)}`}
          >
            {movie.ageRating}
          </span>
          {/* 상영 상태 배지 : 삼항 연산자로 상영중이면 노란색, 아니면 회색 */}
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              movie.status === "상영중"
                ? "bg-amber-400 text-slate-900"
                : "bg-slate-600 text-white"
            }`}
          >
            {movie.status}
          </span>
        </div>

        <h2 className="mt-4 text-4xl font-bold">{movie.title}</h2>

        {/* 상영시간은 함수 결과로 표시 : 172 → "2시간 52분" */}
        <p className="mt-3 text-slate-300">
          {movie.year} · {movie.genre} · {formatRuntime(movie.runtime)}
        </p>
        <p className="mt-2 text-slate-400">감독 {movie.director}</p>

        {/* 평균 평점도 함수 결과로 표시 */}
        <p className="mt-4 text-slate-400">
          <span className="text-2xl font-bold text-amber-400">
            ★ {getAverageRating(movie.reviews)}
          </span>{" "}
          / 5 (리뷰 {movie.reviews.length}개)
        </p>
      </div>
    </section>
  );
}
