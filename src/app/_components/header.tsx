export function Header({ companyName }: { companyName: string }) {
  return (
    <header className="flex justify-center bg-slate-900 text-slate-50 shadow-md md:p-4 p-2">
      {companyName}
    </header>
  );
}
