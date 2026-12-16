import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SearchBar } from '../../src/components/SearchBar';

function setup(isLoading = false) {
  const onSearch = vi.fn();
  const user = userEvent.setup();
  render(<SearchBar onSearch={onSearch} isLoading={isLoading} />);
  return { onSearch, user };
}

const city = () => screen.getByRole('textbox', { name: 'City' });
const searchButton = () => screen.getByRole('button', { name: 'Search for weather' });

describe('SearchBar', () => {
  it('calls onSearch with the trimmed city and default units', async () => {
    const { onSearch, user } = setup();

    await user.type(city(), '  Yerevan  ');
    await user.click(searchButton());

    expect(onSearch).toHaveBeenCalledWith({ city: 'Yerevan', units: 'metric' });
  });

  it('calls onSearch with the selected units', async () => {
    const { onSearch, user } = setup();

    await user.type(city(), 'Yerevan');
    await user.selectOptions(
      screen.getByRole('combobox', { name: 'Temperature units' }),
      'imperial',
    );
    await user.click(searchButton());

    expect(onSearch).toHaveBeenCalledWith({ city: 'Yerevan', units: 'imperial' });
  });

  it('disables the search button when the city is empty or blank', async () => {
    const { user } = setup();
    expect(searchButton()).toBeDisabled();

    await user.type(city(), '   ');
    expect(searchButton()).toBeDisabled();

    await user.type(city(), 'Yerevan');
    expect(searchButton()).toBeEnabled();
  });

  it('disables the search button while loading', async () => {
    const { user } = setup(true);

    await user.type(city(), 'Yerevan');

    expect(searchButton()).toBeDisabled();
  });
});
