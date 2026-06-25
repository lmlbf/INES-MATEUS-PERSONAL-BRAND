"use client";

import { type CSSProperties, useEffect, useMemo, useState } from "react";

type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  detail: string;
  image: string;
  secondary: string;
  accent: string;
  tags: string[];
};

const projects: Project[] = [
  {
    id: "brisa",
    index: "01",
    title: "BRISA",
    kicker: "Mobiliario sostenible",
    description:
      "Una marca de mobiliario con identidad, producto y presencia digital, construida alrededor de materiales reciclados y formas inspiradas en el mar.",
    detail:
      "Del concepto a la coleccion: silla, mesa y lampara con una narrativa visual coherente y una seleccion material responsable.",
    image: "/projects/brisa-lamp.webp",
    secondary: "/projects/brisa-materials.webp",
    accent: "#2fb7b0",
    tags: ["Branding", "Producto", "Sostenibilidad"],
  },
  {
    id: "zopebag",
    index: "02",
    title: "ZOPEBAG",
    kicker: "Sistema inteligente",
    description:
      "Solucion automatizada para mejorar la experiencia del pasajero en trenes de alta velocidad, optimizando seguridad, accesibilidad y flujo.",
    detail:
      "Un robot autonomo reconoce al usuario, recibe la maleta, detecta sus dimensiones y la almacena de forma segura.",
    image: "/projects/zopebag-hero.webp",
    secondary: "/projects/zopebag-front.webp",
    accent: "#7aa8ff",
    tags: ["UX", "Ergonomia", "Sistema"],
  },
  {
    id: "idbotic",
    index: "03",
    title: "ID Botic",
    kicker: "Carcasa tecnica",
    description:
      "Diseno de carcasas para un dispositivo de comunicacion sensible, equilibrando robustez, ergonomia y lectura visual profesional.",
    detail:
      "Dos lenguajes para un mismo nucleo: una version tactica de alta resistencia y una version civil mas ligera y urbana.",
    image: "/projects/idbotic-shell.webp",
    secondary: "/projects/idbotic-detail.webp",
    accent: "#c7ff4f",
    tags: ["3D", "Proteccion", "Fabricacion"],
  },
  {
    id: "hawaiian",
    index: "04",
    title: "Hawaiian Tropic",
    kicker: "Packaging recargable",
    description:
      "Linea solar con envases reutilizables y compactos, pensada para reducir impacto ambiental sin perder expresividad de marca.",
    detail:
      "Una propuesta que une eco diseno, estrategia de lanzamiento y una experiencia de producto practica para viaje.",
    image: "/projects/hawaiian-line.webp",
    secondary: "/projects/hawaiian-kit.webp",
    accent: "#ff7d4b",
    tags: ["Packaging", "Eco diseno", "Marketing"],
  },
  {
    id: "balamku",
    index: "05",
    title: "Tequila Balamkú",
    kicker: "Envase premium",
    description:
      "Botella de tequila con narrativa cultural y sostenible, inspirada en el cenote Balamku y el simbolismo maya.",
    detail:
      "El vidrio transparente convierte la estructura interior en parte del relato, mientras el packaging secundario refuerza el caracter premium.",
    image: "/projects/balamku-bottle.webp",
    secondary: "/projects/balamku-box.webp",
    accent: "#f3b348",
    tags: ["Envase", "Narrativa", "Premium"],
  },
];

const capabilities = [
  "Ideacion y concepto",
  "Modelado 3D",
  "Renderizado",
  "Branding",
  "Packaging",
  "UX/UI",
  "Materialidad",
  "Presentacion visual",
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const activeProject = useMemo(() => projects[active], [active]);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.18 },
    );

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-project-index"));
            setActive(index);
          }
        });
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: 0.01 },
    );

    document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
    document
      .querySelectorAll("[data-project-index]")
      .forEach((item) => chapterObserver.observe(item));

    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      chapterObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <main>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className="site-header" aria-label="Navegacion principal">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <span>IM</span>
          <strong>Inés Mateus</strong>
        </a>
        <nav>
          <a href="#proyectos">Proyectos</a>
          <a href="#metodo">Método</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <img className="hero-texture ocean" src="/projects/texture-ocean.webp" alt="" />
        <img className="hero-texture sand" src="/projects/texture-sand.webp" alt="" />
        <div className="hero-copy reveal is-visible">
          <p className="eyebrow">Diseño industrial · Producto · Experiencia</p>
          <h1>Inés Mateus Lombardo</h1>
          <p>
            Diseño industrial y desarrollo de producto para transformar ideas en
            piezas funcionales, sostenibles y visualmente memorables.
          </p>
          <div className="hero-actions" aria-label="Acciones principales">
            <a href="#proyectos">Ver proyectos</a>
            <a href="mailto:ines.mateuslomb@gmail.com">Contactar</a>
          </div>
        </div>
        <div className="hero-stage" aria-hidden="true">
          <img className="hero-object hero-object-a" src="/projects/brisa-chair.webp" alt="" />
          <img className="hero-object hero-object-b" src="/projects/idbotic-shell.webp" alt="" />
          <img className="hero-object hero-object-c" src="/projects/balamku-bottle.webp" alt="" />
        </div>
      </section>

      <section className="intro-band">
        <div className="intro-grid">
          <div className="portrait-wrap reveal">
            <img src="/projects/portrait.webp" alt="Retrato de Inés Mateus Lombardo" />
          </div>
          <div className="intro-copy reveal">
            <p className="eyebrow">Perfil</p>
            <h2>Una mirada creativa con estructura técnica.</h2>
            <p>
              Inés trabaja desde la ideación hasta la representación final,
              combinando sensibilidad formal, pensamiento funcional y una base
              técnica de modelado, renderizado, comunicación visual y UX/UI.
            </p>
          </div>
          <div className="intro-note reveal">
            <span>Madrid</span>
            <strong>Abierta a nuevos entornos de ingeniería, diseño y producto.</strong>
          </div>
        </div>
      </section>

      <section className="story" id="proyectos">
        <div className="story-canvas" style={{ "--accent": activeProject.accent } as CSSProperties}>
          <div className="sticky-product">
            <div className="product-meta">
              <span>{activeProject.index}</span>
              <p>{activeProject.kicker}</p>
            </div>
            <div className="product-orbit" aria-hidden="true" />
            <img className="product-main" src={activeProject.image} alt="" />
            <img className="product-secondary" src={activeProject.secondary} alt="" />
            <div className="project-rail" aria-label="Proyectos">
              {projects.map((project, index) => (
                <a
                  key={project.id}
                  href={`#${project.id}`}
                  className={index === active ? "is-active" : ""}
                  aria-label={project.title}
                >
                  <span>{project.index}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="story-copy">
          <div className="section-heading reveal">
            <p className="eyebrow">Portfolio seleccionado</p>
            <h2>Scroll como recorrido por piezas, sistemas y marcas.</h2>
          </div>
          {projects.map((project, index) => (
            <article
              className="project-chapter reveal"
              id={project.id}
              key={project.id}
              data-project-index={index}
            >
              <span className="chapter-index">{project.index}</span>
              <p className="eyebrow">{project.kicker}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="chapter-detail">{project.detail}</p>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="method" id="metodo">
        <div className="method-heading reveal">
          <p className="eyebrow">Método</p>
          <h2>De la intuición visual a una propuesta presentable.</h2>
        </div>
        <div className="method-grid">
          {[
            ["01", "Observar", "Detectar necesidades reales, contexto de uso y oportunidades de mejora."],
            ["02", "Dar forma", "Convertir ideas en sistemas, productos, materiales y lenguaje visual."],
            ["03", "Representar", "Comunicar la propuesta con renders, prototipos, marca y experiencia digital."],
          ].map(([number, title, text]) => (
            <article className="method-card reveal" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="capability-marquee" aria-label="Competencias">
          <div>
            {[...capabilities, ...capabilities].map((item, index) => (
              <span key={`${item}-${index}`}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contacto">
        <div className="contact-inner reveal">
          <p className="eyebrow">Contacto</p>
          <h2>Producto con intención, marca con memoria.</h2>
          <p>
            Disponible para colaboraciones, prácticas, proyectos de producto,
            branding, packaging y visualización 3D.
          </p>
          <a href="mailto:ines.mateuslomb@gmail.com">ines.mateuslomb@gmail.com</a>
        </div>
      </section>
    </main>
  );
}
