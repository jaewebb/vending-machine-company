"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { Pencil, Trash } from "lucide-react";
import Link from "next/link";
import { DeleteModal } from "~/app/_components/deleteModal";
import { LocationModal } from "~/app/_components/location/locationModal";
import { Button } from "~/app/_components/ui/button/button";
import { Table } from "~/app/_components/ui/table/table";
import { api } from "~/trpc/react";
import type { ModalPayload } from "~/app/types/modalPayload";

function DeleteModalTrigger() {
  return (
    <div className="flex text-button-primary hover:text-button-primary-hover transition p-2">
      <Trash size="16" />
    </div>
  );
}

const locationDialog = Dialog.createHandle<undefined>();
const deleteDialog = Dialog.createHandle<{ id: number }>();

export function LocationList() {
  const utils = api.useUtils();
  const toastManager = BaseToast.useToastManager();

  const [locations] = api.location.getAll.useSuspenseQuery();

  // const locationRows = useMemo(() => {
  //   let items = [...locations];
  //   // items = items.filter((item) => {
  //   //   return currentStateFilter.has(item.statusId);
  //   // });
  //   return items;
  // }, [locations]);

  const deleteLocation = api.location.delete.useMutation({
    onSuccess: async () => {
      toastManager.add({
        title: `Location deleted`,
        description: "Location deleted successfully",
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

  const englishName = new Intl.DisplayNames(["en"], { type: "region" });

  const handleDelete = async (id?: number) => {
    if (id) await deleteLocation.mutateAsync({ id });
    deleteDialog.close();
  };

  const columns = [
    { label: "Name", value: "name", isSortable: true, isSearchable: true },
    { label: "Address", value: "address", isSearchable: true },
    { label: "City", value: "city", isSortable: true, isSearchable: true },
    { label: "Province/State", value: "province", isSearchable: true },
    { label: "Country", value: "country", isSortable: true, isSearchable: true },
    { label: "Postal/Zip", value: "postalCode", isSearchable: true },
    { label: "Description", value: "description", isSearchable: true },
    { label: "Edit", srOnly: true },
    { label: "Delete", srOnly: true },
  ];

  const rows = locations?.map((l) => {
    return {
      id: l.id,
      cells: [
        {
          key: "name",
          href: `/location/${l.id}`,
          value: l.name,
        },
        {
          key: "address",
          value: `${l.unitSuite} ${l.streetNumber} ${l.streetName} ${l.suffix ?? ""} ${l.floorLevel ?? ""}`,
        },
        { key: "city", value: l.city },
        { key: "province", value: l.province ? englishName.of(l.province) : l.state },
        { key: "country", value: englishName.of(l.country) },
        { key: "postalCode", value: l.postalCode ? l.postalCode.toUpperCase() : l.zip },
        { key: "description", value: l.description },
        {
          key: "edit",
          value: (
            <Link aria-label="Edit location" href={`/location/${l.id}`}>
              <Button icon={<Pencil size="16" />} kind="iconOnly" label="Edit" size="sm" />
            </Link>
          ),
        },
        {
          key: "delete",
          value: (
            <Dialog.Trigger handle={deleteDialog} payload={{ id: l.id }}>
              <DeleteModalTrigger />
            </Dialog.Trigger>
          ),
        },
      ],
    };
  });

  return (
    <>
      <div className="flex flex-col w-full lg:gap-4 gap-2">
        <h1 className="text-2xl">Locations</h1>
        <Table
          columns={columns}
          id="location-list"
          noDataMessage={
            <div className="flex flex-col lg:gap-4 gap-2 w-1/3">
              <p>There are no locations to show. Try adding a new one.</p>
              <Dialog.Trigger handle={locationDialog}>Add a Location</Dialog.Trigger>
            </div>
          }
          rows={rows}
          tableOptions={<Dialog.Trigger handle={locationDialog}>Add a Location</Dialog.Trigger>}
        />
      </div>
      <LocationModal
        confirmLabel="Save"
        handle={locationDialog}
      />
      <DeleteModal
        confirmLabel="Delete"
        handle={deleteDialog}
        isPending={deleteLocation.isPending}
        message="Are you sure you want to delete this location?"
        onConfirm={(payload: ModalPayload) => handleDelete(payload?.id)}
        title="Delete Location"
      />
    </>
  );
}
