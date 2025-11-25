import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("renders greeting message", () => {
    render(<App />);
    const greetingElement = screen.getByText(/Hello, /i);
    expect(greetingElement).toBeInTheDocument();
});

test("increments counter", () => {
    render(<App />);
    const incrementButton = screen.getByText(/Increment/i);
    fireEvent.click(incrementButton);
    const countElement = screen.getByText(/Count: 1/i);
    expect(countElement).toBeInTheDocument();
});