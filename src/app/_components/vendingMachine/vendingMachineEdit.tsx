"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { Button } from "~/app/_components/ui/button/button";
import { VendingMachineForm } from "~/app/_components/vendingMachine/vendingMachineForm";

import { api, type RouterInputs } from "~/trpc/react";

type VendingMachine = RouterInputs["vendingMachine"]["create"];

export function VendingMachineEdit({ id }: { id: number }) {
  const utils = api.useUtils();
  const toastManager = BaseToast.useToastManager();

  const [vendingMachine] = api.vendingMachine.getById.useSuspenseQuery({ id });

  const [locations] = api.location.getAll.useSuspenseQuery();
  const [ownerships] = api.ownership.getAll.useSuspenseQuery();
  const [statuses] = api.status.getAll.useSuspenseQuery();
  const [vendingMachineTypes] = api.vendingMachineType.getAll.useSuspenseQuery();

  const locationIdOptions = locations.map((l) => {
    return { label: l.name, value: l.id };
  });

  const ownershipOptions = ownerships.map((o) => {
    return { label: o.type, value: o.id };
  });

  const statusOptions = statuses.map((s) => {
    return { label: s.status, value: s.id };
  });

  const typeOptions = vendingMachineTypes.map((vmt) => {
    return { label: vmt.name, value: vmt.id };
  });

  const updateVendingMachine = api.vendingMachine.update.useMutation({
    onSuccess: async () => {
      toastManager.add({
        title: "Vending Machine updated",
        description: "Vending Machine updated successfully",
        timeout: 2000,
        type: "success",
      });
      await utils.vendingMachine.invalidate();
    },
    onError: (error) => {
      toastManager.add({
        title: "An error occurred",
        description: error.message,
        timeout: 5000,
        type: "error",
      });
    },
  });

  const onSubmit = async (vendingMachine: VendingMachine) => {
    const vendingMachineToUpdate = { ...vendingMachine, id };
    await updateVendingMachine.mutateAsync(vendingMachineToUpdate);
  };

  return (
    <div className="flex flex-col lg:gap-4 gap-2">
      <VendingMachineForm
        locations={locationIdOptions}
        onSubmit={onSubmit}
        ownerships={ownershipOptions}
        statuses={statusOptions}
        types={typeOptions}
        vendingMachine={vendingMachine}
      />
      <Button
        disabled={updateVendingMachine.isPending}
        form="vending-machine-form"
        label={updateVendingMachine.isPending ? "Updating" : "Update"}
        type="submit"
      />
    </div>
  );
}
