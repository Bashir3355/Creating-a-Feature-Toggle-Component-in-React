// src/FeatureToggle.jsx
// This component is a simple feature toggle that displays the feature name if enabled, or a disabled message if not.
// It takes two props: isEnabled (boolean) to determine if the feature is active, and featureName (string) to display the name of the feature.
export default function FeatureToggle({ isEnabled, featureName }) {
  return (
    <p>
      {isEnabled ? featureName : `Feature ${featureName} is disabled`}
    </p>
  ); 
}