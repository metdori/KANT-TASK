import type { Tab } from "../types";

type Props = {
  favoriteCount: number; // 찜한 영화 수
  tab: Tab; // 지금 탭
  onChangeTab: (tab: Tab) => void; // 탭 클릭 시 부모에게 전달
};

export default function Header({ favoriteCount, tab, onChangeTab }: Props) {
  // 탭 버튼 스타일 : 선택된 탭은 흰색, 아니면 회색
  const tabClass = (t: Tab) =>
    `cursor-pointer ${tab === t ? "font-bold text-white" : "text-slate-400 hover:text-white"}`;

  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* 로고 클릭 → 전체 탭 목록으로 */}
        <button
          onClick={() => onChangeTab("all")}
          className="cursor-pointer text-xl font-black tracking-widest text-amber-400"
        >
          MOVIE PICK
        </button>

        <nav className="flex gap-4 text-sm">
          <button
            onClick={() => onChangeTab("all")}
            className={tabClass("all")}
          >
            전체
          </button>
          <button
            onClick={() => onChangeTab("favorites")}
            className={tabClass("favorites")}
          >
            찜 ({favoriteCount})
          </button>
        </nav>
      </div>
    </header>
  );
}
