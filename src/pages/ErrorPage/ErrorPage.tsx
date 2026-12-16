import { isRouteErrorResponse, Link, useRouteError } from 'react-router';

export function ErrorPage() {
  const error = useRouteError();

  let title = 'Something went wrong';
  let message: string | null = null;

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="error-container">
      <h2 role="alert">{title}</h2>
      {message && <p>{message}</p>}
      <Link to="/">Return to the home page</Link>
    </div>
  );
}
