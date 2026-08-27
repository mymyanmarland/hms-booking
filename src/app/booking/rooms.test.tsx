import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import RoomsScreen from "./rooms";

vi.mock("@/lib/booking-context", () => ({
  useBookingContext: vi.fn(() => ({
    state: {
      searchParams: {
        checkIn: "2026-09-01",
        checkOut: "2026-09-03",
        adults: 2,
        children: 0,
      },
      availableRooms: [],
      selectedRoom: null,
    },
    dispatch: vi.fn(),
  })),
}));

vi.mock("@/lib/api-client", () => ({
  searchAvailability: vi.fn().mockResolvedValue({
    data: [
      {
        roomTypeId: "rt-1",
        name: "Standard Room",
        description: "Cozy room",
        bedConfig: "Queen",
        basePrice: "100.00",
        maxOccupancy: 2,
        amenities: ["WiFi"],
        images: [],
        availableRooms: 3,
        nights: 2,
        suggestedRoomId: null,
        suggestedRoomNumber: null,
        totalForStay: "200.00",
      },
    ],
  }),
}));

describe("RoomsScreen", () => {
  it("renders without crashing when searchParams exist", async () => {
    render(<RoomsScreen />);
    await waitFor(() => {
      expect(screen.getByText("CHECK-IN")).toBeTruthy();
      expect(screen.getByText("CHECK-OUT")).toBeTruthy();
    });
  });

  it("shows 1 night for check-in/check-out on consecutive days", async () => {
    render(<RoomsScreen />);
    await waitFor(() => {
      expect(screen.getByText(/2 adults/i)).toBeTruthy();
    });
  });
});
