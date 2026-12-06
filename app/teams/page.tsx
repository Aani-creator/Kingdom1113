import { getSignups, getTeams } from "@/lib/store";
import { sortByPriority } from "@/lib/priority";
import { getT } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Teams() {
  const [teams, signups, { t }] = await Promise.all([getTeams(), getSignups(), getT()]);
  return (
    <>
      <h2>{t.teamsTitle}</h2>
      {teams.length === 0 && <p className="muted">{t.noTeams}</p>}
      {teams.map((team) => {
        const members = sortByPriority(signups.filter((p) => team.memberIds.includes(p.id)));
        return (
          <div className="card" key={team.id}>
            <strong>{team.name}</strong> <span className="muted">· {members.length}</span>
            <ul>
              {members.length === 0 && <li className="muted">{t.noMembers}</li>}
              {members.map((p) => (
                <li key={p.id}>{p.name} {p.alliance && <span className="muted">[{p.alliance}]</span>}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </>
  );
}
