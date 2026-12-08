type Props = {
  synopsis: string; // 줄거리 글자만 받음
};

export default function Synopsis({ synopsis }: Props) {
  return (
    // id="synopsis" = Header 의 "소개" 메뉴가 이동할 위치
    <section id="synopsis" className="mt-14">
      <h3 className="text-2xl font-bold">줄거리</h3>
      <p className="mt-4 leading-relaxed text-slate-300">{synopsis}</p>
    </section>
  );
}
