import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(auth)/sign-up/page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

describe("Sign Up Page", () => {
  it("renders the page", async () => {
    render(<Page />);
    expect(screen.getByRole("heading", { level: 1, name: "Sign Up" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Full Name *" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Email *" })).toBeDefined();
    expect(screen.getByLabelText("Password *")).toBeDefined();
    expect(screen.getByRole("button", { name: "Create Account" })).toBeDefined();
  });
});
