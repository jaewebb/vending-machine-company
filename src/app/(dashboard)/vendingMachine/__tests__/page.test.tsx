import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(dashboard)/vendingMachine/page";

vi.mock("~/trpc/server", () => ({
  HydrateClient: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  api: {
    location: { getAll: { prefetch: vi.fn() } },
    vendingMachine: { getAll: { prefetch: vi.fn() } },
  },
}));

vi.mock('~/app/_components/vendingMachine/vendingMachineList', () => ({
  VendingMachineList: () => <div data-testid="mock-vending-machine-list" />,
}));

describe("Vending Machine Page", () => {
  it("renders the page", async () => {
    const jsx = await Page();
    render(jsx);

    expect(screen.getByTestId('mock-vending-machine-list')).toBeDefined();
  });
});
