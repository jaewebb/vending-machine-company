import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Page from "~/app/(auth)/sign-in/page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

describe("Sign In Page", () => {
  it("renders the page", async () => {
    render(<Page />);
    expect(screen.getByRole("heading", { level: 1, name: "Sign In" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Email *" })).toBeDefined();
    expect(screen.getByLabelText("Password *")).toBeDefined();
    expect(screen.getByRole("button", { name: "Sign In" })).toBeDefined();
  });
});
