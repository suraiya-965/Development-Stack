# 🚀 Dev Stack – Explore & Build Your Technology Stack

**Dev Stack** is a responsive technology exploration platform where developers can discover different web development technologies and build their own personalized technology stack. Users can explore technology cards, view details, and select their favorite technologies in one place.

## 🌐 Live Demo

[Visit devtools-stack](https://devtools-stack.netlify.app//)

## ✨ Features

- **Explore Technologies:** Browse different technologies with their logos, descriptions, categories, difficulty levels, and ratings.
- **Build Your Own Stack:** Add your favorite technologies to Your Stack, remove individual items, or clear the entire stack. Duplicate selections are prevented.
- **Interactive Notifications & Responsive Design:** Get instant notifications using React-Toastify for adding, removing, and duplicate attempts. Enjoy a responsive interface across mobile, tablet, and desktop devices.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| TypeScript | Type safety and better development experience |
| Tailwind CSS | Styling and responsive design |
| DaisyUI | Pre-built UI components |
| React-Toastify | Displaying toast notifications |
| JSON | Storing technology data |
| Vite | Development server and production build |
| React Hooks | Managing state and asynchronous data |

## 📸 Project Overview

### Available Technologies
Explore technology cards with icons, descriptions, categories, difficulty levels, and ratings.

### Your Stack
Build a personalized stack by adding and removing technologies.

### Responsive Design
A clean and user-friendly interface for desktop, tablet, and mobile devices.

---

# 📚 React Interview Questions & Answers

### 1. What is JSX, and why is it used in React?

JSX stands for JavaScript XML. It allows us to write HTML-like code inside JavaScript. React uses JSX to describe how the user interface should look, making components easier to read and write.

### 2. What is the difference between props and state?

- **Props:** Props are used to pass data from a parent component to a child component. They are read-only.
- **State:** State is used to store and manage data inside a component. It can change over time and update the UI.

### 3. What does the `useState` hook do, and where did you use it in this project?

The `useState` hook allows us to manage state in functional components.

In this project, I used `useState` in the `TechnologyData` component to store selected technologies. When a user adds or removes a technology, the UI updates automatically.

### 4. What does the `useEffect` hook do, and why did you need it to load the JSON data?

The `useEffect` hook is used to perform side effects in React, such as fetching data, updating document titles, and setting up event listeners.

In this project, I did not use `useEffect` to load JSON data. Instead, I used `fetch()` with a Promise and React's `Suspense` and `use()` API to load the local JSON data.

### 5. Why does every item in a `.map()` list need a unique `key` prop?

A unique `key` helps React identify which items have changed, been added, or removed from a list. It helps React update the UI efficiently and avoid rendering issues.

In this project, I used `technology.id` as the key for technology cards and selected stack items.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means displaying different UI elements based on a condition.

In this project, I used conditional rendering to show an empty stack message when no technologies are selected. When technologies are added, the selected technology list appears instead.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

We can pass data from a parent to a child using props.

A child can communicate with the parent by calling a callback function passed through props.

In this project, `TechnologyData` passes `technologyData` and `onAddToStack` to `AvailableTech`. When a user clicks the Add to Stack button, the child calls `onAddToStack()` to send the selected technology back to the parent.

---

## 👩‍💻 Author

**Dev Stack**

Built with ❤️ using React, TypeScript, and Tailwind CSS.

