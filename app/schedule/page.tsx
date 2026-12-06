import { getSignups, getSlots } from "@/lib/store";
import { sortByPriority } from "@/lib/priority";
import { getT } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function Schedule() {
  const [slots, signups, { t }] = await Promise.all([getSlots(), getSignups(), getT()]);
  const waiting = sortByPriority(signups.filter((p) => !p.assigned));
  return (
    <>
      <h2>{t.scheduleTitle}</h2>
      {slots.length === 0 && <p className="muted">{t.noSlots}</p>}
      {slots.map((s) => {
        const people = sortByPriority(signups.filter((p) => p.assigned === s.id));
        return (
          <div className="card" key={s.id}>
            <strong>{s.label}</strong> <span className="muted">· {s.time} · {people.length}/{s.capacity}</span>
            <ul>
              {people.length === 0 && <li className="muted">{t.unassigned}</li>}
              {people.map((p) => (
                <li key={p.id}>{p.name} {p.alliance && <span className="muted">[{p.alliance}]</span>}</li>
              ))}
            </ul>
          </div>
        );
      })}
      <div className="card">
        <strong>{t.waiting}</strong>
        <ol>
          {waiting.length === 0 && <li className="muted">{t.nobody}</li>}
          {waiting.map((p) => (
            <li key={p.id}>{p.name} {p.alliance && <span className="muted">[{p.alliance}]</span>}</li>
          ))}
        </ol>
      </div>
    </>
  );
}
