import { movies } from "./data/movies";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Footer from "./components/Footer";

export default function App() {
  const mainMovie = movies[0]; // 메인 영화 (오디세이)
  const recommended = movies.slice(1); // 나머지 3편 (인덱스 1부터 끝까지)

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Header />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <MovieInfo movie={mainMovie} />
        <Synopsis synopsis={mainMovie.synopsis} />
        <CastList cast={mainMovie.cast} />
        <ReviewList reviews={mainMovie.reviews} />
        <RecommendedMovies movies={recommended} />
      </main>
      <Footer />
    </div>
  );
}
