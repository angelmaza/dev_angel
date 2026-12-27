import { cookies } from "next/headers";

// Login muy básico: usuario y contraseña fijos y una cookie.
// No es seguridad de verdad, solo para que nadie edite desde la vista pública.
export const USUARIO_ADMIN = "admin";
export const CLAVE_ADMIN = "jaque";

export const NOMBRE_COOKIE = "ajedrez_sesion";
export const VALOR_COOKIE = "ok-torneo-ajedrez";

export async function haySesion(): Promise<boolean> {
  const almacen = await cookies();
  return almacen.get(NOMBRE_COOKIE)?.value === VALOR_COOKIE;
}
