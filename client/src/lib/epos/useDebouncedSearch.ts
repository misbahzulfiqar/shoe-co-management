import { useEffect, useState } from "react";

export function useDebouncedSearch(query: string, delayMs = 300) {
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const loading = query !== debouncedQuery;

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), delayMs);
    return () => window.clearTimeout(timer);
  }, [query, delayMs]);

  return { debouncedQuery, loading };
}