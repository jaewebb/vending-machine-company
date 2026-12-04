import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "~/app/_components/header";

describe("Header", () => {
  it("renders the header", async () => {
    render(<Header companyName="Company Name" />);

    expect(screen.getByText("Company Name")).toBeDefined();
  });
});
