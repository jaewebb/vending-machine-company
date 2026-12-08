"use client";

import { Form } from "@base-ui/react/form";
import { type SubmitEvent, useState } from "react";
import { Checkbox } from "~/app/_components/ui/checkbox/checkbox";
import { Field } from "~/app/_components/ui/field/field";
import { Input } from "~/app/_components/ui/input/input";
import { TextArea } from "~/app/_components/ui/input/textarea";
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
  const [hasTapReader] = useState(() => Boolean(vendingMachine?.hasTapReader));
  const [acceptsCash] = useState(() => Boolean(vendingMachine?.acceptsCash));

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const vendingMachineData = {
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
      vendingMachineData.name &&
      vendingMachineData.statusId > 0 &&
      vendingMachineData.locationId > 0 &&
      vendingMachineData.typeId > 0 &&
      vendingMachineData.ownershipId > 0
    )
      onSubmit(vendingMachineData);
  };

  return (
    <Form
      className="flex flex-col lg:gap-4 gap-2 w-full"
      id="vending-machine-form"
      onSubmit={(e) => handleSubmit(e)}
    >
      <div className="lg:w-1/2 w-full lg:pr-2 pr-0">
        <Field error="Name is required" label="Vending Machine Name" required>
          <Input
            defaultValue={vendingMachine?.name ? vendingMachine.name : ""}
            name="name"
            placeholder="Give a name or label to this Vending Machine"
            required
          />
        </Field>
      </div>
      <div className="flex lg:flex-row flex-col lg:gap-4 gap-2">
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 w-full">
          <Field label="Manufacturer">
            <Input
              defaultValue={vendingMachine?.manufacturer ? vendingMachine.manufacturer : ""}
              name="manufacturer"
            />
          </Field>
          <Field label="Model">
            <Input defaultValue={vendingMachine?.model ? vendingMachine.model : ""} name="model" />
          </Field>
        </div>
        <div className="w-full">
          <Field label="Serial Number">
            <Input
              defaultValue={vendingMachine?.serialNumber ? vendingMachine.serialNumber : ""}
              name="serialNumber"
            />
          </Field>
        </div>
      </div>
      <div className="flex lg:flex-row flex-col lg:gap-4 gap-2">
        <Field displayRow label="Has Tap Reader">
          <Checkbox defaultChecked={hasTapReader} name="hasTapReader" />
        </Field>
        <Field displayRow label="Accepts Cash">
          <Checkbox defaultChecked={acceptsCash} name="acceptsCash" />
        </Field>
      </div>
      <div className="flex xl:flex-row flex-col lg:gap-4 gap-2">
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 w-full">
          <Field error="Location is required" label="Location" required>
            <Select
              defaultValue={vendingMachine?.locationId ? vendingMachine.locationId : null}
              name="location"
              options={locations}
              required
            />
          </Field>
          <Field error="Status is required" label="Status" required>
            <Select
              defaultValue={vendingMachine?.statusId ? vendingMachine.statusId : null}
              name="status"
              options={statuses}
              required
            />
          </Field>
        </div>
        <div className="flex lg:flex-row flex-col lg:gap-4 gap-2 w-full">
          <Field error="Type is required" label="Type" required>
            <Select
              defaultValue={vendingMachine?.typeId ? vendingMachine.typeId : null}
              name="type"
              options={types}
              required
            />
          </Field>
          <Field error="Ownership is required" label="Ownership Type" required>
            <Select
              defaultValue={vendingMachine?.ownershipId ? vendingMachine.ownershipId : null}
              name="ownership"
              options={ownerships}
              required
            />
          </Field>
        </div>
      </div>

      <TextArea
        defaultValue={vendingMachine?.notes ? vendingMachine.notes : ""}
        label="Notes"
        name="notes"
      />
    </Form>
  );
}
