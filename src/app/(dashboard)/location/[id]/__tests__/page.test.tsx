import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(dashboard)/location/[id]/page";

vi.mock("~/trpc/server", () => ({
  HydrateClient: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  api: {
    location: { getAll: { prefetch: vi.fn() } },
  },
}));

vi.mock("~/trpc/react", () => ({
  api: {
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

vi.mock("~/app/_components/location/locationEditForm", () => ({
  LocationEditForm: () => <div data-testid="mock-location-edit-form" />,
}));

describe("Location Edit Page", () => {
  it("renders the page", async () => {
    const params = Promise.resolve({ id: 123 });
    const jsx = await Page({ params });

    render(jsx);
    expect(screen.getByTestId("mock-location-edit-form")).toBeDefined();
  });
});
