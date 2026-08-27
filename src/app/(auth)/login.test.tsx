import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import LoginScreen from "./login";

vi.mock("@/lib/auth/provider", () => ({
  useAuthContext: vi.fn(() => ({
    signInWithOtp: vi.fn().mockResolvedValue({}),
    verifySignInOtp: vi.fn(),
    refreshSession: vi.fn(),
  })),
}));

vi.mock("@/lib/i18n/I18nProvider", () => ({
  useLocale: vi.fn(() => ({ t: (k: string) => k, isHydrating: false, locale: "en" })),
}));

vi.mock("@/lib/auth/validators", () => ({
  validateLogin: vi.fn(() => ({})),
  hasErrors: vi.fn(() => false),
}));

describe("LoginScreen", () => {
  it("renders without crashing", () => {
    render(<LoginScreen />);
  });
});
