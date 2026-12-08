"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { LocationForm } from "~/app/_components/location/locationForm";
import { Button } from "~/app/_components/ui/button/button";

import provinces from "~/app/data/provinces";
import states from "~/app/data/states";
import territories from "~/app/data/territories";

import { api, type RouterInputs } from "~/trpc/react";

type Location = RouterInputs["location"]["create"];

export function LocationEdit({ id }: { id: number }) {
  const utils = api.useUtils();
  const toastManager = BaseToast.useToastManager();

  const [location] = api.location.getById.useSuspenseQuery({ id });

  const updateLocation = api.location.update.useMutation({
    onSuccess: async () => {
      toastManager.add({
        title: `Location updated`,
        description: "Location updated successfully",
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

  const onSubmit = async (location: Location) => {
    const locationToUpdate = { ...location, id };
    await updateLocation.mutateAsync(locationToUpdate);
  };

  return (
    <div className="flex flex-col lg:gap-4 gap-2">
      <LocationForm
        location={location}
        onSubmit={(location) => onSubmit(location)}
        provinces={provinces}
        states={states}
        territories={territories}
      />

      <div className="flex justify-end">
        <Button
          disabled={updateLocation.isPending}
          form="location-form"
          label={updateLocation.isPending ? "Updating" : "Update"}
          type="submit"
        />
      </div>
    </div>
  );
}
