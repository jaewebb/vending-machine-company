import { Dialog } from "@base-ui/react/dialog";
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

vi.mock("@base-ui/react/toast", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@base-ui/react/toast")>();
  return {
    ...actual,
    Toast: {
      ...actual.Toast,
      useToastManager: () => ({
        toasts: [],
        add: vi.fn(),
        close: vi.fn(),
        update: vi.fn(),
        promise: vi.fn(),
      }),
    },
  };
});

describe("Vending Machine Add Modal", () => {
  it("renders the modal", async () => {
    render(
      <VendingMachineModal
        handle={Dialog.createHandle()}
        locations={[]}
        ownerships={[]}
        statuses={[]}
        vendingMachineTypes={[]}
      />,
    );

    expect(screen.getByTestId("mock-vending-machine-modal")).toBeDefined();
  });
});
