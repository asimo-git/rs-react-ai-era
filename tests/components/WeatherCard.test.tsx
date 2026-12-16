import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { WeatherCard } from '../../src/components/WeatherCard';
import { getWeatherByCode } from '../../src/utils/weatherCodes';

const weather = {
  temp: 0,
  tempUnits: '°C',
  code: 0,
  fetchedAt: '10:00',
};

describe('WeatherCard', () => {
  it('renders nothing when idle and there is no city name', () => {
    const { container } = render(<WeatherCard data={{ status: 'idle' }} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('shows a loading state', () => {
    render(<WeatherCard data={{ status: 'loading', name: 'Yerevan' }} />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Weather in Yerevan' })).toHaveAttribute(
      'aria-busy',
      'true',
    );
  });

  it('shows the error message', () => {
    render(<WeatherCard data={{ status: 'error', name: 'Yerevan', error: 'Network failed' }} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Network failed');
  });

  it('shows temperature, weather description and update time', () => {
    render(<WeatherCard data={{ status: 'success', name: 'Yerevan', weather }} />);

    expect(screen.getByText(/Temperature: 0 °C/u)).toBeInTheDocument();
    expect(screen.getByText(getWeatherByCode(weather.code))).toBeInTheDocument();
    expect(screen.getByText(/10:00/u)).toBeInTheDocument();
  });

  it('renders children passed to the card', () => {
    render(
      <WeatherCard data={{ status: 'success', name: 'Yerevan', weather }}>
        <button type="button">Save location</button>
      </WeatherCard>,
    );

    expect(screen.getByRole('button', { name: 'Save location' })).toBeInTheDocument();
  });
});
