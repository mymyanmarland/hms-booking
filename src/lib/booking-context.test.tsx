import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, renderHook } from "@testing-library/react";
import { BookingProvider, useBookingContext } from "./booking-context";

describe("BookingProvider", () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it("throws when used outside of provider", () => {
    expect(() => {
      const { result } = renderHook(() => useBookingContext());
      result.current;
    }).toThrow(/must be used within a BookingProvider/i);
  });

  it("provides initial empty state", () => {
    const Consumer = () => {
      const { state } = useBookingContext();
      return (
        <div>
          <span data-testid="search">{String(state.searchParams === null)}</span>
          <span data-testid="rooms">{state.availableRooms.length}</span>
          <span data-testid="selected">{String(state.selectedRoom === null)}</span>
          <span data-testid="result">{String(state.bookingResult === null)}</span>
          <span data-testid="loading">{String(state.isLoading)}</span>
          <span data-testid="error">{state.error ?? "null"}</span>
        </div>
      );
    };
    render(<BookingProvider><Consumer /></BookingProvider>);
    expect(screen.getByTestId("search")).toHaveTextContent("true");
    expect(screen.getByTestId("rooms")).toHaveTextContent("0");
    expect(screen.getByTestId("selected")).toHaveTextContent("true");
    expect(screen.getByTestId("result")).toHaveTextContent("true");
    expect(screen.getByTestId("loading")).toHaveTextContent("false");
    expect(screen.getByTestId("error")).toHaveTextContent("null");
  });

  it("RESET restores initial state", () => {
    const Consumer = () => {
      const { state, dispatch } = useBookingContext();
      return (
        <div>
          <span data-testid="loading">{String(state.isLoading)}</span>
          <span data-testid="error">{state.error ?? "null"}</span>
          <button onClick={() => dispatch({ type: "SET_ERROR", payload: "Error" })}>Set Error</button>
          <button onClick={() => dispatch({ type: "SET_LOADING", payload: true })}>Set Loading</button>
          <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
        </div>
      );
    };
    render(<BookingProvider><Consumer /></BookingProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Set Error" }));
    fireEvent.click(screen.getByRole("button", { name: "Set Loading" }));
    expect(screen.getByTestId("loading")).toHaveTextContent("true");
    expect(screen.getByTestId("error")).toHaveTextContent("Error");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByTestId("loading")).toHaveTextContent("false");
    expect(screen.getByTestId("error")).toHaveTextContent("null");
  });
});
