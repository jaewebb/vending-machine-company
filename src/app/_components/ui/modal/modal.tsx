"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { Button } from "~/app/_components/ui/button/button";
import type { ReactNode } from "react";
import styles from "./modal.module.css";
import type { ModalPayload } from "~/app/types/modalPayload";

interface ModalProps<Payload = ModalPayload> {
  children: ReactNode;
  confirmLabel?: string;
  description?: string;
  formId?: string;
  handle: Dialog.Handle<Payload>;
  isPending?: boolean;
  id?: string;
  size?: "sm" | "md" | "lg";
  title: string;
  onConfirm?: (payload: Payload) => void
}

export function Modal({ children, confirmLabel, description, formId, handle, isPending, onConfirm, title }: ModalProps) {
  return (
    <Dialog.Root handle={handle}>
      {({ payload }) => (
        <Dialog.Portal>
          <Dialog.Backdrop className={styles.Backdrop} />
          <Dialog.Viewport className={styles.Viewport}>
            <Dialog.Popup
              className={`${styles.Popup} lg:p-4 p-2 lg:max-w-fit w-full lg:mt-14 lg:m-auto m-0`}
            >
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
                   <Dialog.Close
                    render={
                      <Button
                        label={confirmLabel}
                        type="submit"
                        form={formId}
                      />
                    }
                  >
                    Submit
                  </Dialog.Close>
                )}
              </div>
            </Dialog.Popup>
          </Dialog.Viewport>
        </Dialog.Portal>
      )}
      </Dialog.Root>
  );
}
