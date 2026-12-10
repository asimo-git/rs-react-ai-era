// components/ErrorTestButton.tsx
import { useState } from 'react';

export function ErrorTestButton() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error: ErrorBoundary demo');
  }

  return (
    <button type="button" className="error-test-button" onClick={() => setShouldThrow(true)}>
      Test error boundary
    </button>
  );
}
