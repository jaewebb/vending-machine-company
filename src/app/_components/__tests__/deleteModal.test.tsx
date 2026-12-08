import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DeleteModal } from "~/app/_components/deleteModal";

describe("Delete modal", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.open = false;
    });
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
      this.open = true;
    });
    HTMLDialogElement.prototype.show = vi.fn(function (this: HTMLDialogElement) {
      this.open = true;
    });
  });

  it("renders the delete modal", async () => {
    render(
      <DeleteModal
        isOpen={true}
        isPending={false}
        message="Test Message"
        onDelete={() => {}}
        onOpenChange={() => {}}
        title="Test Title"
        trigger={<div>test</div>}
      />,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Test Title" })).toBeDefined();
    expect(screen.getByText("Test Message")).toBeDefined();
    expect(screen.getByRole("button", { name: "Delete" })).toBeDefined();
  });
});
