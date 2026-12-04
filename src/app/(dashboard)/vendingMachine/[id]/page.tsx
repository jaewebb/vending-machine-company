import Link from "next/link";
import { VendingMachineEdit } from "~/app/_components/vendingMachine/vendingMachineEdit";

export default async function VendingMachineDetails({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col md:gap-4 gap-2">
      <div className="flex justify-between">
        <h1 className="text-2xl">Edit Vending Machine</h1>
        <Link href="/vendingMachine">Return to vending machines</Link>
      </div>
      <VendingMachineEdit id={id} />
    </div>
  );
}
