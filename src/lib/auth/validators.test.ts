import { describe, it, expect } from "vitest";
import {
  loginSchema,
  registerSchema,
  otpSchema,
  emailSchema,
  resetPasswordSchema,
  validateLogin,
  validateRegister,
  validateOtp,
  validateEmail,
  validateResetPassword,
  hasErrors,
} from "./validators";

describe("hasErrors", () => {
  it("returns true when errors exist", () => {
    expect(hasErrors({ email: ["Invalid"] })).toBe(true);
  });

  it("returns false when no errors", () => {
    expect(hasErrors({})).toBe(false);
  });
});

describe("validateLogin", () => {
  it("returns empty errors for valid credentials", () => {
    const errors = validateLogin({ email: "john@example.com", password: "password123" });
    expect(errors).toEqual({});
  });

  it("returns field errors for missing email", () => {
    const errors = validateLogin({ email: "", password: "password123" });
    expect(errors.email).toBeDefined();
  });

  it("returns field errors for invalid email", () => {
    const errors = validateLogin({ email: "not-an-email", password: "password123" });
    expect(errors.email).toBeDefined();
  });

  it("returns field errors for short password", () => {
    const errors = validateLogin({ email: "john@example.com", password: "123" });
    expect(errors.password).toBeDefined();
  });
});

describe("validateRegister", () => {
  it("returns empty errors for valid data", () => {
    const errors = validateRegister({
      name: "John",
      email: "john@example.com",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(errors).toEqual({});
  });

  it("returns error when passwords do not match", () => {
    const errors = validateRegister({
      name: "John",
      email: "john@example.com",
      password: "password123",
      confirmPassword: "different",
    });
    expect(errors.confirmPassword).toBeDefined();
  });

  it("returns error when name is too short", () => {
    const errors = validateRegister({
      name: "J",
      email: "john@example.com",
      password: "password123",
      confirmPassword: "password123",
    });
    expect(errors.name).toBeDefined();
  });
});

describe("validateOtp", () => {
  it("returns empty errors for valid 6-digit code", () => {
    expect(validateOtp("123456")).toEqual({});
  });

  it("returns error for short code", () => {
    const errors = validateOtp("12345");
    expect(errors.code).toBeDefined();
  });

  it("returns error for non-numeric code", () => {
    const errors = validateOtp("abcdef");
    expect(errors.code).toBeDefined();
  });
});

describe("validateEmail", () => {
  it("returns empty errors for valid email", () => {
    expect(validateEmail("john@example.com")).toEqual({});
  });

  it("returns error for empty email", () => {
    expect(validateEmail("")).toEqual({ email: expect.any(Array) });
  });

  it("returns error for invalid email", () => {
    expect(validateEmail("not-an-email")).toEqual({ email: expect.any(Array) });
  });
});

describe("validateResetPassword", () => {
  it("returns empty errors for valid data", () => {
    const errors = validateResetPassword("123456", "password123", "password123");
    expect(errors).toEqual({});
  });

  it("returns error when passwords do not match", () => {
    const errors = validateResetPassword("123456", "password123", "different");
    expect(errors.confirmPassword).toBeDefined();
  });

  it("returns error for short password", () => {
    const errors = validateResetPassword("123456", "1234567", "1234567");
    expect(errors.password).toBeDefined();
  });

  it("returns error for invalid OTP code", () => {
    const errors = validateResetPassword("12345", "password123", "password123");
    expect(errors.code).toBeDefined();
  });
});
