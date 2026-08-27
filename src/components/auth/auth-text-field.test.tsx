import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AuthTextField } from "./AuthTextField";

describe("AuthTextField", () => {
  it("renders label when provided", () => {
    render(<AuthTextField label="Email" placeholder="Enter email" />);
    expect(screen.getByText("Email")).toBeTruthy();
  });

  it("renders error message when provided", () => {
    render(<AuthTextField label="Email" error="Invalid email" placeholder="Enter email" />);
    expect(screen.getByText("Invalid email")).toBeTruthy();
  });

  it("renders array error as first item", () => {
    render(
      <AuthTextField
        label="Email"
        error={["First error", "Second error"]}
        placeholder="Enter email"
      />
    );
    expect(screen.getByText("First error")).toBeTruthy();
    expect(screen.queryByText("Second error")).toBeNull();
  });

  it("forwards value to TextInput", () => {
    const onChange = vi.fn();
    render(
      <AuthTextField
        label="Email"
        value="john@example.com"
        onChangeText={onChange}
        placeholder="Enter email"
      />
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toBe("john@example.com");
  });

  it("renders right adornment when provided", () => {
    render(
      <AuthTextField
        label="Password"
        placeholder="Enter password"
        rightAdornment={<span data-testid="eye-icon">X</span>}
      />
    );
    expect(screen.getByTestId("eye-icon")).toBeTruthy();
  });
});
