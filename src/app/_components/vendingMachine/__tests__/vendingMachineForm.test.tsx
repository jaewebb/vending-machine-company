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
    expect(screen.getByRole("textbox", { name: "Vending Machine Name" })).toBeDefined();
  });
});
