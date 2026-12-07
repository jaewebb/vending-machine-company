import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VendingMachineForm } from "~/app/_components/vendingMachine/vendingMachineForm";

const onSubmit = vi.fn();

describe("Vending Machine Edit", () => {
  it("renders the form", async () => {
    render(
      <VendingMachineForm
        locations={[]}
        onSubmit={onSubmit}
        ownerships={[]}
        statuses={[]}
        types={[]}
      />,
    );
    expect(screen.getByRole("textbox", { name: "Vending Machine Name *" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Manufacturer" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Model" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Serial Number" })).toBeDefined();
    expect(screen.getByRole("checkbox", { name: "Has Tap Reader" })).toBeDefined();
    expect(screen.getByRole("checkbox", { name: "Accepts Cash" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Location *" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Status *" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Type *" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Ownership Type *" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Notes" })).toBeDefined();
  });
});
