import { describe, it, expect } from "vitest";

vi.mock("./auth/client", () => ({
  authClient: {},
  API_BASE_URL: "http://localhost:3000",
}));

import { searchAvailability, createBooking } from "./api-client";

describe("api-client", () => {
  describe("searchAvailability", () => {
    it("returns data on successful response", async () => {
      const mockData = { data: [], range: { checkIn: "2026-09-01", checkOut: "2026-09-03", nights: 2 } };
      const mockFetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      });
      const originalFetch = globalThis.fetch;
      Object.defineProperty(globalThis, "fetch", { value: mockFetch, configurable: true });
      try {
        const result = await searchAvailability({ checkIn: "2026-09-01", checkOut: "2026-09-03", adults: 2, children: 0 });
        expect(result).toEqual(mockData);
        expect(mockFetch).toHaveBeenCalledWith(
          "http://localhost:3000/api/public/availability",
          expect.objectContaining({ method: "POST" })
        );
      } finally {
        Object.defineProperty(globalThis, "fetch", { value: originalFetch, configurable: true });
      }
    });

    it("returns ApiError on non-ok response", async () => {
      const mockFetch = vi.fn().mockResolvedValueOnce({
        ok: false,
        json: async () => ({ error: "Server error" }),
      });
      const originalFetch = globalThis.fetch;
      Object.defineProperty(globalThis, "fetch", { value: mockFetch, configurable: true });
      try {
        const result = await searchAvailability({ checkIn: "2026-09-01", checkOut: "2026-09-03", adults: 1 });
        expect(result).toMatchObject({ success: false, error: "Server error" });
      } finally {
        Object.defineProperty(globalThis, "fetch", { value: originalFetch, configurable: true });
      }
    });

    it("returns ApiError on network failure", async () => {
      const mockFetch = vi.fn().mockRejectedValueOnce(new Error("Network unavailable"));
      const originalFetch = globalThis.fetch;
      Object.defineProperty(globalThis, "fetch", { value: mockFetch, configurable: true });
      try {
        const result = await searchAvailability({ checkIn: "2026-09-01", checkOut: "2026-09-03", adults: 1 });
        expect(result).toMatchObject({ success: false });
      } finally {
        Object.defineProperty(globalThis, "fetch", { value: originalFetch, configurable: true });
      }
    });
  });

  describe("createBooking", () => {
    it("returns booking result on success", async () => {
      const mockResult = { success: true, data: { bookingId: "bk-1", confirmationCode: "HMS-2026-ABC" } };
      const mockFetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => mockResult,
      });
      const originalFetch = globalThis.fetch;
      Object.defineProperty(globalThis, "fetch", { value: mockFetch, configurable: true });
      try {
        const result = await createBooking({ roomTypeId: "rt-1", checkIn: "2026-09-01", checkOut: "2026-09-03", adults: 2, children: 0, guestFirstName: "John", guestLastName: "Doe", guestEmail: "john@example.com" });
        expect(result).toEqual(mockResult);
      } finally {
        Object.defineProperty(globalThis, "fetch", { value: originalFetch, configurable: true });
      }
    });

    it("returns ApiError on non-ok response", async () => {
      const mockFetch = vi.fn().mockResolvedValueOnce({
        ok: false,
        json: async () => ({ success: false, error: "Validation failed" }),
      });
      const originalFetch = globalThis.fetch;
      Object.defineProperty(globalThis, "fetch", { value: mockFetch, configurable: true });
      try {
        const result = await createBooking({ roomTypeId: "rt-1", checkIn: "2026-09-01", checkOut: "2026-09-03", adults: 1, children: 0, guestFirstName: "John", guestLastName: "Doe", guestEmail: "john@example.com" });
        expect(result).toMatchObject({ success: false, error: "Validation failed" });
      } finally {
        Object.defineProperty(globalThis, "fetch", { value: originalFetch, configurable: true });
      }
    });

    it("returns ApiError on network failure", async () => {
      const mockFetch = vi.fn().mockRejectedValueOnce(new Error("Connection refused"));
      const originalFetch = globalThis.fetch;
      Object.defineProperty(globalThis, "fetch", { value: mockFetch, configurable: true });
      try {
        const result = await createBooking({ roomTypeId: "rt-1", checkIn: "2026-09-01", checkOut: "2026-09-03", adults: 1, children: 0, guestFirstName: "John", guestLastName: "Doe", guestEmail: "john@example.com" });
        expect(result).toMatchObject({ success: false });
      } finally {
        Object.defineProperty(globalThis, "fetch", { value: originalFetch, configurable: true });
      }
    });
  });
});
