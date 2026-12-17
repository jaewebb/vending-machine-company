import { Dialog } from "@base-ui/react/dialog";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
    const mockHandle = Dialog.createHandle<undefined>();
    const user = userEvent.setup();

    render(
      <>
        <Dialog.Trigger handle={mockHandle}>Open</Dialog.Trigger>
        <DeleteModal
          confirmLabel="Delete"
          handle={mockHandle}
          isPending={false}
          message="Test Message"
          title="Test Title"
        />
        ,
      </>,
    );
    await user.click(await screen.findByRole("button", { name: /open/i }));
    expect(screen.getByRole("heading", { level: 2, name: "Test Title" })).toBeDefined();
    expect(screen.getByText("Test Message")).toBeDefined();
    expect(screen.findByRole("button", { name: /delete/i })).toBeDefined();
  });
});
