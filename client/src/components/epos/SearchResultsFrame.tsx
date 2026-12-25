import { SearchLoadingIndicator } from "./SearchLoadingIndicator";

export function SearchResultsFrame({
  loading,
  children,
  className = "",
}: {
  loading: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`epos-search-results-frame${className ? ` ${className}` : ""}`}>
      {loading ? <SearchLoadingIndicator /> : null}
      {children}
    </div>
  );
}