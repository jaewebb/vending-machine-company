"use client";

import type { SubmitEvent } from "react";
import { Checkbox } from "~/app/_components/ui/input/checkbox";
import { TextArea } from "~/app/_components/ui/input/textarea";
import { TextInput } from "~/app/_components/ui/input/textInput";
import { Select } from "~/app/_components/ui/select/select";
import type { SelectItem } from "~/app/types/selectItem";

import type { RouterInputs } from "~/trpc/react";

type CreateVendingMachine = RouterInputs["vendingMachine"]["create"];
type UpdateVendingMachine = RouterInputs["vendingMachine"]["update"];

interface VendingMachineFormProps {
  vendingMachine?: UpdateVendingMachine | null;
  locations: Array<SelectItem>;
  ownerships: Array<SelectItem>;
  statuses: Array<SelectItem>;
  types: Array<SelectItem>;
  onSubmit: (location: CreateVendingMachine | UpdateVendingMachine) => void;
}

export function VendingMachineForm({
  vendingMachine,
  locations,
  ownerships,
  statuses,
  types,
  onSubmit,
}: VendingMachineFormProps) {
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const vendingMachine = {
      name: formData.get("name") as string,
      manufacturer: formData.get("manufacturer") as string | undefined,
      model: formData.get("model") as string | undefined,
      serialNumber: formData.get("serialNumber") as string | undefined,
      hasTapReader: Boolean(formData.get("hasTapReader")),
      acceptsCash: Boolean(formData.get("acceptsCash")),
      notes: formData.get("notes") as string | undefined,
      statusId: Number(formData.get("status")),
      locationId: Number(formData.get("location")),
      typeId: Number(formData.get("type")),
      ownershipId: Number(formData.get("ownership")),
    };

    if (
      vendingMachine.name &&
      vendingMachine.statusId > 0 &&
      vendingMachine.locationId > 0 &&
      vendingMachine.typeId > 0 &&
      vendingMachine.ownershipId > 0
    )
      onSubmit(vendingMachine);
  };

  return (
    <form
      className="flex flex-col md:gap-4 gap-2"
      id="vending-machine-form"
      onSubmit={(e) => handleSubmit(e)}
    >
      <div className="lg:w-1/2 w-full lg:pr-2 pr-0">
        <TextInput
          defaultValue={vendingMachine?.name ? vendingMachine.name : ""}
          id="name"
          label="Vending Machine Name"
          name="name"
          placeholder="Give a name or label to this Vending Machine"
          required
        />
      </div>
      <div className="flex lg:flex-row flex-col md:gap-4 gap-2">
        <TextInput
          defaultValue={vendingMachine?.manufacturer ? vendingMachine.manufacturer : ""}
          id="manufacturer"
          label="Manufacturer"
          name="manufacturer"
        />
        <TextInput
          defaultValue={vendingMachine?.model ? vendingMachine.model : ""}
          id="model"
          label="Model"
          name="model"
        />
        <TextInput
          defaultValue={vendingMachine?.serialNumber ? vendingMachine.serialNumber : ""}
          id="serialNumber"
          label="Serial Number"
          name="serialNumber"
        />
      </div>
      <div className="flex lg:flex-row flex-col md:gap-4 gap-2">
        <Checkbox
          defaultChecked={vendingMachine?.hasTapReader ? vendingMachine.hasTapReader : false}
          id="hasTapReader"
          label="Has Tap Reader"
          name="hasTapReader"
        />
        <Checkbox
          defaultChecked={vendingMachine?.acceptsCash ? vendingMachine.acceptsCash : false}
          id="acceptsCash"
          label="Accepts Cash"
          name="acceptsCash"
        />
      </div>
      <div className="flex lg:flex-row flex-col md:gap-4 gap-2">
        <Select
          defaultValue={vendingMachine?.locationId ? vendingMachine.locationId : ""}
          id="location"
          label="Location"
          name="location"
          options={locations}
          required
          selectOptionValue={-1}
        />
        <Select
          defaultValue={vendingMachine?.statusId ? vendingMachine.statusId : ""}
          id="status"
          label="Status"
          name="status"
          options={statuses}
          required
          selectOptionValue={-1}
        />
        <Select
          defaultValue={vendingMachine?.typeId ? vendingMachine.typeId : ""}
          id="type"
          label="Type"
          name="type"
          options={types}
          required
          selectOptionValue={-1}
        />
        <Select
          defaultValue={vendingMachine?.ownershipId ? vendingMachine.ownershipId : ""}
          id="ownership"
          label="Ownership Type"
          name="ownership"
          options={ownerships}
          required
          selectOptionValue={-1}
        />
      </div>

      <TextArea
        defaultValue={vendingMachine?.notes ? vendingMachine.notes : ""}
        id="notes"
        label="Notes"
        name="notes"
      />
    </form>
  );
}
