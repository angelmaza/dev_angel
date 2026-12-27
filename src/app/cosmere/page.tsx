import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Nunito } from "next/font/google";
import { FASES, LIBROS, SISTEMAS, type Libro } from "./datos";
import {
  TEXTOS, leerIdioma, nombreFase, nombrePlaneta, nombreSistema, notaLibro, tituloLibro, type Idioma,
} from "./textos";
import { FICHAS } from "./fichas";
import SelectorOrden from "./SelectorOrden";
import "./cosmere.css";

interface PropsPagina {
  searchParams: Promise<{ lang?: string | string[] }>;
}

export async function generateMetadata({ searchParams }: PropsPagina): Promise<Metadata> {
  const textos = TEXTOS[leerIdioma((await searchParams).lang)];
  return { title: textos.tituloPagina, description: textos.descripcion };
}

const fuente = Nunito({ subsets: ["latin"], weight: ["400", "700", "800", "900"], style: ["normal", "italic"] });

// Grupo = fase o año, con su etiqueta vertical
interface Grupo {
  id: string;
  etiqueta: ReactNode;
}

interface Fila {
  grupo: string;
  tipo: "hueco" | "libros";
  libros: Libro[];
  ultimaDeGrupo: boolean;
  clase?: string;
}

const columnas = `var(--ancho-etiqueta) repeat(${SISTEMAS.length}, minmax(0, 1fr))`;

function Mapa({ grupos, filas, idioma }: { grupos: Grupo[]; filas: Fila[]; idioma: Idioma }) {
  const ultimaFila = filas.length - 1;

  // Dónde empieza y acaba la línea de cada sistema
  const tramos = SISTEMAS.map((sistema) => {
    const conLibro = filas.map((f, i) => (f.libros.some((l) => l.sistema === sistema.id) ? i : -1)).filter((i) => i >= 0);
    const primero = conLibro.length ? conLibro[0] : -1;
    const ultimoLibro = conLibro.length ? conLibro[conLibro.length - 1] : -1;
    return { primero, ultimoLibro, fin: sistema.continua ? ultimaFila : ultimoLibro };
  });

  return (
    <div className="cosmere-mapa" style={{ gridTemplateColumns: columnas, ["--columnas" as string]: SISTEMAS.length }}>
      <div className="cosmere-cabecera-sistemas" style={{ gridTemplateColumns: columnas }}>
        {SISTEMAS.map((sistema, s) => (
          <div key={sistema.id} className="cosmere-sistema" style={{ gridColumn: s + 2, color: sistema.color }}>
            <span>
              <strong>{nombrePlaneta(sistema, idioma)}</strong>
              <small>{TEXTOS[idioma].sistema(nombreSistema(sistema, idioma))}</small>
            </span>
          </div>
        ))}
      </div>

      {grupos.map((grupo, g) => {
        const inicio = filas.findIndex((fila) => fila.grupo === grupo.id);
        const fin = filas.findLastIndex((fila) => fila.grupo === grupo.id);
        return (
          <div
            key={grupo.id}
            className={`cosmere-fase ${g < grupos.length - 1 ? "con-separador" : ""}`}
            style={{ gridColumn: 1, gridRow: `${inicio + 2} / ${fin + 3}` }}
          >
            <span>{grupo.etiqueta}</span>
          </div>
        );
      })}

      {filas.map((fila, r) =>
        SISTEMAS.map((sistema, s) => {
          const { primero, ultimoLibro, fin } = tramos[s];
          const arriba = primero >= 0 && primero < r && r <= fin;
          const abajo = primero >= 0 && primero <= r && r < fin;
          const libro = fila.libros.find((l) => l.sistema === sistema.id);
          const nota = libro && notaLibro(libro, idioma);
          const separador = fila.ultimaDeGrupo && r < ultimaFila;
          return (
            <div
              key={`${r}-${sistema.id}`}
              className={`cosmere-celda ${fila.tipo === "hueco" ? "es-hueco" : ""} ${separador ? "con-separador" : ""} ${fila.clase ?? ""}`}
              style={{ gridColumn: s + 2, gridRow: r + 2, ["--color" as string]: sistema.color }}
            >
              {arriba && <span className={`tramo tramo-arriba ${r > ultimoLibro ? "punteado" : ""}`} />}
              {abajo && <span className={`tramo tramo-abajo ${r >= ultimoLibro ? "punteado" : ""}`} />}
              {libro && (
                <div className={`cosmere-libro ${libro.alternativa ? "alternativa" : ""}`} tabIndex={0}>
                  <span className="punto" aria-hidden="true" />
                  <span className="titulo">
                    {tituloLibro(libro, idioma)}
                    {nota && !libro.alternativa && <sup aria-hidden="true">*</sup>}
                    {libro.alternativa && nota && <small>{nota}</small>}
                  </span>
                  <FichaLibro
                    libro={libro}
                    idioma={idioma}
                    // Se abre abajo a la derecha, salvo cerca del borde, que se da la vuelta
                    clase={`${r > filas.length / 2 ? "hacia-arriba" : ""} ${s >= SISTEMAS.length - 3 ? "hacia-izquierda" : ""}`}
                  />
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

function FichaLibro({ libro, idioma, clase }: { libro: Libro; idioma: Idioma; clase: string }) {
  const ficha = FICHAS[libro.tituloEn];
  if (!ficha) return null;
  const nota = !libro.alternativa && notaLibro(libro, idioma);
  return (
    <span className={`cosmere-ficha ${clase}`} role="tooltip">
      <strong>{tituloLibro(libro, idioma)}</strong>
      {ficha.paginas && <em>{TEXTOS[idioma].paginas(ficha.paginas)}</em>}
      <span>{idioma === "en" ? ficha.resumenEn : ficha.resumen}</span>
      {nota && <small>* {nota}</small>}
    </span>
  );
}

// Orden de lectura, por fases
function vistaLectura(idioma: Idioma) {
  const grupos: Grupo[] = FASES.map((fase) => ({
    id: fase.id,
    etiqueta: <strong>{nombreFase(fase, idioma)}</strong>,
  }));

  const filas: Fila[] = [];
  for (const fase of FASES) {
    const libros = LIBROS.filter((l) => l.fase === fase.id);
    const maxFila = Math.max(1, ...libros.map((l) => l.fila));
    // Las fases cortas necesitan más alto para la etiqueta
    const clase = libros.length === 0 ? "fase-vacia" : maxFila === 1 ? "fila-unica" : undefined;
    filas.push({ grupo: fase.id, tipo: "hueco", libros: [], ultimaDeGrupo: false });
    for (let n = 1; n <= maxFila; n++) {
      filas.push({ grupo: fase.id, tipo: "libros", libros: libros.filter((l) => l.fila === n), ultimaDeGrupo: false, clase });
    }
    filas.push({ grupo: fase.id, tipo: "hueco", libros: [], ultimaDeGrupo: true });
  }

  return <Mapa grupos={grupos} filas={filas} idioma={idioma} />;
}

// Orden de publicación, por años
function vistaPublicacion(idioma: Idioma) {
  const publicados = LIBROS.filter((l) => l.publicado && !l.alternativa).sort((a, b) =>
    a.publicado!.localeCompare(b.publicado!)
  );
  const anio = (l: Libro) => l.publicado!.slice(0, 4);

  const grupos: Grupo[] = [...new Set(publicados.map(anio))].map((a) => ({ id: a, etiqueta: <strong>{a}</strong> }));
  const filas: Fila[] = publicados.map((libro, i) => ({
    grupo: anio(libro),
    tipo: "libros",
    libros: [libro],
    ultimaDeGrupo: i === publicados.length - 1 || anio(publicados[i + 1]) !== anio(libro),
  }));

  return <Mapa grupos={grupos} filas={filas} idioma={idioma} />;
}

export default async function PaginaCosmere({ searchParams }: PropsPagina) {
  const idioma = leerIdioma((await searchParams).lang);
  const textos = TEXTOS[idioma];

  return (
    <div className={`${fuente.className} cosmere`} lang={idioma}>
      <nav className="cosmere-idioma" aria-label={textos.idioma}>
        <Link href="/cosmere" scroll={false} aria-current={idioma === "en" ? "true" : undefined}>ENG</Link>
        <Link href="/cosmere?lang=es" scroll={false} aria-current={idioma === "es" ? "true" : undefined}>ESP</Link>
      </nav>

      <header className="cosmere-cabecera">
        <h1>{textos.titulo}</h1>
      </header>

      <main className="cosmere-contenido">
        <SelectorOrden
          etiquetas={{ grupo: textos.ordenarPor, lectura: textos.lectura, publicacion: textos.publicacion }}
          lectura={vistaLectura(idioma)}
          publicacion={vistaPublicacion(idioma)}
        />
      </main>

      <footer className="cosmere-pie">{textos.pie}</footer>
    </div>
  );
}
