import { render, screen } from '@testing-library/react';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('shows the name and the portrait', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { name: 'Ekaterina Kovaleva' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /portrait of/iu })).toBeInTheDocument();
  });

  it('shows the about and skills sections', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { name: 'About me' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Skills' })).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  it('opens external links in a new tab safely', () => {
    render(<AboutPage />);
    const link = screen.getByRole('link', { name: 'RS School React course' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
