import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { VendingMachineModal } from "~/app/_components/vendingMachine/vendingMachineModal";

vi.mock("~/trpc/react", () => ({
  api: {
    useUtils: vi.fn(() => ({
      vendingMachine: {
        invalidate: vi.fn(),
      },
    })),
    vendingMachine: {
      create: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
    },
  },
}));

vi.mock("~/app/_components/ui/modal/modal", () => ({
  Modal: ({ children }: { children: ReactNode }) => (
    <div data-testid="mock-vending-machine-modal">{children}</div>
  ),
}));

describe("Vending Machine Add Modal", () => {
  it("renders the modal", async () => {
    render(
      <VendingMachineModal
        isOpen={true}
        locations={[]}
        onClose={() => {}}
        ownerships={[]}
        statuses={[]}
        vendingMachineTypes={[]}
      />,
    );

    expect(screen.getByTestId("mock-vending-machine-modal")).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Vending Machine Name" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Manufacturer" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Model" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Serial Number" })).toBeDefined();
    expect(screen.getByRole("checkbox", { name: "Has Tap Reader" })).toBeDefined();
    expect(screen.getByRole("checkbox", { name: "Accepts Cash" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Location" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Status" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Type" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Ownership Type" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Notes" })).toBeDefined();
  });
});
