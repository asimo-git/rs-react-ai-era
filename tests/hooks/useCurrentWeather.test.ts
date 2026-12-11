import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useCurrentWeather } from '../../src/hooks/useCurrentWeather';
import { getCoordinates, getWeather } from '../../src/services/weather';
import type { GeocodingResult, WeatherData, WeatherParams } from '../../src/types';

vi.mock('../../src/services/weather');

const weather: WeatherData = { temp: 20, tempUnits: '°C', code: 0, fetchedAt: '12:00' };
const yerevan: GeocodingResult = { id: 1, name: 'Yerevan', latitude: 40.18, longitude: 44.51 };

const renderUseCurrentWeather = (initial: WeatherParams | null) =>
  renderHook(({ params }) => useCurrentWeather(params), { initialProps: { params: initial } });

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useCurrentWeather: initial state', () => {
  it('is idle and makes no requests without params', () => {
    const { result } = renderUseCurrentWeather(null);

    expect(result.current).toEqual({ status: 'idle' });
    expect(getCoordinates).not.toHaveBeenCalled();
  });
});

describe('useCurrentWeather: success', () => {
  it('returns the location and its weather', async () => {
    vi.mocked(getCoordinates).mockResolvedValue(yerevan);
    vi.mocked(getWeather).mockResolvedValue(weather);

    const { result } = renderUseCurrentWeather({ city: 'Yerevan', units: 'imperial' });

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current).toEqual({
      status: 'success',
      id: '1',
      name: 'Yerevan',
      latitude: 40.18,
      longitude: 44.51,
      units: 'imperial',
      weather,
    });
  });

  it('looks up the requested city and fetches weather for its coordinates in the requested units', async () => {
    vi.mocked(getCoordinates).mockResolvedValue(yerevan);
    vi.mocked(getWeather).mockResolvedValue(weather);

    const { result } = renderUseCurrentWeather({ city: 'Yerevan', units: 'imperial' });

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(getCoordinates).toHaveBeenCalledWith('Yerevan', expect.any(AbortSignal));
    expect(getWeather).toHaveBeenCalledWith(yerevan, 'imperial', expect.any(AbortSignal));
  });
});

describe('useCurrentWeather: error', () => {
  it('returns the error message when the request fails', async () => {
    vi.mocked(getCoordinates).mockRejectedValue(new Error('City not found'));

    const { result } = renderUseCurrentWeather({ city: 'Nowhere', units: 'metric' });

    await waitFor(() =>
      expect(result.current).toEqual({ status: 'error', error: 'City not found' }),
    );
  });
});
