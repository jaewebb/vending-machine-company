import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocationForm } from "~/app/_components/location/locationForm";

const onSubmit = vi.fn();

describe("Location form", () => {
  it("renders the form", async () => {
    render(<LocationForm onSubmit={onSubmit} provinces={[]} states={[]} territories={[]} />);
    expect(screen.getByRole("textbox", { name: "Location Name" })).toBeDefined();
  });
});
