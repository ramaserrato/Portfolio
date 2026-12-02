import { useTranslation } from "react-i18next";
import Texto from "./components/Texto";

export function SobreMi() {
  const { t } = useTranslation();

  return (
    <section id="sobre-mi" className="section">
      <h2 className="anim-fade-up anim-delay-4 font-display text-xl text-(--color-text) mb-6">
        {t("sobreMi.titulo")}
      </h2>

      <div className="anim-fade-up anim-delay-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center">
        <div className="relative shrink-0">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-(--color-accent)/40 via-transparent to-(--color-accent-secondary)/40 blur-xl" />
          <img
            src="./fotoSerrato.jpeg"
            alt={t("sobreMi.fotoAlt")}
            className="relative w-64 h-80 sm:w-50 sm:h-70 rounded-3xl object-cover border border-white/10 shadow-[0_60px_120px_-80px_rgba(91,195,182,0.8)]"
          />
        </div>
        <p className="text-(--color-text-secondary) leading-relaxed text-left sm:text-justify ">
          <Texto k="sobreMi.intro" />
          <br /><br />
          <Texto k="sobreMi.perfil" />
          <br />
          {t("sobreMi.experiencia")}
          <br />
          {t("sobreMi.conocimientos")}
        </p>
      </div>
    </section>
  );
}