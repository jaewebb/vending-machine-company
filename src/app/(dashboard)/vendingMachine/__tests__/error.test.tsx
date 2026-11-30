import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(dashboard)/location/error";

describe("Location Error Page", () => {
  const mockError = new Error("Failed to load location data");

  const mockReset = vi.fn();

  it("renders the page", async () => {
    render(<Page error={mockError} reset={mockReset} />);

    expect(screen.getByText("Failed to load location data")).toBeDefined();
  });
});
