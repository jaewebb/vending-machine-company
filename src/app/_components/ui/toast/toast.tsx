"use client";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { CircleCheck, CircleExclamationPoint, CircleX, Info } from "lucide-react";
import { tv } from "tailwind-variants";
import styles from "./toast.module.css";

type ToastType = "success" | "info" | "warning" | "error";

const toastClasses = tv({
  base: [
    `
    rounded-sm shadow-md ring-1 lg:p-4 p-2
    absolute right-0 mx-auto my-0 bottom-0 left-auto mr-0 select-none cursor-default
  `,
    styles.Toast,
  ],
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

const content = tv({
  base: ["flex items-center gap-4 overflow-hidden", styles.Content],
});

export function Toast() {
  const { toasts } = BaseToast.useToastManager();

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className="fixed z-1 lg:w-96 min-w-full mx-auto my-0 bottom-4 right-4 left-auto top-auto">
        {toasts.map((toast) => (
          <BaseToast.Root
            className={toastClasses({ type: (toast.type as ToastType) ?? "info" })}
            key={toast.id}
            toast={toast}
          >
            <BaseToast.Content className={content()}>
              {toast.type === "success" && <CircleCheck />}
              {toast.type === "info" && <Info />}
              {toast.type === "warning" && <CircleExclamationPoint />}
              {toast.type === "error" && <CircleX />}
              <div className="flex flex-col gap-1 min-w-0 flex-1">
                <BaseToast.Title className="font-bold text-sm/5 m-0" />
                <BaseToast.Description className="text-sm/5 m-0" />
              </div>
              <BaseToast.Action />
              <BaseToast.Close
                className={`
                flex shrink-0 justify-center items-center gap-2 h-8 text-sm/4 font-normal whitespace-nowrap
                focus-visible:outline-solid focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-input-foreground
              `}
              />
            </BaseToast.Content>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
}
