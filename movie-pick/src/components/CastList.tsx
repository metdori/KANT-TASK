import type { CastMember } from "../types";

type Props = {
  cast: CastMember[];
};

export default function CastList({ cast }: Props) {
  return (
    <section id="cast" className="mt-14">
      <h3 className="text-2xl font-bold">출연진</h3>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {cast.map((member) => (
          <div key={member.name} className="rounded-xl bg-slate-800 p-4">
            <p className="font-bold">{member.name}</p>
            <p className="text-sm text-slate-400">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
