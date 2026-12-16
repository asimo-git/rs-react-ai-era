import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SavedLocationItem } from '../../src/components/SavedLocationItem';
import { getWeather } from '../../src/services/weather';
import type { SavedLocation, WeatherData } from '../../src/types';

vi.mock('../../src/services/weather');

const weather: WeatherData = { temp: 20, tempUnits: '°C', code: 0, fetchedAt: '12:00' };

const makeLocation = (overrides: Partial<SavedLocation> = {}): SavedLocation => ({
  id: 'loc-1',
  name: 'Yerevan',
  latitude: 40.18,
  longitude: 44.51,
  units: 'metric',
  status: 'success',
  weather,
  ...overrides,
});

function setup(location: SavedLocation) {
  const dispatch = vi.fn();
  const user = userEvent.setup();
  const view = render(
    <ul>
      <SavedLocationItem location={location} dispatch={dispatch} />
    </ul>,
  );
  return { dispatch, user, ...view };
}

beforeEach(() => {
  vi.resetAllMocks();
});

describe('actions', () => {
  it('starts a refetch for this location', async () => {
    const { dispatch, user } = setup(makeLocation());

    await user.click(screen.getByRole('button', { name: 'Refetch weather for Yerevan' }));

    expect(dispatch).toHaveBeenCalledWith({ type: 'REFETCH_START', id: 'loc-1' });
  });

  it('removes this location', async () => {
    const { dispatch, user } = setup(makeLocation());

    await user.click(screen.getByRole('button', { name: 'Remove Yerevan from saved locations' }));

    expect(dispatch).toHaveBeenCalledWith({ type: 'REMOVE_LOCATION', id: 'loc-1' });
  });

  it('disables refetch while the location is loading', () => {
    vi.mocked(getWeather).mockReturnValue(new Promise(() => {}));
    setup(makeLocation({ status: 'loading' }));

    expect(screen.getByRole('button', { name: 'Refetch weather for Yerevan' })).toBeDisabled();
  });
});

describe('refetching weather', () => {
  it('does not request weather when the location is not loading', () => {
    setup(makeLocation({ status: 'success' }));

    expect(getWeather).not.toHaveBeenCalled();
  });

  it('requests weather for the location and saves the result', async () => {
    vi.mocked(getWeather).mockResolvedValue(weather);
    const { dispatch } = setup(makeLocation({ status: 'loading', units: 'imperial' }));

    await waitFor(() =>
      expect(dispatch).toHaveBeenCalledWith({ type: 'REFETCH_SUCCESS', id: 'loc-1', weather }),
    );
    expect(getWeather).toHaveBeenCalledWith(
      { latitude: 40.18, longitude: 44.51 },
      'imperial',
      expect.any(AbortSignal),
    );
  });

  it('reports an error when the request fails', async () => {
    vi.mocked(getWeather).mockRejectedValue(new Error('Network failed'));
    const { dispatch } = setup(makeLocation({ status: 'loading' }));

    await waitFor(() =>
      expect(dispatch).toHaveBeenCalledWith({
        type: 'REFETCH_ERROR',
        id: 'loc-1',
        error: 'Network failed',
      }),
    );
  });
});
