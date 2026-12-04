import Link from "next/link";
import { LocationEdit } from "~/app/_components/location/locationEdit";

export default async function LocationDetails({ params }: { params: Promise<{ id: number }> }) {
  const { id } = await params;

  return (
    <div className="flex flex-col md:gap-4 gap-2">
      <div className="flex justify-between">
        <h1 className="text-2xl">Edit Location</h1>
        <Link href="/location">Return to locations</Link>
      </div>
      <LocationEdit id={id} />
    </div>
  );
}
