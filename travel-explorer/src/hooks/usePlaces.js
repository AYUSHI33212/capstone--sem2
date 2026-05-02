import { useState, useEffect, useRef } from "react";

const PER_PAGE = 4;

export default function usePlaces(query, page, perPage = PER_PAGE) {
  const [allPlaces, setAllPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);
  const abortRef = useRef(null);

  useEffect(() => {
    if (!query) {
      setAllPlaces([]);
      setTotalPages(1);
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const fetchPlaces = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 2000,
            messages: [
              {
                role: "user",
                content: `You are a travel data API. Return ONLY valid JSON — no markdown, no explanation.

For the search query "${query}", return a JSON array of exactly 12 travel places.
Each object must have:
- "name": place name (string)
- "country": country name (string)
- "description": 2-sentence engaging description (string)
- "tags": array of 3 short tags like ["Beach","Luxury","Diving"]
- "best_time": best visiting season e.g. "Oct–Apr" (string)
- "vibe": one evocative word e.g. "Mystical" (string)
- "unsplash_query": specific 2–3 word Unsplash keyword for this place (string)

Return ONLY the raw JSON array. No other text.`,
              },
            ],
          }),
        });

        const data = await res.json();
        const raw = data.content?.[0]?.text || "[]";
        const clean = raw.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(clean);
        setAllPlaces(parsed);
        setTotalPages(Math.ceil(parsed.length / perPage));
      } catch (err) {
        if (err.name !== "AbortError") setError("Could not load results. Try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
    return () => controller.abort();
  }, [query, perPage]);

  const start = (page - 1) * perPage;
  const places = allPlaces.slice(start, start + perPage);

  return { places, totalPlaces: allPlaces.length, loading, error, totalPages };
}
