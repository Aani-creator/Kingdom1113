"use client";
import { useState } from "react";
import type { Signup, Slot, Team } from "@/lib/store";
import type { Dict } from "@/lib/i18n";
import { sortByPriority } from "@/lib/priority";

type Data = { signups: Signup[]; slots: Slot[]; teams: Team[] };

export default function AdminPanel({ t }: { t: Dict }) {
  const [pw, setPw] = useState("");
  const [data, setData] = useState<Data | null>(null);
  const [err, setErr] = useState("");

  async function load() {
    const res = await fetch("/api/admin", { headers: { "x-admin-password": pw } });
    if (!res.ok) { setErr(t.wrongPw); setData(null); return; }
    setErr(""); setData(await res.json());
  }
  async function act(body: object) {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "x-admin-password": pw, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) load();
  }

  if (!data)
    return (
      <div className="card">
        <h2>Admin</h2>
        <input type="password" placeholder={t.password} value={pw} onChange={(e) => setPw(e.target.value)} />
        <button onClick={load}>{t.enter}</button>
        {err && <p className="muted">{err}</p>}
        <p className="muted">{t.devHint}</p>
      </div>
    );

  const byId = new Map(data.signups.map((p) => [p.id, p]));

  return (
    <>
      <div className="card">
        <h3>{t.newSlot}</h3>
        <form onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const f = new FormData(form);
          act({ action: "addSlot", label: f.get("label"), time: f.get("time"), capacity: f.get("capacity") });
          form.reset();
        }}>
          <div className="row">
            <input name="label" placeholder={t.slotLabel} required />
            <input name="time" placeholder={t.slotTime} required />
            <input name="capacity" type="number" min={1} placeholder={t.capacity} required />
          </div>
          <button>{t.add}</button>
        </form>
      </div>

      <div className="card">
        <h3>{t.autoTitle}</h3>
        <p className="muted">{t.autoDesc}</p>
        <button onClick={() => act({ action: "autoAssign" })}>{t.autoBtn}</button>
      </div>

      <div className="card">
        <h3>{t.teamsAdmin}</h3>
        <form onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          act({ action: "addTeam", name: new FormData(form).get("name") });
          form.reset();
        }}>
          <div className="row">
            <input name="name" placeholder={t.teamName} required />
            <button style={{ marginTop: 0 }}>{t.addTeam}</button>
          </div>
        </form>
        {data.teams.map((team) => (
          <div key={team.id} style={{ marginTop: 14 }}>
            <div className="row">
              <strong>{team.name}</strong>
              <button style={{ marginTop: 0 }} onClick={() => act({ action: "deleteTeam", id: team.id })}>{t.del}</button>
            </div>
            <select
              value=""
              onChange={(e) => e.target.value && act({ action: "addMember", teamId: team.id, signupId: e.target.value })}
            >
              <option value="">{t.addMember}</option>
              {sortByPriority(data.signups).filter((p) => !team.memberIds.includes(p.id)).map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <ul>
              {team.memberIds.map((id) => byId.get(id)).filter(Boolean).map((p) => (
                <li key={p!.id}>
                  {p!.name}{" "}
                  <a href="#" onClick={(e) => { e.preventDefault(); act({ action: "removeMember", teamId: team.id, signupId: p!.id }); }}>
                    ✕ {t.remove}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3>{t.signups} ({data.signups.length}) · {t.byPriority}</h3>
      {sortByPriority(data.signups).map((p, i) => (
        <div className="card" key={p.id}>
          <strong>#{i + 1} {p.name}</strong> <span className="muted">[{p.alliance}]</span>
          <label>{t.resourcesEdit}</label>
          <input
            type="number"
            min={0}
            defaultValue={p.resources}
            onBlur={(e) => Number(e.target.value) !== p.resources && act({ action: "setResources", id: p.id, resources: e.target.value })}
          />
          <div className="row">
            <select value={p.assigned ?? ""} onChange={(e) => act({ action: "assign", id: p.id, slot: e.target.value })}>
              <option value="">{t.unassignedOpt}</option>
              {data.slots.map((s) => <option key={s.id} value={s.id}>{s.label} · {s.time}</option>)}
            </select>
            <button onClick={() => act({ action: "deleteSignup", id: p.id })}>{t.del}</button>
          </div>
        </div>
      ))}
    </>
  );
}
