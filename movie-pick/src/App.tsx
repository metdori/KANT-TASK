import { useEffect, useState } from "react";
import type {
  GenreOption,
  LoadStatus,
  Movie,
  Review,
  ReviewInput,
  Tab,
  ViewMode,
} from "./types";
import { useFavorites } from "./hooks/useFavorites";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import Footer from "./components/Footer";

export default function App() {
  // ===== STEP 2 : 서버 데이터 =====
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [errorMessage, setErrorMessage] = useState("");

  // ===== STEP 4 : 검색·장르 =====
  const [keyword, setKeyword] = useState("");
  const [genre, setGenre] = useState<GenreOption>("전체");

  // ===== STEP 5 : 상세 화면 =====
  const [selectedId, setSelectedId] = useState<number | null>(null); // null = 목록 화면

  // ===== STEP 6 : 찜 + 탭 =====
  const { favoriteIds, toggleFavorite } = useFavorites();
  const [tab, setTab] = useState<Tab>("all");

  // ----- 서버에서 영화 불러오기 -----
  async function loadMovies() {
    setStatus("loading");
    try {
      const res = await fetch("/api/movies.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`영화 요청 실패 (${res.status})`);
      const data: Movie[] = await res.json();
      setMovies(data);
      setStatus("success");
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : "알 수 없는 오류");
      setStatus("error");
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  // ----- 화면에 보여줄 목록 (상태로 저장하지 않고 그릴 때마다 계산) -----
  // 찜 탭이면 찜한 영화만, 아니면 전체
  const baseMovies =
    tab === "favorites"
      ? movies.filter((m) => favoriteIds.includes(m.id))
      : movies;

  const search = keyword.trim().toLowerCase(); // 앞뒤 공백 제거 + 소문자로

  const visibleMovies = baseMovies.filter(
    (m) =>
      m.title.toLowerCase().includes(search) && // 제목에 검색어 포함 (대소문자 구분 없음)
      (genre === "전체" || m.genre === genre), // 장르 일치 (전체면 통과)
  );

  // ----- 상세 화면 -----
  const selectedMovie = movies.find((m) => m.id === selectedId); // 못 찾으면 undefined
  const view: ViewMode = selectedId === null ? "list" : "detail";

  function selectMovie(id: number) {
    setSelectedId(id);
    window.scrollTo(0, 0); // 상세로 넘어갈 때 페이지 맨 위로
  }

  function goBack() {
    setSelectedId(null); // 목록으로 (keyword, genre 는 그대로 유지됨)
  }

  // ----- 탭 변경 (탭을 누르면 목록 화면으로) -----
  function changeTab(next: Tab) {
    setTab(next);
    setSelectedId(null);
  }

  // ----- STEP 7 : 리뷰 추가 (불변성 유지) -----
  function addReview(movieId: number, input: ReviewInput) {
    const newReview: Review = { id: Date.now(), ...input }; // id 는 지금 시간 숫자로 생성

    setMovies((prev) =>
      prev.map((m) =>
        m.id === movieId ? { ...m, reviews: [...m.reviews, newReview] } : m,
      ),
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Header
        favoriteCount={favoriteIds.length}
        tab={tab}
        onChangeTab={changeTab}
      />

      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* 불러오는 중 */}
        {status === "loading" && (
          <p className="text-slate-400">불러오는 중...</p>
        )}

        {/* 실패 */}
        {status === "error" && (
          <div className="text-center">
            <p className="text-lg font-bold">영화를 불러오지 못했습니다</p>
            <p className="mt-1 text-sm text-slate-400">{errorMessage}</p>
            <button
              onClick={loadMovies}
              className="mt-4 cursor-pointer rounded-lg bg-amber-400 px-4 py-2 font-bold text-slate-900"
            >
              다시 시도
            </button>
          </div>
        )}

        {/* 성공 + 목록 화면 */}
        {status === "success" && view === "list" && (
          <>
            <SearchBar value={keyword} onChange={setKeyword} />
            <GenreFilter value={genre} onChange={setGenre} />
            <MovieList
              movies={visibleMovies}
              favoriteIds={favoriteIds}
              emptyMessage={
                tab === "favorites" && favoriteIds.length === 0
                  ? "찜한 영화가 없습니다"
                  : "검색 결과가 없습니다"
              }
              onSelect={selectMovie}
              onToggleFavorite={toggleFavorite}
            />
          </>
        )}

        {/* 성공 + 상세 화면 */}
        {status === "success" && view === "detail" && selectedMovie && (
          <MovieDetail
            movie={selectedMovie}
            others={movies.filter((m) => m.id !== selectedMovie.id)}
            isFavorite={favoriteIds.includes(selectedMovie.id)}
            onBack={goBack}
            onToggleFavorite={toggleFavorite}
            onAddReview={(input) => addReview(selectedMovie.id, input)}
          />
        )}

        {/* 상세인데 영화를 못 찾은 경우 (undefined 처리) */}
        {status === "success" && view === "detail" && !selectedMovie && (
          <div className="text-center">
            <p>영화를 찾을 수 없습니다</p>
            <button onClick={goBack} className="mt-4 cursor-pointer underline">
              ← 목록으로
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
