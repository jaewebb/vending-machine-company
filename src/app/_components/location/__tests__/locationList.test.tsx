import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LocationList } from "~/app/_components/location/locationList";

vi.mock("~/trpc/server", () => ({
  HydrateClient: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  api: {
    location: { getAll: { prefetch: vi.fn() } },
  },
}));

vi.mock("~/trpc/react", () => ({
  api: {
    useUtils: vi.fn(() => ({
      location: {
        invalidate: vi.fn(),
      },
    })),
    location: {
      getAll: {
        useSuspenseQuery: vi.fn(() => [[], { data: [], isLoading: false, error: null }]),
      },
      create: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
      delete: {
        useMutation: vi.fn(() => ({ mutate: vi.fn(), isPending: false })),
      },
    },
  },
}));

vi.mock("@base-ui/react/toast", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@base-ui/react/toast")>();
  return {
    ...actual,
    Toast: {
      ...actual.Toast,
      useToastManager: () => ({
        toasts: [],
        add: vi.fn(),
        close: vi.fn(),
        update: vi.fn(),
        promise: vi.fn(),
      }),
    },
  };
});

describe("Location List", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
      this.open = false;
    });
  });

  it("renders the list", async () => {
    render(<LocationList />);

    expect(screen.getByRole("heading", { level: 1, name: "Locations" })).toBeDefined();
  });
});
