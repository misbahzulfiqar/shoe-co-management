export function SearchLoadingIndicator() {
  return (
    <div className="epos-search-loading" role="status" aria-live="polite" aria-label="Loading search results">
      <span className="epos-search-loading-icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 18 18">
          <circle cx="9" cy="9" r="7.5" fill="none" stroke="#4a8fd6" strokeWidth="1.5" />
          <g className="epos-search-loading-arrow">
            <path
              d="M7 9h3.5M9.5 7.5 11 9 9.5 10.5"
              fill="none"
              stroke="#4a8fd6"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </span>
      <span className="epos-search-loading-text">Loading...</span>
    </div>
  );
}