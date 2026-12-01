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
    render(<LocationModal isOpen={true} onClose={() => {}} />);

    expect(screen.getByTestId("mock-location-modal")).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Location Name" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Unit/Suite" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Street Number" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Street Name" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Suffix" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Floor/Level" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "City" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Province/Territory" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Country" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Postal Code" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Description" })).toBeDefined();
  });
});
