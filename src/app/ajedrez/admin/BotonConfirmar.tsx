"use client";

import type { ReactNode } from "react";

// Pide confirmación antes de borrar
export default function BotonConfirmar({ mensaje, children }: { mensaje: string; children: ReactNode }) {
  return (
    <button
      type="submit"
      className="boton-ajedrez boton-peligro"
      onClick={(evento) => {
        if (!window.confirm(mensaje)) evento.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
