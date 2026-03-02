import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import FeatureToggle from "./FeatureToggle";

describe("FeatureToggle", () => {
  // ---- Normal cases (3) ----
  // 1. Dark Mode enabled to show feature name when enabled.
  // 2. Payments disabled and shows correct message.
  // 3. Chat Support enabled  to show multiple features together.
  it("shows featureName when enabled", () => {
    render(<FeatureToggle isEnabled={true} featureName="Dark Mode" />);
    expect(screen.getByText("Dark Mode")).toBeInTheDocument();
  });
   // 2. Payments disabled and shows correct message.
   // 3. Chat Support enabled  to show multiple features together.
   // 2. Payments disabled and shows correct message.
  it("shows disabled message when disabled", () => {
    render(<FeatureToggle isEnabled={false} featureName="Payments" />);
    expect(screen.getByText("Feature Payments is disabled")).toBeInTheDocument();
  });
    // 3. Chat Support enabled  to show multiple features together.
    // 2. Payments disabled and shows correct message.
    // 3. Chat Support enabled  to show multiple features together.
  it("renders different features correctly", () => {
    render(
      <>
        <FeatureToggle isEnabled={true} featureName="Chat" /> 
        <FeatureToggle isEnabled={false} featureName="Search" />
      </>
    );
    // Chat enabled shows feature name, Search disabled shows correct message.
    // This test ensures multiple features can be rendered together with correct states.
    // Chat enabled shows feature name, Search disabled shows correct message.
    expect(screen.getByText("Chat")).toBeInTheDocument();
    expect(screen.getByText("Feature Search is disabled")).toBeInTheDocument();
  });

  // ---- Edge cases (3) ----
  // 1. Empty featureName should still show correct messages for both enabled and disabled states.
  // 2. Undefined isEnabled should be treated as disabled (falsy) and show the disabled message.
    // 1. Empty featureName should still show correct messages for both enabled and disabled states.
  it("handles empty featureName when enabled", () => {
    render(<FeatureToggle isEnabled={true} featureName="" />);
    // enabled shows the featureName (empty) -> easiest check: paragraph exists
    // This test checks that even with an empty featureName, the component renders without errors and shows the correct message when enabled.
    expect(screen.getByText("", { selector: "p" })).toBeInTheDocument();
  });
  // 2. Undefined isEnabled should be treated as disabled (falsy) and show the disabled message.
  // 1. Empty featureName should still show correct messages for both enabled and disabled states.
  it("handles empty featureName when disabled", () => {
    render(<FeatureToggle isEnabled={false} featureName="" />);
    expect(screen.getByText("Feature  is disabled")).toBeInTheDocument();
  });
  // 2. Undefined isEnabled should be treated as disabled (falsy) and show the disabled message.

  it("treats undefined isEnabled as disabled (falsy)", () => {
    render(<FeatureToggle featureName="Beta" />);
    expect(screen.getByText("Feature Beta is disabled")).toBeInTheDocument();
  });
});