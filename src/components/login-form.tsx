"use client";

import { useActionState } from "react";
import { iniciarSesion, type LoginState } from "@/app/actions/auth";
import { ROSTER } from "@/lib/roster";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(
    iniciarSesion,
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label htmlFor="nombre" className="text-sm font-medium text-neutral-700">
        Tu nombre
      </label>
      <input
        id="nombre"
        name="nombre"
        list={ROSTER.length > 0 ? "roster" : undefined}
        autoComplete="off"
        autoFocus
        required
        placeholder="Elegí de la lista o escribí tu nombre"
        className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-neutral-900 shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-200"
      />
      {ROSTER.length > 0 && (
        <datalist id="roster">
          {ROSTER.map((nombre) => (
            <option key={nombre} value={nombre} />
          ))}
        </datalist>
      )}

      {state.error && (
        <p className="text-sm text-red-600" role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 inline-flex items-center justify-center rounded-md bg-neutral-900 px-4 py-2 font-medium text-white transition hover:bg-neutral-800 disabled:opacity-60"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
