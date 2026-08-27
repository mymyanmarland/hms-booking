import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GuestCounter } from "./guest-counter";

const noop = vi.fn();

describe("GuestCounter", () => {
  beforeEach(() => { vi.clearAllMocks(); });

  it("renders adults and children labels", () => {
    render(
      <GuestCounter
        adults={2}
        children={0}
        onAdultsChange={noop}
        onChildrenChange={noop}
      />
    );
    expect(screen.getByText("Adults")).toBeTruthy();
    expect(screen.getByText("Children")).toBeTruthy();
  });

  it("decrements adults when minus is clicked", () => {
    const onAdultsChange = vi.fn();
    render(
      <GuestCounter adults={2} children={0} onAdultsChange={onAdultsChange} onChildrenChange={noop} />
    );
    fireEvent.click(screen.getByTestId("adults-minus"));
    expect(onAdultsChange).toHaveBeenCalledWith(1);
  });

  it("does not decrement adults below 1", () => {
    const onAdultsChange = vi.fn();
    render(
      <GuestCounter adults={1} children={0} onAdultsChange={onAdultsChange} onChildrenChange={noop} />
    );
    fireEvent.click(screen.getByTestId("adults-minus"));
    expect(onAdultsChange).not.toHaveBeenCalled();
  });

  it("increments adults when plus is clicked", () => {
    const onAdultsChange = vi.fn();
    render(
      <GuestCounter adults={2} children={0} onAdultsChange={onAdultsChange} onChildrenChange={noop} />
    );
    fireEvent.click(screen.getByTestId("adults-plus"));
    expect(onAdultsChange).toHaveBeenCalledWith(3);
  });

  it("caps adults at 6", () => {
    const onAdultsChange = vi.fn();
    render(
      <GuestCounter adults={6} children={0} onAdultsChange={onAdultsChange} onChildrenChange={noop} />
    );
    fireEvent.click(screen.getByTestId("adults-plus"));
    expect(onAdultsChange).not.toHaveBeenCalled();
  });

  it("decrements children when minus is clicked", () => {
    const onChildrenChange = vi.fn();
    render(
      <GuestCounter adults={2} children={2} onAdultsChange={noop} onChildrenChange={onChildrenChange} />
    );
    fireEvent.click(screen.getByTestId("children-minus"));
    expect(onChildrenChange).toHaveBeenCalledWith(1);
  });

  it("does not decrement children below 0", () => {
    const onChildrenChange = vi.fn();
    render(
      <GuestCounter adults={2} children={0} onAdultsChange={noop} onChildrenChange={onChildrenChange} />
    );
    fireEvent.click(screen.getByTestId("children-minus"));
    expect(onChildrenChange).not.toHaveBeenCalled();
  });

  it("increments children when plus is clicked", () => {
    const onChildrenChange = vi.fn();
    render(
      <GuestCounter adults={2} children={0} onAdultsChange={noop} onChildrenChange={onChildrenChange} />
    );
    fireEvent.click(screen.getByTestId("children-plus"));
    expect(onChildrenChange).toHaveBeenCalledWith(1);
  });

  it("caps children at 6", () => {
    const onChildrenChange = vi.fn();
    render(
      <GuestCounter adults={2} children={6} onAdultsChange={noop} onChildrenChange={onChildrenChange} />
    );
    fireEvent.click(screen.getByTestId("children-plus"));
    expect(onChildrenChange).not.toHaveBeenCalled();
  });
});
