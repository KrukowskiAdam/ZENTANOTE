import { useViewStore } from '../store/useViewStore';

export function TopBar() {
  const { instrument, setInstrument } = useViewStore();

  return (
    <header className="topbar">
      <span className="topbar__brand">
        {/* czerwona kostka gitarowa — ten sam kształt co favicon */}
        <svg className="topbar__logo" viewBox="6 4 52 55" aria-hidden="true">
          <path d="M28.5 56.5C20 47 7 31 8 19 9 9 19 5 32 5s23 4 24 14c1 12-12 28-20.5 37.5q-3.5 4-7 0z" fill="#d0021b" />
        </svg>
        Zentanote
      </span>
      <nav className="topbar__menu" role="tablist" aria-label="Instrument">
        <button
          type="button"
          role="tab"
          aria-selected={instrument === 'piano'}
          className={`topbar__menu-btn ${instrument === 'piano' ? 'topbar__menu-btn--active' : ''}`}
          onClick={() => setInstrument('piano')}
        >
          Piano
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={instrument === 'guitar'}
          className={`topbar__menu-btn ${instrument === 'guitar' ? 'topbar__menu-btn--active' : ''}`}
          onClick={() => setInstrument('guitar')}
        >
          Guitar
        </button>
      </nav>
    </header>
  );
}
