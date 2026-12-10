import { render, screen, within } from '@testing-library/react';
import { App } from '../src/App';
import userEvent from '@testing-library/user-event';
import { getCoordinates, getWeather } from '../src/services/weather';

vi.mock('../src/services/weather');

async function searchCity(city: string) {
  const user = userEvent.setup();
  await user.type(screen.getByRole('textbox', { name: 'City' }), city);
  await user.click(screen.getByRole('button', { name: 'Search for weather' }));
  return user;
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mocked(getCoordinates).mockResolvedValue({
      id: 1,
      name: 'Yerevan',
      latitude: 40.18,
      longitude: 44.51,
    });
    vi.mocked(getWeather).mockResolvedValue({
      temp: 20,
      tempUnits: '°C',
      code: 0,
      fetchedAt: '12:00',
    });
  });

  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });

  it('shows weather for the searched city', async () => {
    render(<App />);

    await searchCity('Yerevan');

    expect(await screen.findByRole('heading', { name: 'Yerevan' })).toBeInTheDocument();
    expect(screen.getByText(/Temperature: 20/u)).toBeInTheDocument();
  });

  it('adds the current city to saved locations', async () => {
    render(<App />);
    const user = await searchCity('Yerevan');

    await user.click(await screen.findByRole('button', { name: 'Save location' }));

    const saved = screen.getByRole('region', { name: 'Saved locations' });
    expect(within(saved).getByRole('heading', { name: 'Yerevan' })).toBeInTheDocument();
  });
});
