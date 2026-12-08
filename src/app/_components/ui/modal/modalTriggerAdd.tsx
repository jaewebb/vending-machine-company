import { Plus } from "lucide-react";

export function ModalTriggerAdd({ label }: { label: string }) {
  return (
    <div className="flex justify-center items-center gap-2 bg-button-primary hover:bg-button-primary-hover text-button-primary-foreground rounded-sm transition px-4 py-2">
      {label} <Plus size="16" />
    </div>
  );
}
