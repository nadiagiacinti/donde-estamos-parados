"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { COOKIE_PARTICIPANT } from "@/lib/session";

export interface LoginState {
  error?: string;
}

/** Pantalla de inicio: elige o escribe el nombre. Sin contraseña. */
export async function iniciarSesion(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const nombre = String(formData.get("nombre") ?? "").trim();
  if (!nombre) {
    return { error: "Elegí o escribí tu nombre para entrar." };
  }
  if (nombre.length > 80) {
    return { error: "El nombre es demasiado largo." };
  }

  let participanteId: string;
  try {
    const participante = await prisma.participante.upsert({
      where: { nombre },
      update: {},
      create: { nombre },
    });
    participanteId = participante.id;
  } catch {
    return {
      error:
        "No se pudo conectar con la base. Probá de nuevo en unos segundos.",
    };
  }

  const store = await cookies();
  store.set(COOKIE_PARTICIPANT, participanteId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  redirect("/");
}

export async function cerrarSesion(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_PARTICIPANT);
  redirect("/");
}
