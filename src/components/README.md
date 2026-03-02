Feature Toggle Demo (React + Vite)

This project is a Feature Toggle demo application built using React with Vite. The purpose of this assignment is to demonstrate conditional rendering based on props without using state management or user interaction.

The core of the application is a reusable FeatureToggle component. This component accepts two props:

isEnabled (boolean)

featureName (string)

When isEnabled is true, the component displays the feature name. When isEnabled is false, it renders a message indicating that the feature is disabled. This demonstrates how React components can conditionally render content based on external conditions passed through props.

In App.jsx, the FeatureToggle component is rendered multiple times with different prop values to simulate various application features being enabled or disabled. This highlights component reusability and reinforces React best practices.

The project also includes automated tests that validate the component’s behavior under normal conditions and edge cases, ensuring the correct output is rendered for different prop values.

How to Run the Project

Make sure Node.js is installed.

Open a terminal and navigate to the project directory:

cd feature-toggle-demo

Install dependencies:

npm install

Start the development server:

npm run dev

Open the browser and visit the URL shown in the terminal (usually http://localhost:5173).

How to Run Tests
npm test
Technologies Used

React

Vite

JavaScript (ES6)

CSS

Vitest & React Testing Library

This project demonstrates effective use of React props, conditional rendering, reusable components, and basic testing practices.