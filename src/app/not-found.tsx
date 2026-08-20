import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-5xl font-semibold text-neutral-300">404</p>
      <h1 className="text-lg font-medium text-neutral-800">
        Esta página no existe
      </h1>
      <p className="text-sm text-neutral-500">
        No tenés acceso a esta sección o la dirección no es válida.
      </p>
      <Link
        href="/"
        className="text-sm text-neutral-700 underline underline-offset-2 hover:text-neutral-900"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
