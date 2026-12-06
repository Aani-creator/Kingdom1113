// Prioridad: más recursos primero; a igualdad de recursos, quien se inscribió antes.
export function sortByPriority<T extends { resources: number; createdAt: number }>(list: T[]): T[] {
  return [...list].sort((a, b) => b.resources - a.resources || a.createdAt - b.createdAt);
}
