import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { VendingMachineEdit } from "~/app/_components/vendingMachine/vendingMachineEdit";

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

describe("Vending Machine Edit", () => {
  it("renders", async () => {
    render(<VendingMachineEdit id={1} />);
    expect(screen.getByRole("button", { name: "Update" })).toBeDefined();
  });
});
