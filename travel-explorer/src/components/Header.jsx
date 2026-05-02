export default function Header({ isDark, setIsDark, searchValue, onSearchChange, isTyping }) {
  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">Wand<span className="logo-accent">r</span></div>
        <button className="theme-btn" onClick={() => setIsDark((d) => !d)}>
          {isDark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
      <div className="hero-text">
        <h1 className="hero-h1">Discover the world,<br />one place at a time.</h1>
        <p className="hero-sub">Search any destination. Explore, dream, wander.</p>
      </div>
      <div className="search-wrap">
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search destinations… Paris, Bali, Kyoto"
          className="search-input"
          autoComplete="off"
        />
        {isTyping && <span className="debounce-hint">typing…</span>}
        <span className="search-icon">⌕</span>
      </div>
    </header>
  );
}
