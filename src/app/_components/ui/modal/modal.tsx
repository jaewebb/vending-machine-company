"use client";

import { X } from "lucide-react";
import { type MouseEvent, type ReactNode, useEffect, useId, useRef } from "react";
import { tv } from "tailwind-variants";
import { Button } from "~/app/_components/ui/button/button";

interface ModalProps {
  children: ReactNode;
  footer: ReactNode;
  id?: string;
  isOpen: boolean;
  size?: "sm" | "md" | "lg";
  title: string;
  onClose: () => void;
}

const modal = tv({
  base: "open:flex flex-col bg-slate-50 text-primary backdrop:backdrop-blur-xs backdrop:overflow-hidden backdrop:overscroll-contain overscroll-contain shadow-md md:m-auto m-0 rounded-sm md:p-5 p-3 max-h-dvh overflow-hidden",
  variants: {
    size: {
      sm: "md:w-1/3 w-dvw max-w-dvw",
      md: "md:w-1/2 w-dvw max-w-dvw",
      lg: "2xl:w-3/4 w-dvw max-w-dvw",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export function Modal({ children, footer, id, isOpen, size = "md", title, onClose }: ModalProps) {
  const uid = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: this is a dialog. it is closable with esc.
    <dialog
      className={modal({ size })}
      id={id ?? uid}
      onClick={handleBackdropClick}
      onClose={onClose}
      ref={dialogRef}
    >
      <div className="flex justify-between pb-5">
        <h2 className="text-2xl">{title}</h2>
        <Button
          aria-label="Close modal"
          className="cursor-pointer"
          icon={<X />}
          kind="iconOnly"
          label="close"
          onClick={onClose}
        />
      </div>
      <div className="flex-1 lg:py-10 py-2 min-h-0 overflow-y-scroll overscroll-contain">{children}</div>
      <div className="flex justify-end pt-5">{footer}</div>
    </dialog>
  );
}
