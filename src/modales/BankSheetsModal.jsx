import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { useTranslation } from "react-i18next";
import Carrusel from "../components/carrusel";
import Texto from "../components/Texto";

export default function BankSheetsModal() {
  const { t } = useTranslation();
  const [expandido, setExpandido] = useState(false);

  const imagenes = [
    { src: "/bankSheets/banksheets1.jpg", epigrafe: t("banksheets.epigrafe1") },
    { src: "/bankSheets/dashboard.mp4", epigrafe: t("banksheets.epigrafe2"), tipo: "video" },
    { src: "/bankSheets/extract-pdf.mp4", epigrafe: t("banksheets.epigrafe3"), tipo: "video" },
    { src: "/bankSheets/conciliacion.mp4", epigrafe: t("banksheets.epigrafe4"), tipo: "video" },
    { src: "/bankSheets/inversiones.mp4", epigrafe: t("banksheets.epigrafe5"), tipo: "video" },
  ];

  return (
    <div className="p-6 flex flex-col gap-6">
      <div className="pr-8">
        <h2 className="font-display text-2xl font-bold text-(--color-text)">BankSheets</h2>
        <div className="flex flex-wrap gap-2 mt-2">
          {["Python", "FastAPI", "IA", "Node", "TypeScript", "React", "Vite", "Docker", "PostgreSQL", "Redis", "Stripe"].map((tech) => (
            <span key={tech} className="font-mono-custom text-xs px-2.5 py-1 rounded-full bg-(--color-accent-secondary)/15 text-(--color-accent-secondary)">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <p className="text-(--color-text-secondary) leading-relaxed text-sm text-justify">
        <Texto k="banksheets.origen" />
        <br /><br />
        <Texto k="banksheets.problema" />

        {!expandido && (
          <>
            {" "}
            <button
              type="button"
              onClick={() => setExpandido(true)}
              className="text-(--color-text-secondary)/50 font-bold hover:text-(--color-accent) cursor-pointer"
            >
              {t("modal.leerMas")}
            </button>
          </>
        )}

        {expandido && (
          <>
            <br /><br />
            <Texto k="banksheets.motor" />
            <br /><Texto k="banksheets.tarea1" />
            <br /><Texto k="banksheets.tarea2" />
            <br /><Texto k="banksheets.tarea3" />
            <br /><br />
            <Texto k="banksheets.stack" />
          </>
        )}
      </p>

      <Carrusel imagenes={imagenes} />

      <div className="flex gap-4 pt-2 border-t border-white/10">
        <a
          href="https://banksheets.online"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-(--color-text-secondary) hover:text-(--color-accent)"
        >
          <ExternalLink size={16} />
          {t("modal.pagina")}
        </a>
      </div>
    </div>
  );
}