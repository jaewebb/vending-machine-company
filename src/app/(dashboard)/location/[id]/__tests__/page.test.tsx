import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(dashboard)/location/[id]/page";

vi.mock("~/app/_components/location/locationEdit", () => ({
  LocationEdit: () => <div data-testid="mock-location-edit" />,
}));

describe("Location Edit Page", () => {
  it("renders the page", async () => {
    const params = Promise.resolve({ id: 123 });
    const jsx = await Page({ params });

    render(jsx);
    expect(screen.getByTestId("mock-location-edit")).toBeDefined();
  });
});
