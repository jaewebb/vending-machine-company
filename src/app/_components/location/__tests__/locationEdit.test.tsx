import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocationEdit } from "~/app/_components/location/locationEdit";

vi.mock("~/trpc/react", () => ({
  api: {
    useUtils: vi.fn(() => ({
      location: {
        invalidate: vi.fn(),
      },
    })),
    location: {
      getById: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
      update: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
    },
  },
}));

describe("Location Edit", () => {
  it("renders the page", async () => {
    render(<LocationEdit id={1} />);
    expect(screen.getByRole("button", { name: "Update" })).toBeDefined();
  });
});
