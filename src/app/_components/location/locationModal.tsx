"use client";

import { LocationForm } from "~/app/_components/location/locationForm";
import { Button } from "~/app/_components/ui/button/button";
import { Modal } from "~/app/_components/ui/modal/modal";
import { toast } from "~/app/_components/ui/toast/toast";

import provinces from "~/app/data/provinces";
import states from "~/app/data/states";
import territories from "~/app/data/territories";

import { api, type RouterInputs } from "~/trpc/react";

type Location = RouterInputs["location"]["create"];

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LocationModal({ isOpen, onClose }: LocationModalProps) {
  const utils = api.useUtils();

  const createLocation = api.location.create.useMutation({
    onSuccess: async () => {
      toast({
        title: "Location created",
        description: "Location created successfully",
        toastType: "success",
      });

      await utils.location.invalidate();
    },
    onError: (error) => {
      toast({
        title: "An error occurred",
        description: error.message,
        toastType: "error",
      });
    },
  });

  async function onSubmit(location: Location) {
    await createLocation.mutateAsync(location);

    onClose();
  }

  return (
    <Modal
      footer={
        <Button
          disabled={createLocation.isPending}
          form="location-form"
          label={createLocation.isPending ? "Adding" : "Add"}
          type="submit"
        />
      }
      isOpen={isOpen}
      onClose={onClose}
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
