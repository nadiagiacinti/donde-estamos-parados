import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE_PARTICIPANT } from "@/lib/cookies";

/**
 * Gate de sesión para /admin/*.
 * - Sin cookie de sesión → redirige al inicio.
 * - Con sesión → deja pasar; el chequeo real de admin (por ADMIN_NAME) lo hace
 *   el layout del área /admin en el servidor, que devuelve 404 a los que no son
 *   admin. La comparación necesita la base y no puede hacerse en el edge.
 */
export function middleware(req: NextRequest) {
  const tieneSesion = req.cookies.has(COOKIE_PARTICIPANT);
  if (!tieneSesion) {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
