import { Dialog } from "@base-ui/react/dialog";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { LocationModal } from "~/app/_components/location/locationModal";

vi.mock("~/trpc/react", () => ({
  api: {
    useUtils: vi.fn(() => ({
      location: {
        invalidate: vi.fn(),
      },
    })),
    location: {
      create: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
    },
  },
}));

vi.mock("~/app/_components/ui/modal/modal", () => ({
  Modal: ({ children }: { children: ReactNode }) => (
    <div data-testid="mock-location-modal">{children}</div>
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

describe("Location Add Modal", () => {
  it("renders the modal", async () => {
    const mockHandle = Dialog.createHandle<undefined>();

    render(<LocationModal handle={mockHandle} />);

    expect(screen.getByTestId("mock-location-modal")).toBeDefined();
  });
});
