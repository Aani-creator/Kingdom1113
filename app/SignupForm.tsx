"use client";
import { useState } from "react";
import type { Slot } from "@/lib/store";
import type { Dict } from "@/lib/i18n";

export default function SignupForm({ slots, t }: { slots: Slot[]; t: Dict }) {
  const [msg, setMsg] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(f)),
    });
    setMsg(res.ok ? t.ok : t.error);
    if (res.ok) form.reset();
  }
  return (
    <form onSubmit={onSubmit}>
      <label>{t.name}</label>
      <input name="name" required maxLength={40} />
      <label>{t.alliance}</label>
      <input name="alliance" maxLength={10} />
      <label>{t.resources}</label>
      <input name="resources" type="number" min={0} inputMode="numeric" placeholder="0" />
      <label>{t.preferred}</label>
      <select name="preferred" required>
        {slots.map((s) => <option key={s.id} value={s.id}>{s.label} · {s.time}</option>)}
      </select>
      <button type="submit">{t.send}</button>
      {msg && <p className="muted">{msg}</p>}
      <p className="muted">{t.verifyNote}</p>
    </form>
  );
}
