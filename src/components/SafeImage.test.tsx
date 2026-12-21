import { fireEvent, render, screen } from '@testing-library/react';
import { SafeImage } from './SafeImage';

describe('SafeImage', () => {
  it('renders the image with src and alt', () => {
    render(<SafeImage src="https://example.com/rick.png" alt="Rick Sanchez" />);

    const img = screen.getByRole('img', { name: 'Rick Sanchez' });
    expect(img).toHaveAttribute('src', 'https://example.com/rick.png');
  });

  it('shows the fallback when loading fails and resets when src changes', () => {
    const { rerender } = render(<SafeImage src="https://example.com/broken.png" alt="Rick" />);

    fireEvent.error(screen.getByRole('img', { name: 'Rick' }));
    expect(screen.getByText('Image unavailable')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();

    rerender(<SafeImage src="https://example.com/morty.png" alt="Morty" />);
    expect(screen.getByRole('img', { name: 'Morty' })).toHaveAttribute(
      'src',
      'https://example.com/morty.png',
    );
    expect(screen.queryByText('Image unavailable')).not.toBeInTheDocument();
  });

  it('shows the fallback when src is empty', () => {
    render(<SafeImage src="" alt="Empty" />);

    expect(screen.getByText('Image unavailable')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
