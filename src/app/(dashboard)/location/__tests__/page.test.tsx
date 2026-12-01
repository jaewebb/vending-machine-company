import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(dashboard)/location/page";

vi.mock("~/trpc/server", () => ({
  HydrateClient: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  api: {
    location: { getAll: { prefetch: vi.fn() } },
  },
}));

vi.mock('~/app/_components/location/locationList', () => ({
  LocationList: () => <div data-testid="mock-location-list" />,
}));

describe("Location Page", () => {
  it("renders the page", async () => {
    const jsx = await Page();
    render(jsx);

    expect(screen.getByTestId('mock-location-list')).toBeDefined();
  });
});
