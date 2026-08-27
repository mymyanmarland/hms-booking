import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { AuthProvider, useAuthContext } from "./provider";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
);

vi.mock("@/lib/auth/client", () => ({
  authClient: {
    getSession: vi.fn().mockResolvedValue({ data: null }),
    signIn: {
      email: vi.fn(),
    },
    signUp: {
      email: vi.fn(),
    },
    signOut: vi.fn(),
  },
  requestEmailVerificationOtp: vi.fn().mockResolvedValue({ }),
  requestForgotPasswordOtp: vi.fn().mockResolvedValue({ }),
  resetPasswordWithOtp: vi.fn().mockResolvedValue({ }),
  sendSignInOtp: vi.fn().mockResolvedValue({ }),
  signInWithOtp: vi.fn().mockResolvedValue({ }),
  verifyEmailOtp: vi.fn().mockResolvedValue({ }),
}));

describe("AuthProvider", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("throws when used outside provider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => {
      renderHook(() => useAuthContext());
    }).toThrow(/must be used within an AuthProvider/i);
    consoleError.mockRestore();
  });

  it("starts with loading true and no user", async () => {
    const { result } = renderHook(() => useAuthContext(), { wrapper });
    expect(result.current.user).toBeNull();
    expect(result.current.isLoading).toBe(true);
  });
});
