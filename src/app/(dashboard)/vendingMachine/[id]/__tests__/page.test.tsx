import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(dashboard)/vendingMachine/[id]/page";

vi.mock("~/app/_components/vendingMachine/vendingMachineEdit", () => ({
  VendingMachineEdit: () => <div data-testid="mock-vending-machine-edit" />,
}));

describe("Vending Machine Edit Page", () => {
  it("renders the page", async () => {
    const params = Promise.resolve({ id: 123 });
    const jsx = await Page({ params });

    render(jsx);
    expect(screen.getByTestId("mock-vending-machine-edit")).toBeDefined();
  });
});
