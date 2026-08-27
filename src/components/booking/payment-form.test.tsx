import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { PaymentForm } from "./payment-form";

describe("PaymentForm", () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it("renders the form", () => {
    const onSubmit = vi.fn();
    render(<PaymentForm onSubmit={onSubmit} isLoading={false} />);
    expect(screen.getByText(/complete booking/i)).toBeTruthy();
  });

  it("submits CASH method when selected", async () => {
    const onSubmit = vi.fn();
    render(<PaymentForm onSubmit={onSubmit} isLoading={false} />);
    fireEvent.click(screen.getByText(/cash/i));
    fireEvent.click(screen.getByText(/complete booking/i));
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ method: "CASH" }));
    });
  });
});
