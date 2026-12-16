import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="error-container">
      <img className="error-image" src="/error.png" alt="" />
      <h2>404</h2>
      <p>The page you are looking for was moved, deleted, or never existed in this dimension.</p>
      <Link to="/">Back to the catalog</Link>
    </section>
  );
}
