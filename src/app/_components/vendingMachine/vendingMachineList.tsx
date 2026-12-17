"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { Pencil, Plus, Trash } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { DeleteModal } from "~/app/_components/deleteModal";
import { Button } from "~/app/_components/ui/button/button";
import { ModalTrigger } from "~/app/_components/ui/modal/modalTrigger";
import { Table } from "~/app/_components/ui/table/table";
import { VendingMachineModal } from "~/app/_components/vendingMachine/vendingMachineModal";
import { MAX_NOTE_LENGTH } from "~/app/constants/constants";
import type { ModalPayload } from "~/app/types/modalPayload";
import { cropText } from "~/app/utils/utils";
import { api } from "~/trpc/react";

const NoDataMessage = ({
  hasLocations,
  children,
}: {
  hasLocations: boolean;
  children: ReactNode;
}) => {
  return (
    <div className="flex flex-col lg:gap-4 gap-2 lg:w-1/3 w-full">
      <p>There are no vending machines to show. Try adding a new one.</p>
      {!hasLocations && (
        <p>
          Add a new <Link href="/location">location</Link> first, because a vending machine requires
          a location.
        </p>
      )}
      {hasLocations && <div>{children}</div>}
    </div>
  );
};

const vendingMachineDialog = Dialog.createHandle<undefined>();
const deleteDialog = Dialog.createHandle<{ id: number }>();

export function VendingMachineList() {
  const utils = api.useUtils();
  const toastManager = BaseToast.useToastManager();

  // const [currentStateFilter] = useState(new Set([1, 2]));

  const [locations] = api.location.getAll.useSuspenseQuery();
  const [ownerships] = api.ownership.getAll.useSuspenseQuery();
  const [statuses] = api.status.getAll.useSuspenseQuery();
  const [vendingMachines] = api.vendingMachine.getAll.useSuspenseQuery();
  const [vendingMachineTypes] = api.vendingMachineType.getAll.useSuspenseQuery();

  // const vendingMachineRows = useMemo(() => {
  //   let items = [...vendingMachines];
  //   items = items.filter((item) => {
  //     return currentStateFilter.has(item.statusId);
  //   });
  //   return items;
  // }, [vendingMachines]);

  const deleteVendingMachine = api.vendingMachine.delete.useMutation({
    onSuccess: async () => {
      toastManager.add({
        title: "Vending Machine deleted",
        description: "Vending Machine deleted successfully",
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

  const handleDelete = async (id?: number) => {
    if (id) await deleteVendingMachine.mutateAsync({ id });
    deleteDialog.close();
  };

  const hasLocations = Boolean(locations?.length);

  const columns = [
    { label: "Name", value: "name", isSortable: true, isSearchable: true },
    { label: "Manufacturer", value: "manufacturer", isSortable: true, isSearchable: true },
    { label: "Model", value: "model", isSortable: true, isSearchable: true },
    { label: "Serial Number", value: "serialNumber", isSortable: true, isSearchable: true },
    { label: "Has Tap Reader", value: "hasTapReader", isSortable: true },
    { label: "Accepts Cash", value: "acceptsCash", isSortable: true },
    // { label: 'Installation Date'},
    // { label: 'Last Serviced At'},
    { label: "Notes", value: "notes", isSearchable: true },
    { label: "Status", value: "status", isSortable: true },
    { label: "Location" },
    { label: "Type", value: "type", isSortable: true },
    { label: "Ownership", value: "ownership", isSortable: true },
    { label: "Edit", srOnly: true },
    { label: "Delete", srOnly: true },
  ];

  const rows = vendingMachines?.map((vm) => {
    return {
      id: vm.id,
      cells: [
        {
          key: "name",
          href: `/vendingMachine/${vm.id}`,
          value: vm.name,
        },
        { key: "manufacturer", value: vm.manufacturer },
        { key: "model", value: vm.model },
        { key: "serialNumber", value: vm.serialNumber },
        { key: "hasTapReader", value: vm.hasTapReader ? "Yes" : "No" },
        { key: "acceptsCash", value: vm.acceptsCash ? "Yes" : "No" },
        // { key: "installationDate", value: vm.installationDate },
        // { key: "lastServicedAt", value: vm.lastServicedAt },
        {
          key: "notes",
          value: cropText(vm.notes, MAX_NOTE_LENGTH),
        },
        { key: "statusId", value: statuses.find((s) => s.id === vm.statusId)?.status },
        { key: "locationId", value: locations.find((l) => l.id === vm.locationId)?.name },
        { key: "typeId", value: vendingMachineTypes.find((vmt) => vmt.id === vm.typeId)?.name },
        { key: "ownershipId", value: ownerships.find((o) => o.id === vm.ownershipId)?.type },
        {
          key: "edit",
          value: (
            <Link aria-label="Edit vending machine" href={`/vendingMachine/${vm.id}`}>
              <Button height="sm" icon={<Pencil size={18} />} kind="iconOnly" label="Edit" />
            </Link>
          ),
        },
        {
          key: "delete",
          value: (
            <ModalTrigger
              handle={deleteDialog}
              height="sm"
              icon={<Trash size={18} />}
              kind="iconOnly"
              label="Delete Vending Machine"
              payload={{ id: vm.id }}
            />
          ),
        },
      ],
    };
  });

  return (
    <>
      <div className="flex flex-col w-full lg:gap-4 gap-2">
        <h1 className="lg:text-2xl text-xl">Vending Machines</h1>
        <Table
          columns={columns}
          id="vending-machine-list"
          noDataMessage={
            <NoDataMessage hasLocations={hasLocations}>
              <div className="flex lg:w-1/3 w-full">
                <ModalTrigger
                  handle={vendingMachineDialog}
                  icon={<Plus size={16} />}
                  label="Add a Vending Machine"
                />
              </div>
            </NoDataMessage>
          }
          rows={rows}
          tableOptions={
            <ModalTrigger
              handle={vendingMachineDialog}
              icon={<Plus size={16} />}
              label="Add a Vending Machine"
            />
          }
        />
      </div>
      <VendingMachineModal
        handle={vendingMachineDialog}
        locations={locations}
        ownerships={ownerships}
        statuses={statuses}
        vendingMachineTypes={vendingMachineTypes}
      />
      <DeleteModal
        confirmLabel="Delete"
        handle={deleteDialog}
        isPending={deleteVendingMachine.isPending}
        message="Are you sure you want to delete this vending machine?"
        onConfirm={(payload: ModalPayload) => handleDelete(payload?.id)}
        title="Delete Vending Machine"
      />
    </>
  );
}
