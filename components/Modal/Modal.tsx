import { useEffect, type ReactNode, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import css from "./Modal.module.css";
interface ModalProps {
  children: ReactNode;
  titleId?: string;
  onClose: () => void;
}
export default function Modal({
  children,
  onClose,
  titleId = "note-form-title",
}: ModalProps) {
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [onClose]);
  function closeOnBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }
  return createPortal(
    <div className={css.backdrop} onClick={closeOnBackdrop}>
      <div
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        {children}
      </div>
    </div>,
    document.getElementById("modal-root")!,
  );
}
