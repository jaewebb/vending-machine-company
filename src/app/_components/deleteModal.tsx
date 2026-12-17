"use client";

import type { Dialog } from "@base-ui/react/dialog";
import { Modal } from "~/app/_components/ui/modal/modal";
import type { ModalPayload } from "~/app/types/modalPayload";

interface DeleteModalProps<Payload = ModalPayload> {
  confirmLabel: string;
  handle: Dialog.Handle<Payload>;
  id?: string;
  isPending: boolean;
  message: string;
  title: string;
  onConfirm?: (payload: Payload) => void;
}

export function DeleteModal({
  confirmLabel,
  handle,
  isPending,
  message,
  onConfirm,
  title,
}: DeleteModalProps) {
  return (
    <Modal
      confirmLabel={confirmLabel}
      handle={handle}
      isPending={isPending}
      onConfirm={onConfirm}
      size="sm"
      title={title}
    >
      <div>{message}</div>
    </Modal>
  );
}
