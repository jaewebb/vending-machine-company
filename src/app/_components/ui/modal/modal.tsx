"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { tv } from "tailwind-variants";
import { Button } from "~/app/_components/ui/button/button";
import type { ModalPayload } from "~/app/types/modalPayload";
import styles from "./modal.module.css";

interface ModalProps<Payload = ModalPayload> {
  children: ReactNode;
  confirmLabel?: string;
  description?: string;
  formId?: string;
  handle: Dialog.Handle<Payload>;
  isPending?: boolean;
  size?: "sm" | "md" | "lg";
  title: string;
  onConfirm?: (payload: Payload) => void;
}

const modal = tv({
  base: [
    "bg-slate-50 text-primary border border-slate-900 shadow-md lg:p-4 p-2 w-full xl:mt-14 lg:mx-auto m-0",
    styles.Popup,
  ],
  variants: {
    size: {
      sm: "xl:max-w-1/4",
      md: "xl:max-w-1/3",
      lg: "xl:max-w-2/3",
    },
  },
});

const backdrop = tv({
  base: ["fixed inset-0 bg-slate-950 opacity-50", styles.Backdrop],
});

export function Modal({
  children,
  confirmLabel,
  description,
  formId,
  handle,
  isPending,
  onConfirm,
  size,
  title,
}: ModalProps) {
  return (
    <Dialog.Root handle={handle}>
      {({ payload }) => (
        <Dialog.Portal>
          <Dialog.Backdrop className={backdrop()} />
          <Dialog.Viewport className="fixed inset-0 overflow-y-auto overscroll-contain">
            <Dialog.Popup className={modal({ size })}>
              <div>
                <div className="flex justify-between pb-5">
                  <Dialog.Title className="text-2xl">{title}</Dialog.Title>
                  <Dialog.Close className="cursor-pointer">
                    <X />
                  </Dialog.Close>
                </div>
                {description && <Dialog.Description>{description}</Dialog.Description>}
                <div className="lg:py-4 py-2">{children}</div>
              </div>
              <div className="flex justify-end lg:gap-4 gap-2 lg:mt-4 mt-2">
                <Dialog.Close
                  render={
                    <Button
                      kind="outline"
                      label="Cancel"
                      onClick={() => {
                        handle.close();
                      }}
                    />
                  }
                >
                  Cancel
                </Dialog.Close>

                {confirmLabel && onConfirm && (
                  <Dialog.Close
                    render={
                      <Button
                        disabled={isPending}
                        label={confirmLabel}
                        onClick={async () => {
                          if (payload) await onConfirm(payload);
                          handle.close();
                        }}
                      />
                    }
                  >
                    Confirm
                  </Dialog.Close>
                )}

                {confirmLabel && formId && (
                  <Button form={formId} label={confirmLabel} type="submit" />
                )}
              </div>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      )}
    </Dialog.Root>
  );
}
