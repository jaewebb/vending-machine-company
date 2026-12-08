import Link from "next/link";
import { VendingMachineEdit } from "~/app/_components/vendingMachine/vendingMachineEdit";

export default async function VendingMachineDetails({
  params,
}: {
  params: Promise<{ id: number }>;
}) {
  const { id } = await params;

  return (
    <div className="flex flex-col lg:gap-4 gap-2 w-full">
      <div className="flex justify-between">
        <h1 className="lg:text-2xl text-xl">Edit Vending Machine</h1>
        <Link href="/vendingMachine">Return to vending machines</Link>
      </div>
      <VendingMachineEdit id={id} />
    </div>
  );
}
