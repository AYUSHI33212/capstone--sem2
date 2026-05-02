export default function StatusBar({ query, totalPlaces, loading, currentPage, totalPages }) {
  const text = !query
    ? "Start by searching a destination"
    : loading
    ? `Searching for "${query}"…`
    : `${totalPlaces} destinations found for "${query}"`;

  return (
    <div className="status-bar">
      <span className="status-text">{text}</span>
      {!loading && query && (
        <span className="page-label">Page {currentPage} of {totalPages}</span>
      )}
    </div>
  );
}
