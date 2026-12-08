"use client";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { CircleCheck, CircleExclamationPoint, CircleX, Info } from "lucide-react";
import { tv } from "tailwind-variants";
import styles from "./toast.module.css";

type ToastType = "success" | "info" | "warning" | "error";

const toastClasses = tv({
  base: ["rounded-sm shadow-md ring-1 lg:p-4 p-2", styles.Toast],
  variants: {
    type: {
      error: "bg-red-50 text-red-800 ring-red-800",
      info: "bg-sky-50 text-sky-800 ring-sky-800",
      success: "bg-lime-50 text-lime-900 ring-lime-800",
      warning: "bg-yellow-50 text-yellow-900 ring-yellow-800",
    },
  },
  defaultVariants: {
    type: "info",
  },
});

export function Toast() {
  const { toasts } = BaseToast.useToastManager();

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className={styles.Viewport}>
        {toasts.map((toast) => (
          <BaseToast.Root
            className={toastClasses({ type: (toast.type as ToastType) ?? "info" })}
            key={toast.id}
            toast={toast}
          >
            <BaseToast.Content className={styles.Content}>
              {toast.type === "success" && <CircleCheck />}
              {toast.type === "info" && <Info />}
              {toast.type === "warning" && <CircleExclamationPoint />}
              {toast.type === "error" && <CircleX />}
              <div className={styles.Text}>
                <BaseToast.Title className={styles.Title} />
                <BaseToast.Description className={styles.Description} />
              </div>
              <BaseToast.Action />
              <BaseToast.Close className={styles.Close} />
            </BaseToast.Content>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}
