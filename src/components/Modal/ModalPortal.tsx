// src/components/modal/ModalPortal.tsx
import { ReactNode } from "react";
import { createPortal } from "react-dom";

interface Props {
  children: ReactNode;
}

export default function ModalPortal({ children }: Props) {
  const el = document.getElementById("modal-root");
  if (!el) return null;
  return createPortal(children, el);
}
