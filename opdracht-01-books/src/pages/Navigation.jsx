import { Link, Outlet } from 'react-router';

const Navigation = () => {
  return (
    <>
      <header className="header">
        <nav className="nav" aria-label="Hoofdnavigatie">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">Over Ons</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <Outlet />
    </>
  );
};

export default Navigation;