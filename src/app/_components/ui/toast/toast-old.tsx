"use client";

import { CircleCheck, CircleExclamationPoint, CircleX, Info } from "lucide-react";
import { toast as sonnerToast } from "sonner";
import { tv } from "tailwind-variants";

type ToastType = "success" | "info" | "warning" | "error";

interface ToastProps {
  id: string | number;
  title: string;
  description: string;
  toastType: ToastType;
}

export function toast(toast: Omit<ToastProps, "id">) {
  return sonnerToast.custom((id) => (
    <Toast
      description={toast.description}
      id={id}
      title={toast.title}
      toastType={toast.toastType}
    />
  ));
}

const toastClasses = tv({
  base: "flex rounded-sm bg-white shadow-lg ring-1 ring-black/5 w-full md:max-w-91 lg:p-4 p-2",
  variants: {
    type: {
      error: "bg-red-50 text-red-800",
      info: "bg-sky-50 text-sky-800",
      success: "bg-lime-50 text-lime-900",
      warning: "bg-yellow-50 text-yellow-900",
    },
  },
  defaultVariants: {
    type: "info",
  },
});

function Toast(props: ToastProps) {
  const { title, description, toastType } = props;

  return (
    <div className={toastClasses({ type: toastType })}>
      <div className="flex flex-1 lg:gap-4 gap-2">
        <div>
          {toastType === "success" && <CircleCheck />}
          {toastType === "info" && <Info />}
          {toastType === "warning" && <CircleExclamationPoint />}
          {toastType === "error" && <CircleX />}
        </div>
        <div className="w-full lg:gap-2 gap-1">
          <p className="font-semibold">{title}</p>
          <p className="mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
}
