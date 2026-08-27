import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BookingForm } from "./booking-form";

describe("BookingForm", () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it("renders the form", () => {
    const onSubmit = vi.fn();
    render(<BookingForm onSubmit={onSubmit} isLoading={false} />);
    expect(screen.getByText(/continue/i)).toBeTruthy();
  });

  it("calls onSubmit with valid data", async () => {
    const onSubmit = vi.fn();
    render(<BookingForm onSubmit={onSubmit} isLoading={false} />);

    // React Native TextInput renders as <input> in jsdom
    const inputs = screen.getAllByRole("textbox") as HTMLInputElement[];
    fireEvent.change(inputs[0], { target: { value: "John" } });
    fireEvent.change(inputs[1], { target: { value: "Doe" } });
    fireEvent.change(inputs[2], { target: { value: "john@example.com" } });

    fireEvent.click(screen.getByText(/continue/i));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          guestFirstName: "John",
          guestLastName: "Doe",
          guestEmail: "john@example.com",
        })
      );
    });
  });

  it("does not call onSubmit when validation fails", async () => {
    const onSubmit = vi.fn();
    render(<BookingForm onSubmit={onSubmit} isLoading={false} />);

    const inputs = screen.getAllByRole("textbox") as HTMLInputElement[];
    // Leave first name empty
    fireEvent.change(inputs[0], { target: { value: "" } });
    fireEvent.change(inputs[1], { target: { value: "Doe" } });
    fireEvent.change(inputs[2], { target: { value: "john@example.com" } });

    fireEvent.click(screen.getByText(/continue/i));

    await waitFor(() => {
      expect(onSubmit).not.toHaveBeenCalled();
    });
  });

  it("renders with provided defaultValues reflected in input values", () => {
    const onSubmit = vi.fn();
    render(
      <BookingForm
        onSubmit={onSubmit}
        isLoading={false}
        defaultValues={{
          guestFirstName: "Alice",
          guestLastName: "Smith",
          guestEmail: "alice@example.com",
        }}
      />
    );

    const inputs = screen.getAllByRole("textbox") as HTMLInputElement[];
    expect(inputs[0].value).toBe("Alice");
    expect(inputs[1].value).toBe("Smith");
    expect(inputs[2].value).toBe("alice@example.com");
  });
});
