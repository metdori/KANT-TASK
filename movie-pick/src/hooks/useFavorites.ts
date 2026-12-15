import { useEffect, useState } from "react";

const FAVORITES_KEY = "movie-pick-favorites"; // localStorage 키 이름

// 저장된 찜 목록 꺼내기 (없으면 빈 배열)
function loadFavorites(): number[] {
  const saved = localStorage.getItem(FAVORITES_KEY);
  return saved ? JSON.parse(saved) : [];
}

export function useFavorites() {
  // 처음 값 = localStorage 에서 꺼낸 값 (함수 이름만 넘기면 처음 한 번만 실행)
  const [favoriteIds, setFavoriteIds] = useState<number[]>(loadFavorites);

  // 찜 목록이 바뀔 때마다 저장
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch (e) {
      console.warn("찜 저장 실패", e);
    }
  }, [favoriteIds]);

  // 토글 : 이미 있으면 빼고(filter), 없으면 추가(스프레드)
  function toggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  return { favoriteIds, toggleFavorite };
}
