import { NavLink, Outlet } from 'react-router';

export function Layout() {
  return (
    <>
      <header className="flex-container">
        <h1>Character Catalog</h1>
        <nav className="flex-container">
          <NavLink to={'/'}>Catalog</NavLink>
          <NavLink to={'about'}>About me</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
