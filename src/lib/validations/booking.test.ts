import { describe, it, expect } from "vitest";
import {
  searchFormSchema,
  guestInfoSchema,
  paymentSchema,
} from "./booking";

describe("searchFormSchema", () => {
  const futureDate = (daysAhead: number) => {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().slice(0, 10);
  };

  it("passes with valid check-in, check-out, and guests", () => {
    const result = searchFormSchema.safeParse({
      checkIn: futureDate(1),
      checkOut: futureDate(3),
      adults: 2,
      children: 1,
    });
    expect(result.success).toBe(true);
  });

  it("fails when check-in is in the past", () => {
    const result = searchFormSchema.safeParse({
      checkIn: "2020-01-01",
      checkOut: futureDate(2),
      adults: 1,
      children: 0,
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toMatch(/past/i);
  });

  it("fails when check-out is not after check-in", () => {
    const checkIn = futureDate(2);
    const result = searchFormSchema.safeParse({
      checkIn,
      checkOut: checkIn,
      adults: 1,
      children: 0,
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("checkOut");
  });

  it("fails when adults < 1", () => {
    const result = searchFormSchema.safeParse({
      checkIn: futureDate(1),
      checkOut: futureDate(2),
      adults: 0,
      children: 0,
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("adults");
  });

  it("defaults children to 0 when omitted", () => {
    const result = searchFormSchema.safeParse({
      checkIn: futureDate(1),
      checkOut: futureDate(2),
      adults: 1,
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.children).toBe(0);
    }
  });
});

describe("guestInfoSchema", () => {
  it("passes with valid guest info", () => {
    const result = guestInfoSchema.safeParse({
      guestFirstName: "John",
      guestLastName: "Doe",
      guestEmail: "john@example.com",
      guestPhone: "1234567890",
      specialRequests: "Late check-in",
    });
    expect(result.success).toBe(true);
  });

  it("fails when first name is empty", () => {
    const result = guestInfoSchema.safeParse({
      guestFirstName: "",
      guestLastName: "Doe",
      guestEmail: "john@example.com",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("guestFirstName");
  });

  it("fails when email is invalid", () => {
    const result = guestInfoSchema.safeParse({
      guestFirstName: "John",
      guestLastName: "Doe",
      guestEmail: "not-an-email",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("guestEmail");
  });

  it("accepts empty phone and specialRequests", () => {
    const result = guestInfoSchema.safeParse({
      guestFirstName: "John",
      guestLastName: "Doe",
      guestEmail: "john@example.com",
    });
    expect(result.success).toBe(true);
  });

  it("fails when phone is too short", () => {
    const result = guestInfoSchema.safeParse({
      guestFirstName: "John",
      guestLastName: "Doe",
      guestEmail: "john@example.com",
      guestPhone: "123",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("guestPhone");
  });

  it("fails when specialRequests exceeds 500 chars", () => {
    const result = guestInfoSchema.safeParse({
      guestFirstName: "John",
      guestLastName: "Doe",
      guestEmail: "john@example.com",
      specialRequests: "a".repeat(501),
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toMatch(/too long/i);
  });
});

describe("paymentSchema", () => {
  it("passes CASH method without card details", () => {
    const result = paymentSchema.safeParse({
      method: "CASH",
      cardNumber: "",
      cardExpiry: "",
      cardCvv: "",
      cardName: "",
    });
    expect(result.success).toBe(true);
  });

  it("passes CARD method with valid card fields", () => {
    const result = paymentSchema.safeParse({
      method: "CARD",
      cardNumber: "4111 1111 1111 1111",
      cardExpiry: "12/28",
      cardCvv: "123",
      cardName: "John Doe",
    });
    expect(result.success).toBe(true);
  });

  it("fails CARD when card number is too short", () => {
    const result = paymentSchema.safeParse({
      method: "CARD",
      cardNumber: "4111",
      cardExpiry: "12/28",
      cardCvv: "123",
      cardName: "John Doe",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("cardNumber");
  });

  it("fails CARD when expiry format is wrong", () => {
    const result = paymentSchema.safeParse({
      method: "CARD",
      cardNumber: "4111 1111 1111 1111",
      cardExpiry: "12-28",
      cardCvv: "123",
      cardName: "John Doe",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("cardExpiry");
  });

  it("fails CARD when CVV has letters", () => {
    const result = paymentSchema.safeParse({
      method: "CARD",
      cardNumber: "4111 1111 1111 1111",
      cardExpiry: "12/28",
      cardCvv: "12a",
      cardName: "John Doe",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("cardCvv");
  });

  it("fails CARD when cardholder name is empty", () => {
    const result = paymentSchema.safeParse({
      method: "CARD",
      cardNumber: "4111 1111 1111 1111",
      cardExpiry: "12/28",
      cardCvv: "123",
      cardName: "",
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].path).toContain("cardName");
  });
});
