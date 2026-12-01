import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Sidebar } from "~/app/_components/sidebar/sidebar";

describe("Sidebar", () => {
  it("renders the sidebar", async () => {
    render(<Sidebar isOpen={true} setIsOpen={() => {}} />);

    expect(screen.getByRole("link", { name: "Dashboard" })).toBeDefined();
    expect(screen.getByRole("link", { name: "Vending Machines" })).toBeDefined();
    expect(screen.getByRole("link", { name: "Locations" })).toBeDefined();
  });

  it("doesn't render the sidebar if isOpen is false", async () => {
    render(<Sidebar isOpen={false} setIsOpen={() => {}} />);

    expect(screen.queryByRole("link", { name: "Dashboard" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Vending Machines" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Locations" })).toBeNull();
  });
});
