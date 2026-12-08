import Link from "next/link";
import { LocationEdit } from "~/app/_components/location/locationEdit";

export default async function LocationDetails({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params;

  return (
    <div className="flex flex-col lg:gap-4 gap-2 w-full">
      <div className="flex justify-between">
        <h1 className="lg:text-2xl text-xl">Edit Location</h1>
        <Link href="/location">Return to locations</Link>
      </div>
      <LocationEdit id={id} />
    </div>
  );
}
