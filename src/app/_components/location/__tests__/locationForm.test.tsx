import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LocationForm } from "~/app/_components/location/locationForm";

const onSubmit = vi.fn();

describe("Location form", () => {
  it("renders the form", async () => {
    render(<LocationForm onSubmit={onSubmit} provinces={[]} states={[]} territories={[]} />);
    expect(screen.getByRole("textbox", { name: "Location Name *" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Unit/Suite" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Street Number *" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Street Name *" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Suffix" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Floor/Level" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "City *" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Province/Territory *" })).toBeDefined();
    expect(screen.getByRole("combobox", { name: "Country *" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Postal Code *" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Description" })).toBeDefined();
  });
});
