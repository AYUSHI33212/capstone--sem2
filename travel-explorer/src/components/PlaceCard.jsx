import { useState } from "react";
import getUnsplashUrl from "../utils/getUnsplashUrl";

export default function PlaceCard({ place, index }) {
  const [activeThumb, setActiveThumb] = useState(0);

  const images = [0, 1, 2, 3].map((j) =>
    getUnsplashUrl(place.unsplash_query || place.name, 800, 500, index * 4 + j)
  );

  return (
    <div className="card">
      <div className="card-img-wrap">
        <img
          src={images[activeThumb]}
          alt={place.name}
          className="card-img"
          onError={(e) => { e.target.src = getUnsplashUrl("travel", 800, 500, index); }}
          loading="lazy"
        />
        <div className="img-overlay">
          <span className="country-tag">📍 {place.country}</span>
        </div>
      </div>

      <div className="gallery-strip">
        {images.map((url, gi) => (
          <div
            key={gi}
            className={`gallery-thumb ${gi === activeThumb ? "active" : ""}`}
            onClick={() => setActiveThumb(gi)}
          >
            <img
              src={url}
              alt={`view ${gi + 1}`}
              className="gallery-thumb-img"
              loading="lazy"
              onError={(e) => { e.target.src = getUnsplashUrl("travel", 140, 110, index + gi + 99); }}
            />
          </div>
        ))}
      </div>

      <div className="card-body">
        <div className="place-name">{place.name}</div>
        <div className="place-desc">{place.description}</div>
        <div className="tag-row">
          {(place.tags || []).map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <div className="place-meta">
          <span className="meta-item">
            <span className="meta-dot" />
            Best: {place.best_time || "Year-round"}
          </span>
          <span className="vibe-label">{place.vibe || "Scenic"}</span>
        </div>
      </div>
    </div>
  );
}
