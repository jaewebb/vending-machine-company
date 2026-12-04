"use client";

import { Button } from "~/app/_components/ui/button/button";
import { Modal } from "~/app/_components/ui/modal/modal";
import { toast } from "~/app/_components/ui/toast/toast";
import { api, type RouterInputs, type RouterOutputs } from "~/trpc/react";
import { VendingMachineForm } from "./vendingMachineForm";

type Location = RouterOutputs["location"]["getAll"][number];
type Ownership = RouterOutputs["ownership"]["getAll"][number];
type Status = RouterOutputs["status"]["getAll"][number];
type VendingMachineType = RouterOutputs["vendingMachineType"]["getAll"][number];
type VendingMachine = RouterInputs["vendingMachine"]["create"];

interface VendingMachineModalProps {
  isOpen: boolean;
  locations: Array<Location>;
  ownerships: Array<Ownership>;
  statuses: Array<Status>;
  vendingMachineTypes: Array<VendingMachineType>;
  onClose: () => void;
}

export function VendingMachineModal({
  isOpen,
  locations,
  ownerships,
  statuses,
  vendingMachineTypes,
  onClose,
}: VendingMachineModalProps) {
  const utils = api.useUtils();

  const locationIdOptions = locations.map((l) => {
    return { label: l.name, value: l.id };
  });

  const createVendingMachine = api.vendingMachine.create.useMutation({
    onSuccess: async () => {
      toast({
        title: "Vending Machine created",
        description: "Vending Machine created successfully",
        toastType: "success",
      });
      await utils.vendingMachine.invalidate();
    },
    onError: (error) => {
      toast({
        title: "An error occurred",
        description: error.message,
        toastType: "error",
      });
    },
  });

  const onSubmit = async (vendingMachine: VendingMachine) => {
    await createVendingMachine.mutateAsync(vendingMachine);

    onClose();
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
      isOpen={isOpen}
      onClose={onClose}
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
