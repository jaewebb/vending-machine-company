"use client";

import type { Dialog } from "@base-ui/react/dialog";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { Button } from "~/app/_components/ui/button/button";
import { Modal } from "~/app/_components/ui/modal/modal";
import { api, type RouterInputs, type RouterOutputs } from "~/trpc/react";
import { VendingMachineForm } from "./vendingMachineForm";

type Location = RouterOutputs["location"]["getAll"][number];
type Ownership = RouterOutputs["ownership"]["getAll"][number];
type Status = RouterOutputs["status"]["getAll"][number];
type VendingMachineType = RouterOutputs["vendingMachineType"]["getAll"][number];
type VendingMachine = RouterInputs["vendingMachine"]["create"];

interface VendingMachineModalProps<Payload = unknown> {
  handle: Dialog.Handle<Payload>;
  locations: Array<Location>;
  ownerships: Array<Ownership>;
  statuses: Array<Status>;
  vendingMachineTypes: Array<VendingMachineType>;
}

export function VendingMachineModal({
  handle,
  locations,
  ownerships,
  statuses,
  vendingMachineTypes,
}: VendingMachineModalProps) {
  const utils = api.useUtils();
  const toastManager = BaseToast.useToastManager();

  const locationIdOptions = locations.map((l) => {
    return { label: l.name, value: l.id };
  });

  const createVendingMachine = api.vendingMachine.create.useMutation({
    onSuccess: async () => {
      toastManager.add({
        title: `Vending Machine created`,
        description: "Vending Machine created successfully",
        timeout: 2000,
        type: "success",
      });
      await utils.vendingMachine.invalidate();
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

  const onSubmit = async (vendingMachine: VendingMachine) => {
    await createVendingMachine.mutateAsync(vendingMachine);

    handle.close();
  };

  const ownershipOptions = ownerships.map((o) => {
    return { label: o.type, value: o.id };
  });

  const statusOptions = statuses.map((s) => {
    return { label: s.status, value: s.id };
  });

  const typeOptions = vendingMachineTypes.map((vmt) => {
    return { label: vmt.name, value: vmt.id };
  });

  return (
    <Modal
      footer={
        <Button
          disabled={createVendingMachine.isPending}
          form="vending-machine-form"
          label={createVendingMachine.isPending ? "Adding" : "Add"}
          type="submit"
        />
      }
      handle={handle}
      size="lg"
      title="Add Vending Machine"
    >
      <VendingMachineForm
        locations={locationIdOptions}
        onSubmit={(vendingMachine) => onSubmit(vendingMachine)}
        ownerships={ownershipOptions}
        statuses={statusOptions}
        types={typeOptions}
      />
    </Modal>
  );
}
