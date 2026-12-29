import type { Metadata } from "next";
import Image from "next/image";
import "./landing.css";

export const metadata: Metadata = {
  title: "Ángel Mazarías Salgado · Desarrollador de software",
  description: "Portfolio de Ángel Mazarías Salgado: proyectos web con Next.js, C# y bases de datos.",
};

const CORREO = "angel.mazarias.salgado@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/angelmazarias/";
const GITHUB = "https://github.com/angelmaza";
const CODIGO_PORTFOLIO = "https://github.com/angelmaza/dev_angel/tree/main/src/app";

interface Proyecto {
  titulo: string;
  tipo: string;
  estado: "Online" | "En proceso" | "Solo código" | "Descargable";
  descripcion: string;
  tecnologias?: string[];
  enlace: string;
  codigo?: string;
  imagen?: string;
}

const DESTACADOS: Proyecto[] = [
  {
    titulo: "Descargador de cartas MTG",
    tipo: "APP",
    estado: "Online",
    descripcion:
      "Pegas una lista de Moxfield y descarga las imágenes de las cartas en un ZIP, o un PDF A4 listo para imprimir con sus copias y dorsos.",
    tecnologias: ["Next.js", "API de Scryfall", "pdf-lib", "JSZip"],
    enlace: "/Mtg_Download",
    codigo: `${CODIGO_PORTFOLIO}/Mtg_Download`,
    imagen: "/proyectos/mtg.webp",
  },
  {
    titulo: "1Natural",
    tipo: "WEB",
    estado: "Online",
    descripcion:
      "Aplicación de uso personal para nuestra partida de rol: misiones, grupo, alquimia, dinero y tiradas de dados.",
    enlace: "https://1natural.es/",
    imagen: "/proyectos/natural.webp",
  },
  {
    titulo: "Cosmere: guía de lectura",
    tipo: "WEB",
    estado: "Online",
    descripcion:
      "Los libros del Cosmere de Brandon Sanderson colocados por sistema, en orden de lectura o de publicación. En español e inglés.",
    tecnologias: ["Next.js", "TypeScript", "CSS Grid"],
    enlace: "/cosmere?lang=es",
    codigo: `${CODIGO_PORTFOLIO}/cosmere`,
    imagen: "/proyectos/cosmere.webp",
  },
  {
    titulo: "Mi Archivo",
    tipo: "WEB",
    estado: "Online",
    descripcion:
      "CRUD con las películas, series, anime y libros que he visto, con nota. Incluye un panel para que me recomienden cosas.",
    tecnologias: ["Next.js", "Server Actions", "PostgreSQL (Neon)"],
    enlace: "/Mi_cultura",
    codigo: `${CODIGO_PORTFOLIO}/Mi_cultura`,
    imagen: "/proyectos/archivo.webp",
  },
];

const OTROS: Proyecto[] = [
  {
    titulo: "Fotos repetidas",
    tipo: "APP",
    estado: "Descargable",
    descripcion:
      "Programa de Windows que busca fotos duplicadas o parecidas en varias carpetas y ayuda a quitar las que sobran. Todo en local.",
    tecnologias: ["Python", "tkinter", "Pillow"],
    enlace: "https://github.com/angelmaza/FotosDuplicadas/raw/main/FotosRepetidas.exe",
    codigo: "https://github.com/angelmaza/FotosDuplicadas",
  },
  {
    titulo: "Torneo de ajedrez",
    tipo: "APP",
    estado: "Online",
    descripcion: "Liguilla por sistema suizo con desempates y eliminatoria final. Vista pública y panel de organización.",
    tecnologias: ["Next.js", "PostgreSQL (Neon)"],
    enlace: "/ajedrez",
    codigo: `${CODIGO_PORTFOLIO}/ajedrez`,
  },
  {
    titulo: "Proyecto Logístico",
    tipo: "CODE",
    estado: "Solo código",
    descripcion: "Simula una logística: recepciones, salida de pedidos, stock y referencias.",
    enlace: "https://github.com/angelmaza/Proyecto_Logistico",
  },
  {
    titulo: "Shop Landing Page",
    tipo: "WEB",
    estado: "En proceso",
    descripcion: "Landing page para una tienda.",
    enlace: "/Vane",
    codigo: `${CODIGO_PORTFOLIO}/Vane`,
  },
];

const atributosEnlace = (url: string) =>
  url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

function Tarjeta({ proyecto, numero, destacada }: { proyecto: Proyecto; numero: number; destacada?: boolean }) {
  return (
    <article className={`tarjeta-proyecto borde-pixel ${destacada ? "destacada" : ""}`}>
      {proyecto.imagen && (
        <Image
          className="captura"
          src={proyecto.imagen}
          alt={`Captura de ${proyecto.titulo}`}
          width={960}
          height={270}
          sizes="(max-width: 800px) 100vw, 540px"
        />
      )}
      <div className="cabecera-tarjeta">
        <span className="etiqueta-proyecto">[ {String(numero).padStart(2, "0")} ]</span>
        <span className="estados">
          <span className={`estado ${proyecto.estado === "En proceso" ? "en-proceso" : ""}`}>{proyecto.estado}</span>
          <span className="tipo-proyecto">{proyecto.tipo}</span>
        </span>
      </div>
      <h3>
        <a className="enlace-tarjeta" href={proyecto.enlace} {...atributosEnlace(proyecto.enlace)}>
          {proyecto.titulo}
        </a>
      </h3>
      <p>{proyecto.descripcion}</p>
      {(proyecto.tecnologias || proyecto.codigo) && (
        <div className="pie-tarjeta">
          {proyecto.tecnologias && (
            <ul className="tecnologias">
              {proyecto.tecnologias.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          {proyecto.codigo && (
            <a className="enlace-codigo" href={proyecto.codigo} target="_blank" rel="noopener noreferrer">
              Código ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export default function Inicio() {
  return (
    <div className="inicio">
      <div className="fondo-decorado" aria-hidden="true"></div>
      <div className="ruido"></div>

      <nav className="barra-acciones" aria-label="Accesos">
        <div className="acciones-hero">
          <a href="#proyectos" className="boton">Ver proyectos</a>
          <a href="/cv" className="boton boton-alterno">CV</a>
          <a href={LINKEDIN} className="boton boton-neutro" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={GITHUB} className="boton boton-neutro" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </nav>


      <header className="hero">
        <div className="caja-hero borde-pixel">
          <p className="etiqueta">PORTFOLIO // DESARROLLADOR DE SOFTWARE</p>
          <h1>Ángel Mazarías Salgado</h1>
          <p className="subtitulo">
            Desarrollo y doy soporte a software logístico con C#, Blazor y SQL Server. Aquí está lo que construyo por mi cuenta.
          </p>
          <p className="contacto-hero">
            <a href={`mailto:${CORREO}`}>{CORREO}</a>
          </p>

        </div>
      </header>

      <main className="contenedor">
        <section id="proyectos" className="seccion">
          <div className="titulo-seccion">
            <span className="punto-pixel"></span>
            <h2>Mis proyectos</h2>
          </div>

          <div className="rejilla-destacados">
            {DESTACADOS.map((p, i) => <Tarjeta key={p.titulo} proyecto={p} numero={i + 1} destacada />)}
          </div>

          <h3 className="subtitulo-seccion">Otros proyectos</h3>
          <div className="rejilla-proyectos">
            {OTROS.map((p, i) => <Tarjeta key={p.titulo} proyecto={p} numero={DESTACADOS.length + i + 1} />)}
          </div>
        </section>

        <section id="sobre-mi" className="seccion sobre-mi">
          <div className="titulo-seccion">
            <span className="punto-pixel"></span>
            <h2>Sobre mí</h2>
          </div>

          <div className="tarjeta-sobre-mi borde-pixel">
            <p>
              Hola, soy <strong>Ángel Mazarías Salgado</strong>. Desarrollador de software con una base técnica en el ecosistema .NET (C#, Blazor) y bases de datos relacionales. Actualmente trabajo en soporte de desarrollo para sistemas logísticos, gestionando incidencias en el software.
            </p>

            <p>
              Cuento con más de 5 años de experiencia previa en la gestión de proyectos multifuncionales, lo que me ha aportado una mentalidad analítica, adaptabilidad y capacidad resolutiva bajo presión.
            </p>

            <div className="etiquetas-sobre-mi">
              <span>Inglés (B2)</span>
              <span>C# .NET</span>
              <span>Blazor</span>
              <span>SQL Server</span>
              <span>PHP</span>
              <span>JavaScript</span>
              <span>Python</span>
              <span>Git</span>
              <span>Herramientas IA</span>
            </div>

            <p className="mas-sobre-mi">
              Más detalle en mi <a href="/cv">CV</a> y en <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>.
            </p>
          </div>
        </section>
      </main>

      <footer className="pie">
        <p>© {new Date().getFullYear()} Ángel Mazarías Salgado</p>
        <nav className="enlaces-pie" aria-label="Contacto">
          <a href={`mailto:${CORREO}`}>Correo</a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </footer>
    </div>
  );
}
