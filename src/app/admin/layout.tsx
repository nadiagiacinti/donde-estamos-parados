import Link from "next/link";
import { requireAdmin } from "@/lib/session";
import { cerrarSesion } from "@/app/actions/auth";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Guard de servidor: un participante que no es admin recibe 404.
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <nav className="flex items-center gap-4 text-sm">
            <span className="font-semibold text-neutral-900">Admin</span>
            <Link
              href="/admin/asignacion"
              className="text-neutral-600 hover:text-neutral-900"
            >
              Asignación
            </Link>
            <Link
              href="/admin/clasificacion"
              className="text-neutral-600 hover:text-neutral-900"
            >
              Clasificación
            </Link>
            <Link
              href="/admin/lecturas"
              className="text-neutral-600 hover:text-neutral-900"
            >
              Lecturas
            </Link>
          </nav>
          <div className="flex items-center gap-3 text-sm text-neutral-500">
            <span>{admin.nombre}</span>
            <form action={cerrarSesion}>
              <button
                type="submit"
                className="underline-offset-2 hover:text-neutral-900 hover:underline"
              >
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-6">{children}</main>
    </div>
  );
}
