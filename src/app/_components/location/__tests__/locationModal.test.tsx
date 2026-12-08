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

describe("Location Add Modal", () => {
  it("renders the modal", async () => {
    render(<LocationModal isOpen={true} onOpenChange={() => {}} trigger={<div>test</div>} />);

    expect(screen.getByTestId("mock-location-modal")).toBeDefined();
  });
});
