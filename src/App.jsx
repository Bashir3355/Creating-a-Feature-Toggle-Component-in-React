// src/App.jsx
import FeatureToggle from "./components/FeatureToggle"; // Importing the FeatureToggle component to use in the App component
import "./App.css";
// This component demonstrates the use of FeatureToggle with various features and states.

export default function App() {
  return (
    // ---- Normal cases (3) ----
    // 1. Dark Mode enabled to show feature name when enabled
    // 2. Payments disabled and shows correct message
    // 3. Chat Support enabled  to show multiple features together
    <main className="wrap">
      <h1>Feature Toggle Demo</h1>

      <FeatureToggle isEnabled={true} featureName="Dark Mode" />
      <FeatureToggle isEnabled={false} featureName="Payments" />
      <FeatureToggle isEnabled={true} featureName="Chat Support" />
    </main>
  );
}