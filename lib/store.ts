import { Redis } from "@upstash/redis";
import { promises as fs } from "fs";
import path from "path";

export type Signup = {
  id: string;
  name: string;
  alliance: string;
  preferred: string;
  resources: number;
  assigned: string | null;
  createdAt: number;
};
export type Team = { id: string; name: string; memberIds: string[] };
export type Slot = { id: string; label: string; time: string; capacity: number };

// Sin variables de entorno -> guarda en .data/db.json (solo local).
// Con UPSTASH_REDIS_REST_URL/TOKEN -> usa Redis (producción en Vercel).
const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? Redis.fromEnv()
    : null;
const FILE = path.join(process.cwd(), ".data", "db.json");

async function readDb(): Promise<Record<string, unknown>> {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")); } catch { return {}; }
}
async function get<T>(key: string, fallback: T): Promise<T> {
  if (redis) return (await redis.get<T>(key)) ?? fallback;
  return ((await readDb())[key] as T) ?? fallback;
}
async function set(key: string, value: unknown) {
  if (redis) { await redis.set(key, value); return; }
  const db = await readDb();
  db[key] = value;
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(db, null, 2));
}

export const getSignups = () => get<Signup[]>("signups", []);
export const setSignups = (v: Signup[]) => set("signups", v);

export async function getSlots(): Promise<Slot[]> {
  const slots = await get<Slot[]>("slots", []);
  if (slots.length === 0 && !redis) {
    // Datos de ejemplo para probar en local sin configurar nada
    const demo: Slot[] = [
      { id: "demo-1", label: "Turno 1", time: "Sáb 12:00 UTC", capacity: 3 },
      { id: "demo-2", label: "Turno 2", time: "Sáb 18:00 UTC", capacity: 3 },
      { id: "demo-3", label: "Turno 3", time: "Dom 12:00 UTC", capacity: 3 },
    ];
    await set("slots", demo);
    return demo;
  }
  return slots;
}
export const getTeams = () => get<Team[]>("teams", []);
export const setTeams = (v: Team[]) => set("teams", v);
export const setSlots = (v: Slot[]) => set("slots", v);

// En local la contraseña por defecto es "admin". En producción hay que definir ADMIN_PASSWORD.
export function adminPassword(): string | undefined {
  return process.env.ADMIN_PASSWORD ?? (process.env.NODE_ENV !== "production" ? "admin" : undefined);
}
