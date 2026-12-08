import type { Movie } from "../types";
import { formatRuntime } from "../utils/movie";

type Props = {
  movies: Movie[]; // 추천 영화 3편
};

export default function RecommendedMovies({ movies }: Props) {
  return (
    <section className="mt-14">
      <h3 className="text-2xl font-bold">함께 보면 좋은 영화</h3>

      {/* 모바일 1칸, sm(640px) 이상 3칸 */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="overflow-hidden rounded-xl bg-slate-800">
          <img
            src={movies[0].poster}
            alt={movies[0].title}
            className="aspect-2/3 w-full object-cover"
          />
          <div className="p-4">
            <p className="font-bold">{movies[0].title}</p>
            <p className="text-sm text-slate-400">
              {movies[0].genre} · {formatRuntime(movies[0].runtime)}
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl bg-slate-800">
          <img
            src={movies[1].poster}
            alt={movies[1].title}
            className="aspect-2/3 w-full object-cover"
          />
          <div className="p-4">
            <p className="font-bold">{movies[1].title}</p>
            <p className="text-sm text-slate-400">
              {movies[1].genre} · {formatRuntime(movies[1].runtime)}
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl bg-slate-800">
          <img
            src={movies[2].poster}
            alt={movies[2].title}
            className="aspect-2/3 w-full object-cover"
          />
          <div className="p-4">
            <p className="font-bold">{movies[2].title}</p>
            <p className="text-sm text-slate-400">
              {movies[2].genre} · {formatRuntime(movies[2].runtime)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
