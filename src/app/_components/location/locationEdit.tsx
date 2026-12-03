"use client";

import { LocationForm } from "~/app/_components/location/locationForm";
import { Button } from "~/app/_components/ui/button/button";
import { toast } from "~/app/_components/ui/toast/toast";

import provinces from "~/app/data/provinces";
import states from "~/app/data/states";
import territories from "~/app/data/territories";

import { api, type RouterInputs } from "~/trpc/react";

type Location = RouterInputs["location"]["create"];

export function LocationEdit({ id }: { id: number }) {
  const utils = api.useUtils();

  const [location] = api.location.getById.useSuspenseQuery({ id });

  const updateLocation = api.location.update.useMutation({
    onSuccess: async () => {
      toast({
        title: "Location updated",
        description: "Location updated successfully",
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

  const onSubmit = async (location: Location) => {
    const locationToUpdate = { ...location, id };
    await updateLocation.mutateAsync(locationToUpdate);
  };

  return (
    <div className="flex flex-col md:gap-4 gap-2">
      <LocationForm
        location={location}
        onSubmit={(location) => onSubmit(location)}
        provinces={provinces}
        states={states}
        territories={territories}
      />

      <Button
        disabled={updateLocation.isPending}
        form="location-form"
        label={updateLocation.isPending ? "Updating" : "Update"}
        type="submit"
      />
    </div>
  );
}
