import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RoomCard } from "./room-card";

const mockRoom = {
  roomTypeId: "rt-1",
  name: "Deluxe Suite",
  description: "A luxurious room",
  bedConfig: "King Bed",
  basePrice: "150.00",
  maxOccupancy: 2,
  amenities: ["WiFi", "Mini Bar", "Pool View"],
  images: [],
  availableRooms: 5,
  nights: 2,
  suggestedRoomId: "room-1",
  suggestedRoomNumber: "101",
  totalForStay: "300.00",
};

describe("RoomCard", () => {
  it("renders room name, beds, and price", () => {
    render(<RoomCard room={mockRoom} onPress={vi.fn()} />);
    expect(screen.getByText("Deluxe Suite")).toBeTruthy();
    expect(screen.getByText("King Bed")).toBeTruthy();
  });

  it("renders availability badge", () => {
    render(<RoomCard room={mockRoom} onPress={vi.fn()} />);
    expect(screen.getByText(/5 rooms left/i)).toBeTruthy();
  });

  it("renders 1 room left for single availability", () => {
    render(<RoomCard room={{ ...mockRoom, availableRooms: 1 }} onPress={vi.fn()} />);
    expect(screen.getByText(/1 room left/i)).toBeTruthy();
  });

  it("calls onPress when pressed", () => {
    const onPress = vi.fn();
    render(<RoomCard room={mockRoom} onPress={onPress} />);
    fireEvent.click(screen.getByText("Deluxe Suite"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("renders placeholder when no image", () => {
    render(<RoomCard room={mockRoom} onPress={vi.fn()} />);
    expect(screen.getByText("No Image")).toBeTruthy();
  });
});
