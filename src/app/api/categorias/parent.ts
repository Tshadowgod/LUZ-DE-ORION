import { db } from '@/lib/db';
import { categories } from '@/lib/schema';
import { eq } from 'drizzle-orm';

// Valida el parentId recibido: null = categoria principal; numero = debe ser
// una categoria principal existente (un solo nivel) y distinta de si misma.
// Devuelve false si no es valido.
export async function validParentId(raw: unknown, selfId: number | null): Promise<number | null | false> {
  if (raw === null || raw === '' || raw === undefined || Number(raw) === 0) return null;
  const pid = Number(raw);
  if (!Number.isInteger(pid) || pid === selfId) return false;
  const [parent] = await db.select().from(categories).where(eq(categories.id, pid)).limit(1);
  if (!parent || parent.parentId !== null) return false;
  return pid;
}
