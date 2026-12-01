import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { VendingMachineList } from "~/app/_components/vendingMachine/vendingMachineList";

vi.mock("~/trpc/server", () => ({
  HydrateClient: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  api: {
    location: { getAll: { prefetch: vi.fn() } },
    vendingMachine: { getAll: { prefetch: vi.fn() } },
  },
}));

vi.mock("~/trpc/react", () => ({
  api: {
    useUtils: vi.fn(() => ({
      vendingMachine: {
        getAll: {
          invalidate: vi.fn(),
        },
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
      getAll: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
      create: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
      delete: {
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

describe("Vending Machine List", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.open = false;
    });
  });

  it("renders the list", async () => {
    render(<VendingMachineList />);

    expect(screen.getByRole("heading", { level: 1, name: "Vending Machines" })).toBeDefined();
  });
});
