import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocationEditForm } from "~/app/_components/location/locationEditForm";

vi.mock("~/trpc/server", () => ({
  HydrateClient: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  api: {
    location: { getAll: { prefetch: vi.fn() } },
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
      getById: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
      update: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
    },
  },
}));

describe("Location Edit Form", () => {
  it("renders the form", async () => {
    render(<LocationEditForm id={1} />);
    expect(screen.getByRole("heading", { level: 1, name: "Edit Location" })).toBeDefined();
  });
});
