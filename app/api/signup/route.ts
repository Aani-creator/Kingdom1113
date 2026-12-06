import { NextResponse } from "next/server";
import { getSignups, setSignups } from "@/lib/store";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? "").trim().slice(0, 40);
  const alliance = String(b?.alliance ?? "").trim().slice(0, 10);
  const preferred = String(b?.preferred ?? "");
  const resources = Math.max(0, Math.min(1e12, Number(b?.resources) || 0));
  if (!name || !preferred) return NextResponse.json({ error: "invalid" }, { status: 400 });
  const list = await getSignups();
  list.push({ id: crypto.randomUUID(), name, alliance, preferred, resources, assigned: null, createdAt: Date.now() });
  await setSignups(list);
  return NextResponse.json({ ok: true });
}
