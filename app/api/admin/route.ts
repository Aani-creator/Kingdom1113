import { NextResponse } from "next/server";
import { adminPassword, getSignups, setSignups, getSlots, setSlots, getTeams, setTeams } from "@/lib/store";
import { sortByPriority } from "@/lib/priority";

function authorized(req: Request) {
  const pw = adminPassword();
  return !!pw && req.headers.get("x-admin-password") === pw;
}

export async function GET(req: Request) {
  if (!authorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  return NextResponse.json({ signups: await getSignups(), slots: await getSlots(), teams: await getTeams() });
}

export async function POST(req: Request) {
  if (!authorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const b = await req.json();

  if (b.action === "addSlot") {
    const slots = await getSlots();
    slots.push({
      id: crypto.randomUUID(),
      label: String(b.label).slice(0, 40),
      time: String(b.time).slice(0, 40),
      capacity: Math.max(1, Number(b.capacity) || 10),
    });
    await setSlots(slots);
  } else if (b.action === "assign") {
    const signups = await getSignups();
    const p = signups.find((x) => x.id === b.id);
    if (p) p.assigned = b.slot || null;
    await setSignups(signups);
  } else if (b.action === "setResources") {
    const signups = await getSignups();
    const p = signups.find((x) => x.id === b.id);
    if (p) p.resources = Math.max(0, Number(b.resources) || 0);
    await setSignups(signups);
  } else if (b.action === "deleteSignup") {
    await setSignups((await getSignups()).filter((x) => x.id !== b.id));
    await setTeams((await getTeams()).map((t) => ({ ...t, memberIds: t.memberIds.filter((m) => m !== b.id) })));
  } else if (b.action === "addTeam") {
    const teams = await getTeams();
    teams.push({ id: crypto.randomUUID(), name: String(b.name).slice(0, 40), memberIds: [] });
    await setTeams(teams);
  } else if (b.action === "deleteTeam") {
    await setTeams((await getTeams()).filter((t) => t.id !== b.id));
  } else if (b.action === "addMember" || b.action === "removeMember") {
    const teams = await getTeams();
    const team = teams.find((t) => t.id === b.teamId);
    if (team) {
      team.memberIds = team.memberIds.filter((m) => m !== b.signupId);
      if (b.action === "addMember") team.memberIds.push(b.signupId);
    }
    await setTeams(teams);
  } else if (b.action === "autoAssign") {
    // Reparte por prioridad (recursos desc, luego orden de inscripción),
    // respetando el turno preferido y la capacidad de cada turno.
    const slots = await getSlots();
    const signups = await getSignups();
    const used = new Map<string, number>(slots.map((s) => [s.id, 0]));
    const cap = new Map(slots.map((s) => [s.id, s.capacity]));
    const hasRoom = (id: string) => (used.get(id) ?? 0) < (cap.get(id) ?? 0);
    for (const p of signups) p.assigned = null;
    for (const p of sortByPriority(signups)) {
      const target = hasRoom(p.preferred) ? p.preferred : slots.find((s) => hasRoom(s.id))?.id;
      if (target) { p.assigned = target; used.set(target, (used.get(target) ?? 0) + 1); }
    }
    await setSignups(signups);
  }
  return NextResponse.json({ ok: true });
}
