/**
 * styles.js
 * Shared inline style objects used across all components.
 * CSS custom properties (var(--*)) are defined in global.css and
 * automatically switch between light and dark theme values.
 */
const styles = {
  // ── App Shell ─────────────────────────────────────────────────────────────
  app: {
    fontFamily: "'DM Sans', sans-serif",
    background: 'var(--bg)',
    color: 'var(--text)',
    minHeight: '100vh',
    transition: 'background 0.3s, color 0.3s',
  },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    background: 'var(--hero-bg)',
    color: '#f0ece3',
    padding: '1.5rem 1.25rem 2.5rem',
  },
  headerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.8rem',
    fontWeight: 700,
    color: '#e8d5b0',
    letterSpacing: '-0.5px',
  },
  logoAccent: { color: '#fff' },
  themeBtn: {
    background: 'rgba(255,255,255,0.12)',
    border: '1px solid rgba(255,255,255,0.22)',
    borderRadius: 50,
    cursor: 'pointer',
    color: '#f0ece3',
    fontSize: 13,
    padding: '6px 14px',
    fontFamily: "'DM Sans', sans-serif",
    transition: 'background 0.2s',
  },
  heroText: { marginBottom: '1.25rem' },
  heroH1: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2rem',
    fontWeight: 700,
    lineHeight: 1.2,
    color: '#fff',
    marginBottom: '0.4rem',
  },
  heroSub: {
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.6)',
    fontWeight: 300,
  },
  searchWrap: { position: 'relative' },
  searchInput: {
    width: '100%',
    padding: '14px 56px 14px 18px',
    borderRadius: 50,
    border: '1px solid rgba(255,255,255,0.22)',
    background: 'rgba(255,255,255,0.12)',
    color: '#fff',
    fontSize: 15,
    fontFamily: "'DM Sans', sans-serif",
    outline: 'none',
    boxSizing: 'border-box',
  },
  debounceHint: {
    position: 'absolute',
    right: 52,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    pointerEvents: 'none',
  },
  searchIcon: {
    position: 'absolute',
    right: 18,
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'rgba(255,255,255,0.5)',
    fontSize: 20,
    pointerEvents: 'none',
  },

  // ── Status Bar ────────────────────────────────────────────────────────────
  statusBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 1.25rem',
    borderBottom: '1px solid var(--border)',
    background: 'var(--surface)',
    fontSize: 13,
    color: 'var(--muted)',
    transition: 'background 0.3s',
  },
  statusText: { color: 'var(--text)', fontWeight: 500 },
  pageLabel: { color: 'var(--muted)' },

  // ── Main / Grid ───────────────────────────────────────────────────────────
  main: { padding: '1rem 1rem 3rem' },
  cardsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },

  // ── Place Card ────────────────────────────────────────────────────────────
  card: {
    background: 'var(--card-bg)',
    borderRadius: 18,
    overflow: 'hidden',
    border: '1px solid var(--border)',
    animation: 'fadeUp 0.3s ease both',
    transition: 'background 0.3s, border-color 0.3s',
  },
  cardImgWrap: {
    position: 'relative',
    height: 200,
    overflow: 'hidden',
  },
  cardImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  imgOverlay: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)',
    padding: '1.5rem 1rem 0.75rem',
  },
  countryTag: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    background: 'rgba(255,255,255,0.18)',
    border: '1px solid rgba(255,255,255,0.3)',
    color: '#fff',
    fontSize: 11,
    padding: '3px 10px',
    borderRadius: 50,
    fontWeight: 500,
  },
  galleryStrip: {
    display: 'flex',
    gap: 6,
    padding: '0.5rem 1.1rem 0.8rem',
    overflowX: 'auto',
    scrollbarWidth: 'none',
  },
  galleryThumb: {
    flexShrink: 0,
    width: 70,
    height: 55,
    borderRadius: 10,
    overflow: 'hidden',
    cursor: 'pointer',
    border: '2px solid transparent',
    transition: 'border-color 0.2s',
  },
  galleryThumbImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  cardBody: { padding: '0.1rem 1.1rem 1.1rem' },
  placeName: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.3rem',
    fontWeight: 700,
    color: 'var(--text)',
    marginBottom: '0.35rem',
    lineHeight: 1.25,
  },
  placeDesc: {
    fontSize: 13.5,
    color: 'var(--muted)',
    lineHeight: 1.6,
    fontWeight: 300,
    marginBottom: '0.75rem',
  },
  tagRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: '0.75rem',
  },
  tag: {
    background: 'var(--tag-bg)',
    color: 'var(--accent)',
    fontSize: 11,
    padding: '3px 10px',
    borderRadius: 50,
    border: '1px solid var(--border)',
    fontWeight: 500,
  },
  placeMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '0.75rem',
    borderTop: '1px solid var(--border)',
    fontSize: 12,
    color: 'var(--muted)',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
  },
  metaDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: 'var(--accent2)',
    display: 'inline-block',
  },
  vibeLabel: {
    color: 'var(--accent)',
    fontWeight: 500,
  },

  // ── Skeleton ──────────────────────────────────────────────────────────────
  skeletonImg: {
    width: '100%',
    height: 180,
    background: 'linear-gradient(90deg, var(--shimmer1) 25%, var(--shimmer2) 50%, var(--shimmer1) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.4s infinite',
  },
  skeletonLine: {
    height: 13,
    borderRadius: 7,
    background: 'linear-gradient(90deg, var(--shimmer1) 25%, var(--shimmer2) 50%, var(--shimmer1) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.4s infinite',
  },

  // ── Pagination ────────────────────────────────────────────────────────────
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingTop: '1.5rem',
    flexWrap: 'wrap',
  },
  pgBtn: {
    minWidth: 36,
    height: 36,
    borderRadius: 50,
    border: '1px solid var(--border)',
    background: 'var(--card-bg)',
    color: 'var(--text)',
    fontSize: 13,
    fontFamily: "'DM Sans', sans-serif",
    cursor: 'pointer',
    padding: '0 10px',
    fontWeight: 500,
    transition: 'background 0.15s, color 0.15s',
  },
  pgBtnActive: {
    background: 'var(--accent)',
    color: '#fff',
    borderColor: 'var(--accent)',
  },

  // ── Error & Empty ─────────────────────────────────────────────────────────
  errorMsg: {
    textAlign: 'center',
    background: 'var(--card-bg)',
    borderRadius: 14,
    border: '1px solid var(--border)',
    padding: '1.5rem',
    marginTop: '1rem',
    color: 'var(--muted)',
    fontSize: 14,
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem 2rem',
    color: 'var(--muted)',
  },
  emptyH3: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.3rem',
    color: 'var(--text)',
    marginBottom: '0.4rem',
  },
  emptyP: { fontSize: 14 },
}

export default styles
