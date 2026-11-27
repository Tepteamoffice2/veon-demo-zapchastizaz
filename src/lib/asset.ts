/** Path to a file in public/, respecting the build base (GitHub Pages publishes under a sub-path). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  return base + path.replace(/^\//, "");
}
