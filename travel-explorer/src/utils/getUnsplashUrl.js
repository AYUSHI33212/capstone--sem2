export default function getUnsplashUrl(query, width = 800, height = 500, seed = 0) {
  return `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(query)}&sig=${seed}`;
}
