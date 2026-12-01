import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ErrorMessage } from "~/app/_components/errorMessage";

describe("Error Message", () => {
  it("renders the error message", async () => {
    render(<ErrorMessage message="Test Message" reset={() => {}} />);

    expect(screen.getByRole("heading", { level: 2, name: "Something went wrong!" })).toBeDefined();
    expect(screen.getByText("Test Message")).toBeDefined();
    expect(screen.getByRole("button", { name: "Try again" })).toBeDefined();
  });
});
