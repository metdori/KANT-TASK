import type { CastMember } from "../types";

type Props = {
  cast: CastMember[]; // 출연진 배열
};

export default function CastList({ cast }: Props) {
  return (
    <section id="cast" className="mt-14">
      <h3 className="text-2xl font-bold">출연진</h3>

      {/* 모바일 2칸, sm(640px) 3칸, lg(1024px) 5칸 */}
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold">{cast[0].name}</p>
          <p className="text-sm text-slate-400">{cast[0].role}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold">{cast[1].name}</p>
          <p className="text-sm text-slate-400">{cast[1].role}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold">{cast[2].name}</p>
          <p className="text-sm text-slate-400">{cast[2].role}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold">{cast[3].name}</p>
          <p className="text-sm text-slate-400">{cast[3].role}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="font-bold">{cast[4].name}</p>
          <p className="text-sm text-slate-400">{cast[4].role}</p>
        </div>
      </div>
    </section>
  );
}
