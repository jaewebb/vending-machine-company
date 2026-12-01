import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VendingMachineEditForm } from "~/app/_components/vendingMachine/vendingMachineEditForm";

vi.mock("~/trpc/server", () => ({
  HydrateClient: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  api: {
    vendingMachine: { getAll: { prefetch: vi.fn() } },
  },
}));

vi.mock("~/trpc/react", () => ({
  api: {
    useUtils: vi.fn(() => ({
      location: {
        invalidate: vi.fn(),
      },
    })),
    location: {
      getAll: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
    },
    ownership: {
      getAll: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
    },
    status: {
      getAll: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
    },
    vendingMachine: {
      getById: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
      update: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
    },
    vendingMachineType: {
      getAll: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
    },
  },
}));

describe("Vending Machine Edit Form", () => {
  it("renders the form", async () => {
    render(<VendingMachineEditForm id={1} />);
    expect(screen.getByRole("heading", { level: 1, name: "Edit Vending Machine" })).toBeDefined();
  });
});
