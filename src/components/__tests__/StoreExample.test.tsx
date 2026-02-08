import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { PaperProvider } from 'react-native-paper';
import { StoreExample } from '../StoreExample';
import { useAppStore } from '@/store/useAppStore';

// Wrapper with providers
const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return <PaperProvider>{children}</PaperProvider>;
};

const customRender = (ui: React.ReactElement, options = {}) =>
  render(ui, { wrapper: AllTheProviders, ...options });

describe('StoreExample', () => {
  beforeEach(() => {
    // Reset store before each test
    useAppStore.setState({ count: 0, isDarkMode: false });
  });

  it('renders correctly', () => {
    customRender(<StoreExample />);
    expect(screen.getByText('Zustand Store Example')).toBeTruthy();
  });

  it('increments counter when increment button is pressed', () => {
    customRender(<StoreExample />);
    
    const incrementButton = screen.getByText('Increment');
    fireEvent.press(incrementButton);
    
    // Counter should now be 1
    expect(screen.getByText('1')).toBeTruthy();
  });

  it('decrements counter when decrement button is pressed', () => {
    // Set initial count to 5
    useAppStore.setState({ count: 5 });
    
    customRender(<StoreExample />);
    
    const decrementButton = screen.getByText('Decrement');
    fireEvent.press(decrementButton);
    
    // Counter should now be 4
    expect(screen.getByText('4')).toBeTruthy();
  });

  it('resets counter when reset button is pressed', () => {
    // Set initial count to 10
    useAppStore.setState({ count: 10 });
    
    customRender(<StoreExample />);
    
    const resetButton = screen.getByText('Reset');
    fireEvent.press(resetButton);
    
    // Counter should now be 0
    expect(screen.getByText('0')).toBeTruthy();
  });
});
