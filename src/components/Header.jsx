import { useState } from 'react';

const logoUrl =
  'https://cdn.dribbble.com/userupload/47577791/file/25dd269a09491e2a44c8437764fb5473.png';

function ArrowIcon({ className = '', onClick }) {
  return (
    <svg
      className={className}
      onClick={onClick}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
    </svg>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [plansOpen, setPlansOpen] = useState(false);
  const [schedulesOpen, setSchedulesOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [booksOpen, setBooksOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setPlansOpen(false);
    setSchedulesOpen(false);
    setResultsOpen(false);
    setBooksOpen(false);
  };

  return (
    <header className="navbar-container">
      <div className="navbar-logo">
        <a href="/">
          <img src={logoUrl} alt="website logo" />
        </a>
      </div>
      <nav className={mobileOpen ? 'mobile-nav' : 'web-nav'}>
        <a href="/" onClick={closeMenus}>
          Home
        </a>
        <a href="https://drzainabvora.com/about" onClick={closeMenus} target="_blank" rel="noreferrer">
          About Dr. ZV
        </a>
        <a href="/corebtr-offline" onClick={closeMenus}>
          CoreBTR Offline
        </a>
        <a href="/corebtr-bootcamp" onClick={closeMenus}>
          CoreBTR Bootcamp
        </a>

        <div
          className="dropdown-container"
          onMouseEnter={() => !mobileOpen && setBooksOpen(true)}
          onMouseLeave={() => !mobileOpen && setBooksOpen(false)}
        >
          <button className="dropdown-trigger" type="button" onClick={closeMenus}>
            <span className="dropdown-text">CoreBTR Books</span>
            <ArrowIcon
              className={`arrow-icon ${booksOpen ? 'rotate' : ''}`}
              onClick={(event) => {
                event.stopPropagation();
                setBooksOpen(!booksOpen);
              }}
            />
          </button>
          {booksOpen ? (
            <div
              className="dropdown-menu level-1"
              onMouseEnter={() => !mobileOpen && setBooksOpen(true)}
              onMouseLeave={() => !mobileOpen && setBooksOpen(false)}
            >
              <a href="/workbooks" onClick={closeMenus} className="dropdown-link">
                Workbooks & Notes
              </a>
              <a href="/pyqs-book" onClick={closeMenus} className="dropdown-link">
                PYQs Book
              </a>
            </div>
          ) : null}
        </div>

        <div
          className="dropdown-container"
          onMouseEnter={() => !mobileOpen && setPlansOpen(true)}
          onMouseLeave={() => !mobileOpen && setPlansOpen(false)}
        >
          <button className="dropdown-trigger" type="button" onClick={closeMenus}>
            <span className="dropdown-text">Buy New Plans</span>
            <ArrowIcon
              className={`arrow-icon ${plansOpen ? 'rotate' : ''}`}
              onClick={(event) => {
                event.stopPropagation();
                setPlansOpen(!plansOpen);
              }}
            />
          </button>
          {plansOpen ? (
            <div
              className="dropdown-menu level-1"
              onMouseEnter={() => !mobileOpen && setPlansOpen(true)}
              onMouseLeave={() => !mobileOpen && setPlansOpen(false)}
            >
              <a href="/solo-plans" onClick={closeMenus} className="dropdown-link">
                Solo Plans
              </a>
              <a href="/group-plans" onClick={closeMenus} className="dropdown-link">
                Group Plans
              </a>
            </div>
          ) : null}
        </div>

        <div
          className="dropdown-container"
          onMouseEnter={() => !mobileOpen && setSchedulesOpen(true)}
          onMouseLeave={() => !mobileOpen && setSchedulesOpen(false)}
        >
          <button className="dropdown-trigger" type="button" onClick={closeMenus}>
            <span className="dropdown-text">Schedules</span>
            <ArrowIcon
              className={`arrow-icon ${schedulesOpen ? 'rotate' : ''}`}
              onClick={(event) => {
                event.stopPropagation();
                setSchedulesOpen(!schedulesOpen);
              }}
            />
          </button>
          {schedulesOpen ? (
            <div
              className="dropdown-menu level-1"
              onMouseEnter={() => !mobileOpen && setSchedulesOpen(true)}
              onMouseLeave={() => !mobileOpen && setSchedulesOpen(false)}
            >
              <a href="/neetpg-bootcamp-schedule" onClick={closeMenus} className="dropdown-link">
                NEET PG Bootcamp Schedule
              </a>
              <a href="/neetpg-2026-schedule" onClick={closeMenus} className="dropdown-link">
                NEET PG 2026 Schedule
              </a>
            </div>
          ) : null}
        </div>

        <div
          className="dropdown-container"
          onMouseEnter={() => !mobileOpen && setResultsOpen(true)}
          onMouseLeave={() => !mobileOpen && setResultsOpen(false)}
        >
          <button className="dropdown-trigger" type="button" onClick={closeMenus}>
            <span className="dropdown-text">Results</span>
            <ArrowIcon
              className={`arrow-icon ${resultsOpen ? 'rotate' : ''}`}
              onClick={(event) => {
                event.stopPropagation();
                setResultsOpen(!resultsOpen);
              }}
            />
          </button>
          {resultsOpen ? (
            <div
              className="dropdown-menu level-1"
              onMouseEnter={() => !mobileOpen && setResultsOpen(true)}
              onMouseLeave={() => !mobileOpen && setResultsOpen(false)}
            >
              <a href="/inicet-may-result-2026" onClick={closeMenus} className="dropdown-link">
                INICET May 2026
              </a>
              <a href="/fmge-june-result-2026" onClick={closeMenus} className="dropdown-link">
                FMGE June 2026
              </a>
            </div>
          ) : null}
        </div>

        <a href="/blogs" onClick={closeMenus}>
          Blogs
        </a>
        <a
          className="login-signup-cta"
          href="https://portal.corebtr.com/login"
          target="_blank"
          rel="noreferrer"
          onClick={closeMenus}
        >
          Login | Signup
        </a>
      </nav>
      <div className="hamburger">
        <button
          className="hamburger-btn"
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}

export default Header;
