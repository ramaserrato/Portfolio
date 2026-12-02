import { useRef } from "react";
import { ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import { GithubIcon } from "./icons";

export default function ProyectoCard({ proyecto }) {
  const { t } = useTranslation();
  const wrapperRef = useRef(null);

  // Guarda la posición del cursor (relativa a la card) en variables CSS,
  // sin re-renderizar el componente en cada movimiento.
  const seguirCursor = (e) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={wrapperRef}
      onMouseEnter={seguirCursor}
      onMouseMove={seguirCursor}
      className="relative group hover:z-20"
    >
      {/* Imagen flotante: aparece arriba del cursor, fuera de la card */}
      {proyecto.imagen && (
        <div
          style={{ left: "var(--x)", top: "var(--y)" }}
          className="pointer-events-none absolute z-20 w-72 aspect-video -translate-x-1/2 -translate-y-[calc(100%+16px)] rounded-xl overflow-hidden border border-white/10 shadow-2xl opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-[opacity,scale] duration-300"
        >
          <img
            src={proyecto.imagen}
            alt={proyecto.titulo}
            className="w-full h-full object-cover"
          />
        </div>
      )}

    <div className="relative bg-(--color-bg-card)/80 backdrop-blur-sm rounded-2xl border border-white/10 flex flex-col overflow-hidden hover:border-(--color-accent)/70 hover:shadow-[0_40px_120px_-80px_rgba(242,166,90,0.9)] transition-all duration-500">

      {/* Contenido */}
      <div className="p-6 flex flex-col gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-(--color-text) tracking-tight">{proyecto.titulo}</h3>
          <p className="text-sm text-(--color-text-secondary) mt-2 leading-relaxed">
            {proyecto.descripcion}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {proyecto.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-custom text-xs font-medium px-2.5 py-1 rounded-full border border-(--color-accent-secondary)/40 text-(--color-accent-secondary)"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4 mt-auto pt-2">
          {proyecto.repo && (
            <a
              href={proyecto.repo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-sm font-medium text-(--color-text-secondary) hover:text-(--color-text) transition-colors"
            >
              <GithubIcon size={16} />
              {t("modal.repositorio")}
            </a>
          )}
          {proyecto.demo && (
            <a
              href={proyecto.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-sm font-medium text-(--color-text-secondary) hover:text-(--color-text) transition-colors"
            >
              <ExternalLink size={16} />
              Demo
            </a>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}