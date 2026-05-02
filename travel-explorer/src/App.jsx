import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import StatusBar from "./components/StatusBar";
import PlaceCard from "./components/PlaceCard";
import SkeletonCard from "./components/SkeletonCard";
import Pagination from "./components/Pagination";
import EmptyState from "./components/EmptyState";
import useDebounce from "./hooks/useDebounce";
import useDarkMode from "./hooks/useDarkMode";
import usePlaces from "./hooks/usePlaces";

export default function App() {
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isDark, setIsDark] = useDarkMode();

  const debouncedQuery = useDebounce(searchValue, 500);
  const isTyping = searchValue !== debouncedQuery;

  const { places, totalPlaces, loading, error, totalPages } = usePlaces(
    debouncedQuery,
    currentPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedQuery]);

  const handlePageChange = useCallback((p) => {
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="app">
      <Header
        isDark={isDark}
        setIsDark={setIsDark}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        isTyping={isTyping}
      />
      <StatusBar
        query={debouncedQuery}
        totalPlaces={totalPlaces}
        loading={loading}
        currentPage={currentPage}
        totalPages={totalPages}
      />
      <main className="main">
        {!debouncedQuery && <EmptyState />}

        {debouncedQuery && loading && (
          <div className="cards-grid">
            {[0, 1, 2, 3].map((i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {error && <div className="error-msg">⚠️ {error}</div>}

        {!loading && !error && places.length > 0 && (
          <>
            <div className="cards-grid">
              {places.map((place, i) => (
                <PlaceCard
                  key={`${place.name}-${currentPage}-${i}`}
                  place={place}
                  index={(currentPage - 1) * 4 + i}
                />
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  );
}
