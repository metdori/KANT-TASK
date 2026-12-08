// 페이지 상단 : 로고 + 섹션 이동 메뉴
export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-black tracking-widest text-amber-400">
          MOVIE PICK
        </h1>
        {/* href="#아이디" = 같은 페이지에서 그 id 를 가진 섹션으로 이동 */}
        <nav className="flex gap-4 text-sm text-slate-300">
          <a href="#synopsis" className="hover:text-white">
            소개
          </a>
          <a href="#cast" className="hover:text-white">
            출연진
          </a>
          <a href="#review" className="hover:text-white">
            리뷰
          </a>
        </nav>
      </div>
    </header>
  );
}
