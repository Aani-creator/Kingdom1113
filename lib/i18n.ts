import { cookies } from "next/headers";

export const LANGS = [
  { code: "es", flag: "🇪🇸", name: "Español" },
  { code: "en", flag: "🇬🇧", name: "English" },
];
export type Lang = "es" | "en";

const en = {
  navSignup: "Sign up", navSchedule: "Schedule", navTeams: "Battle teams", navAdmin: "Admin",
  signupTitle: "Sign up", name: "In-game name", alliance: "Alliance",
  resources: "Available resources (sets your priority)", preferred: "Preferred slot",
  send: "Submit", ok: "Signed up!", error: "Error, check your data.",
  verifyNote: "Resources are verified before a slot is assigned.",
  scheduleTitle: "Schedule", noSlots: "No slots yet.", unassigned: "Unassigned",
  waiting: "Waiting list (by priority)", nobody: "Nobody waiting",
  teamsTitle: "Castle battle teams", noTeams: "No teams yet.", noMembers: "No members",
  password: "Password", enter: "Enter", wrongPw: "Wrong password",
  devHint: "Default password in local: admin",
  newSlot: "New slot", slotLabel: "Slot 1", slotTime: "Sat 18:00 UTC", capacity: "Capacity", add: "Add",
  autoTitle: "Automatic assignment",
  autoDesc: "Sorts by resources (highest first), then by sign-up order. Respects preferred slot and capacity. Replaces current assignments.",
  autoBtn: "Assign by priority", signups: "Signups", byPriority: "sorted by priority",
  resourcesEdit: "Resources (editable to verify)", unassignedOpt: "Unassigned", del: "Delete",
  teamsAdmin: "Battle teams", teamName: "Team name", addTeam: "Create team",
  addMember: "Add member…", remove: "Remove",
};
const es: typeof en = {
  navSignup: "Inscripción", navSchedule: "Calendario", navTeams: "Equipos de batalla", navAdmin: "Admin",
  signupTitle: "Inscripción", name: "Nombre en el juego", alliance: "Alianza",
  resources: "Recursos disponibles (determinan tu prioridad)", preferred: "Turno preferido",
  send: "Enviar", ok: "¡Inscrito!", error: "Error, revisa los datos.",
  verifyNote: "Los recursos se verifican antes de asignar turno.",
  scheduleTitle: "Calendario", noSlots: "Aún no hay turnos.", unassigned: "Sin asignar",
  waiting: "En espera (por prioridad)", nobody: "Nadie en espera",
  teamsTitle: "Equipos de batalla del castillo", noTeams: "Aún no hay equipos.", noMembers: "Sin miembros",
  password: "Contraseña", enter: "Entrar", wrongPw: "Contraseña incorrecta",
  devHint: "En local la contraseña por defecto es: admin",
  newSlot: "Nuevo turno", slotLabel: "Turno 1", slotTime: "Sáb 18:00 UTC", capacity: "Cupo", add: "Añadir",
  autoTitle: "Asignación automática",
  autoDesc: "Ordena por recursos (mayor primero) y, en empate, por orden de inscripción. Respeta el turno preferido y el cupo. Reemplaza las asignaciones actuales.",
  autoBtn: "Asignar por prioridad", signups: "Inscritos", byPriority: "ordenados por prioridad",
  resourcesEdit: "Recursos (editable para verificar)", unassignedOpt: "Sin asignar", del: "Borrar",
  teamsAdmin: "Equipos de batalla", teamName: "Nombre del equipo", addTeam: "Crear equipo",
  addMember: "Añadir miembro…", remove: "Quitar",
};
export type Dict = typeof en;
const dicts = { en, es };

export async function getT(): Promise<{ lang: Lang; t: Dict }> {
  const c = (await cookies()).get("lang")?.value;
  const lang: Lang = c === "en" || c === "es" ? c : "es";
  return { lang, t: dicts[lang] };
}
