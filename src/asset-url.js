// Vite ersetzt BASE_URL beim Build; Node-Tests verwenden den lokalen Wurzelpfad.
export function assetUrl(path, base = import.meta.env?.BASE_URL ?? '/') {
  return path.startsWith('/assets/') ? `${base}${path.slice(1)}` : path;
}
