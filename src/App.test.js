import { render, screen } from '@testing-library/react';
import App from './App';

test('renders store name from receipt data', () => {
  render(<App />);
  const storeName = screen.getByText(/Panda Townmart/i);
  expect(storeName).toBeInTheDocument();
});
