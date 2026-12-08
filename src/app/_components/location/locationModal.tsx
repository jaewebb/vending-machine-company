"use client";

import type { Dialog } from "@base-ui/react/dialog";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { LocationForm } from "~/app/_components/location/locationForm";
import { Modal } from "~/app/_components/ui/modal/modal";
import provinces from "~/app/data/provinces";
import states from "~/app/data/states";
import territories from "~/app/data/territories";
import type { ModalPayload } from "~/app/types/modalPayload";

import { api, type RouterInputs } from "~/trpc/react";

type Location = RouterInputs["location"]["create"];

interface LocationModalProps<Payload = ModalPayload> {
  confirmLabel: string;
  handle: Dialog.Handle<Payload>;
  onConfirm?: (payload: Payload) => void
}

export function LocationModal({ handle, confirmLabel, onConfirm }: LocationModalProps) {
  const utils = api.useUtils();
  const toastManager = BaseToast.useToastManager();

  const createLocation = api.location.create.useMutation({
    onSuccess: async () => {
      toastManager.add({
        title: `Location created`,
        description: "Location created successfully",
        timeout: 2000,
        type: "success",
      });

      await utils.location.invalidate();
    },
    onError: (error) => {
      toastManager.add({
        title: `An error occurred`,
        description: error.message,
        timeout: 2000,
        type: "error",
      });
    },
  });

  async function onSubmit(location: Location) {
    await createLocation.mutateAsync(location);

    handle.close();
  }

  return (
    <Modal
      confirmLabel={confirmLabel}
      formId="location-form"
      handle={handle}
      isPending={createLocation.isPending}
      onConfirm={onConfirm}
      size="lg"
      title={"Add Location"}
    >
      <LocationForm
        onSubmit={(location) => onSubmit(location)}
        provinces={provinces}
        states={states}
        territories={territories}
      />
    </Modal>
  );
}
