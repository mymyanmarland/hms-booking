import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { I18nProvider, useLocale } from "./I18nProvider";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <I18nProvider>{children}</I18nProvider>
);

vi.mock("@/lib/i18n/safe-async-storage", () => ({
  getLocaleStorage: vi.fn().mockResolvedValue(null),
  isUsingInMemoryFallback: vi.fn().mockReturnValue(false),
}));

describe("I18nProvider", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("throws when useLocale is used outside provider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => {
      renderHook(() => useLocale());
    }).toThrow(/must be used within an I18nProvider/i);
    consoleError.mockRestore();
  });

  it("provides default English locale after hydration", async () => {
    const { result } = renderHook(() => useLocale(), { wrapper });

    await waitFor(() => {
      expect(result.current.isHydrating).toBe(false);
    });

    expect(result.current.locale).toBe("en");
    expect(result.current.isMyanmar).toBe(false);
  });
});
