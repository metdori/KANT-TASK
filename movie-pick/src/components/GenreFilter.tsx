import type { GenreOption } from "../types";

// 버튼으로 보여줄 장르 목록
const GENRES: GenreOption[] = ["전체", "판타지", "SF", "액션", "드라마"];

type Props = {
  value: GenreOption; // 지금 선택된 장르
  onChange: (genre: GenreOption) => void; // 버튼 클릭 시 부모에게 전달
};

export default function GenreFilter({ value, onChange }: Props) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {GENRES.map((g) => (
        <button
          key={g}
          onClick={() => onChange(g)}
          // 선택된 버튼은 노란색, 나머지는 회색 (삼항 연산자로 class 선택)
          className={`cursor-pointer rounded-full px-4 py-1 text-sm font-semibold ${
            value === g
              ? "bg-amber-400 text-slate-900"
              : "bg-slate-800 text-slate-300"
          }`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
