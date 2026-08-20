import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import type { Participante } from "@prisma/client";
import { COOKIE_PARTICIPANT } from "@/lib/cookies";

export { COOKIE_PARTICIPANT };

/** Lee la cookie de sesión y devuelve el participante (o null). */
export async function getParticipante(): Promise<Participante | null> {
  const store = await cookies();
  const id = store.get(COOKIE_PARTICIPANT)?.value;
  if (!id) return null;
  try {
    return await prisma.participante.findUnique({ where: { id } });
  } catch {
    // La base puede no estar disponible (p. ej. en build o local sin DB).
    return null;
  }
}

/** El admin es un nombre en ADMIN_NAME. Comparación robusta a mayúsculas/espacios. */
export function esNombreAdmin(nombre?: string | null): boolean {
  const admin = process.env.ADMIN_NAME?.trim();
  if (!admin || !nombre) return false;
  return nombre.trim().localeCompare(admin, "es", { sensitivity: "accent" }) === 0;
}

export interface Sesion {
  participante: Participante | null;
  esAdmin: boolean;
}

export async function getSesion(): Promise<Sesion> {
  const participante = await getParticipante();
  return { participante, esAdmin: esNombreAdmin(participante?.nombre) };
}

/**
 * Guard de admin para usar en server components y route handlers.
 * Si el visitante no es admin (participante común o sin sesión), devuelve 404.
 */
export async function requireAdmin(): Promise<Participante> {
  const { participante, esAdmin } = await getSesion();
  if (!participante || !esAdmin) notFound();
  return participante;
}
