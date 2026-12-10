import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCoordinates, getWeather } from '../../src/services/weather';

const fetchMock = vi.fn();
vi.stubGlobal('fetch', fetchMock);

const respond = (body: unknown, ok = true) => fetchMock.mockResolvedValue({ ok, json: () => body });

afterEach(() => {
  fetchMock.mockReset();
});

describe('getCoordinates', () => {
  it('returns the first matching city', async () => {
    const yerevan = { id: 1, name: 'Yerevan', latitude: 40.18, longitude: 44.51 };
    respond({ results: [yerevan] });

    await expect(getCoordinates('Yerevan')).resolves.toEqual(yerevan);
  });

  it('throws when the city is not found', async () => {
    respond({});

    await expect(getCoordinates('Nowhere')).rejects.toThrow('City "Nowhere" not found.');
  });
});

describe('getWeather', () => {
  it('returns weather data and requests the given units', async () => {
    respond({
      current: { temperature_2m: 68, weather_code: 3 },
      current_units: { temperature_2m: '°F' },
    });

    const result = await getWeather({ latitude: 40.18, longitude: 44.51 }, 'imperial');

    expect(result).toMatchObject({ temp: 68, tempUnits: '°F', code: 3 });
    expect(String(fetchMock.mock.calls[0][0])).toContain('temperature_unit=fahrenheit');
  });

  it('throws a readable error when the request fails', async () => {
    respond({}, false);

    await expect(getWeather({ latitude: 0, longitude: 0 })).rejects.toThrow(
      'Could not load weather data',
    );
  });
});
