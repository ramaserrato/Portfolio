import { X } from "lucide-react";

export default function Modal({ proyecto, onClose }) {
  if (!proyecto) return null;
  const Contenido = proyecto.modal;

  return (
    <div
      className="modal-backdrop fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="modal-panel bg-(--color-bg) border border-white/10 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto overflow-x-hidden relative shadow-[0_0_120px_-30px_rgba(242,166,90,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decoración: brillo de color y línea superior en degradé */}
        <div className="modal-glow" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-(--color-accent)/70 to-transparent" />

        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-(--color-text-secondary) hover:text-(--color-accent) hover:rotate-90 transition-transform duration-300 cursor-pointer z-10"
        >
          <X size={20} />
        </button>
        <div className="modal-content relative">
          <Contenido onClose={onClose} />
        </div>
      </div>
    </div>
  );
}