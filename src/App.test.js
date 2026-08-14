// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders SparkForge title', () => {
    render(<App />);
    const titleElement = screen.getByText(/SparkForge/i);
    expect(titleElement).toBeInTheDocument();
});
