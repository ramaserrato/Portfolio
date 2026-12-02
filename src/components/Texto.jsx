import { Trans } from "react-i18next";

// Etiquetas que se pueden usar dentro de los textos de src/locales/*.json
const ETIQUETAS = {
  hl: <span className="text-(--color-accent-secondary)" />, // resaltado (turquesa)
  dest: <span className="text-(--color-text)" />,           // destacado (blanco)
  pos: <span className="text-green-400" />,
  neg: <span className="text-red-400" />,
};

// Muestra una clave traducida que puede contener esas etiquetas, ej: "Soy <hl>full-stack</hl>."
export default function Texto({ k }) {
  return <Trans i18nKey={k} components={ETIQUETAS} />;
}
