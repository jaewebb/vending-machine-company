import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { UserGreeting } from "~/app/_components/userGreeting";

describe("User Greeting", () => {
  it("renders the greeting", async () => {
    render(<UserGreeting />);

    expect(screen.getByRole("heading", { level: 2, name: "Welcome, User!" })).toBeDefined();
  });
});
