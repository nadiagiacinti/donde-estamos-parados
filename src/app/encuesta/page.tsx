import { redirect } from "next/navigation";
import { getSesion } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function EncuestaPage() {
  const { participante } = await getSesion();
  if (!participante) redirect("/");

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-2 px-6 py-12">
      <h1 className="text-xl font-semibold text-neutral-900">La encuesta</h1>
      <p className="text-sm text-neutral-600">
        Los pasos A a F se construyen en la Fase 2.
      </p>
    </main>
  );
}
