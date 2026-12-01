import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(dashboard)/vendingMachine/[id]/page";

vi.mock("~/trpc/server", () => ({
  HydrateClient: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  api: {
    vendingMachine: { getAll: { prefetch: vi.fn() } },
  },
}));

vi.mock("~/trpc/react", () => ({
  api: {
    vendingMachine: {
      getById: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
      update: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
    },
  },
}));

vi.mock("~/app/_components/vendingMachine/vendingMachineEditForm", () => ({
  VendingMachineEditForm: () => <div data-testid="mock-vending-machine-edit-form" />,
}));

describe("Vending Machine Edit Page", () => {
  it("renders the page", async () => {
    const params = Promise.resolve({ id: 123 });
    const jsx = await Page({ params });

    render(jsx);
    expect(screen.getByTestId("mock-vending-machine-edit-form")).toBeDefined();
  });
});
