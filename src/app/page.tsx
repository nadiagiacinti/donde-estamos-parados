import Link from "next/link";
import { getSesion } from "@/lib/session";
import { cerrarSesion } from "@/app/actions/auth";
import { LoginForm } from "@/components/login-form";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { participante, esAdmin } = await getSesion();

  if (!participante) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-6 py-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
            Dónde estamos parados hoy
          </h1>
          <p className="text-sm text-neutral-600">
            Relevamiento interno para preparar la sesión. Entrá con tu nombre
            para empezar.
          </p>
        </header>
        <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
          <LoginForm />
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-6 px-6 py-12">
      <header className="flex flex-col gap-1">
        <p className="text-sm text-neutral-500">Hola,</p>
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
          {participante.nombre}
        </h1>
      </header>

      <div className="flex flex-col gap-3 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
        <Link
          href="/encuesta"
          className="inline-flex items-center justify-center rounded-md bg-neutral-900 px-4 py-2 font-medium text-white transition hover:bg-neutral-800"
        >
          Ir a la encuesta
        </Link>

        {esAdmin && (
          <Link
            href="/admin/asignacion"
            className="inline-flex items-center justify-center rounded-md border border-neutral-300 bg-white px-4 py-2 font-medium text-neutral-800 transition hover:bg-neutral-50"
          >
            Panel de admin
          </Link>
        )}

        <form action={cerrarSesion}>
          <button
            type="submit"
            className="w-full text-left text-sm text-neutral-500 underline-offset-2 hover:text-neutral-800 hover:underline"
          >
            Salir
          </button>
        </form>
      </div>
    </main>
  );
}
