// Punto único de conexión con el backend (apps/api). Hoy no se usa.
const BASE: string = import.meta.env.PUBLIC_API_URL ?? '';
export const apiEnabled = BASE !== '';

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  if (!apiEnabled) throw new Error('API no configurada (PUBLIC_API_URL vacío)');
  const res = await fetch(BASE + path, { headers: { 'Content-Type': 'application/json' }, ...init });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json() as Promise<T>;
}
