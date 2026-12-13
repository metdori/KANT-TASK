import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[]; // 보여줄 영화 목록 (이미 걸러진 것)
  favoriteIds: number[]; // 찜한 영화 id 목록
  emptyMessage: string; // 결과가 없을 때 문구
  onSelect: (id: number) => void;
  onToggleFavorite: (id: number) => void;
};

export default function MovieList({
  movies,
  favoriteIds,
  emptyMessage,
  onSelect,
  onToggleFavorite,
}: Props) {
  // 결과가 없으면 안내 문구
  if (movies.length === 0) {
    return <p className="mt-10 text-center text-slate-400">{emptyMessage}</p>;
  }

  return (
    // 모바일 1열 / sm(640px 이상) 2열 / lg(1024px 이상) 3열
    <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id} // key = 영화 id
          movie={movie}
          isFavorite={favoriteIds.includes(movie.id)} // 찜 목록에 있으면 true
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
}
