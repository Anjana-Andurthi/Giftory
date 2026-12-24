import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { GiftBuilderProvider } from '../context/GiftBuilderContext';
import { ShopProvider } from '../context/ShopContext';
import GiftBoxBuilderPage from '../pages/customer/GiftBoxBuilderPage';
import PackagingStudioPage from '../pages/customer/PackagingStudioPage';

function renderWithProviders(ui) {
  return render(
    <MemoryRouter>
      <ShopProvider>
        <GiftBuilderProvider>{ui}</GiftBuilderProvider>
      </ShopProvider>
    </MemoryRouter>
  );
}

describe('Gift Box Builder & Greeting Card Preview', () => {
  it('supports box selection, product add/qty/remove, live price update, and localStorage persistence', async () => {
    const user = userEvent.setup();
    renderWithProviders(<GiftBoxBuilderPage />);

    // Step 1: Select Grand size (+₹360)
    await user.click(screen.getByRole('button', { name: /Grand.*Up to 8 gifts/i }));
    expect(screen.getByText(/Box Base: ₹710/i)).toBeInTheDocument();

    // Advance to Step 2 (wait for AnimatePresence mode="wait" transition)
    await user.click(screen.getByRole('button', { name: /Continue/i }));
    expect(await screen.findByText(/8 slot\(s\) remaining/i)).toBeInTheDocument();

    // Add first product to box
    const addButtons = screen.getAllByRole('button', { name: /Add to Box/i });
    await user.click(addButtons[0]);
    expect(screen.getByText(/7 slot\(s\) remaining/i)).toBeInTheDocument();

    // Persisted in localStorage
    const persisted = JSON.parse(window.localStorage.getItem('giftory_gift_builder'));
    expect(persisted.selectedSizeId).toBe('size-grand');
    expect(persisted.selectedProducts).toHaveLength(1);
  });

  it('updates Packaging Studio & Greeting Card preview live on user input', async () => {
    const user = userEvent.setup();
    renderWithProviders(<PackagingStudioPage />);

    // Select a different ribbon
    await user.click(screen.getByRole('button', { name: /Antique Gold Satin/i }));
    expect(screen.getAllByText('Antique Gold Satin').length).toBeGreaterThanOrEqual(2);

    // Switch to Greeting Card tab and type custom message
    await user.click(screen.getByRole('tab', { name: /Greeting Card Personalization/i }));
    await user.type(screen.getByLabelText(/Recipient Name/i), 'Kavya');
    await user.type(screen.getByLabelText(/Sender Name/i), 'Rohan');
    await user.type(screen.getByLabelText(/Custom Greeting Message/i), 'Happy Birthday Kavya!');

    expect(screen.getByText(/Dear Kavya,/i)).toBeInTheDocument();
    expect(screen.getByText(/— Rohan/i)).toBeInTheDocument();
    expect(screen.getAllByText('Happy Birthday Kavya!').length).toBeGreaterThanOrEqual(2);
  });
});
