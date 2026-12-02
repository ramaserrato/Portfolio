import { useState } from "react";
import { useTranslation } from "react-i18next";
import Carrusel from "../components/carrusel";
import Texto from "../components/Texto";

export default function MovieReviewsModal() {
  const { t } = useTranslation();
  const [expandido, setExpandido] = useState(false);

  const imagenes = [
    { src: "/movieReviews/movieReviews1.jpg", epigrafe: t("moviereviews.epigrafe1") },
    { src: "/movieReviews/movieReviews2.jpg", epigrafe: t("moviereviews.epigrafe2") },
    { src: "/movieReviews/movieReviews3.jpg", epigrafe: t("moviereviews.epigrafe3") },
    { src: "/movieReviews/movieReviews4.jpg", epigrafe: t("moviereviews.epigrafe4") },
    { src: "/movieReviews/movieReviews5.jpg", epigrafe: t("moviereviews.epigrafe5") },
    { src: "/movieReviews/movieReviews6.jpg", epigrafe: t("moviereviews.epigrafe6") },
  ];

  return (
    <div className="p-6 flex flex-col gap-6">
      <div className="pr-8">
        <h2 className="font-display text-2xl font-bold text-(--color-text)">MovieReviews</h2>
        <div className="flex flex-wrap gap-2 mt-2">
          {["FastAPI", "Python", "Scikit-learn", "SQLite", "Uvicorn", "Svelte"].map((tech) => (
            <span key={tech} className="font-mono-custom text-xs px-2.5 py-1 rounded-full bg-(--color-accent-secondary)/15 text-(--color-accent-secondary)">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <p className="text-(--color-text-secondary) leading-relaxed text-sm text-justify">
        <Texto k="moviereviews.origen" />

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
            <Texto k="moviereviews.motor" />
            <br /><br />
            <Texto k="moviereviews.arquitectura" />
            <br /><br />
            <Texto k="moviereviews.pendientes" />
          </>
        )}
      </p>

      <Carrusel imagenes={imagenes} />
    </div>
  );
}