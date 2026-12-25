export function HighlightMatch({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) {
    return <>{text}</>;
  }

  const lowerText = text.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const index = lowerText.indexOf(lowerQuery);
  if (index === -1) {
    return <>{text}</>;
  }

  const end = index + trimmed.length;
  return (
    <>
      {text.slice(0, index)}
      <mark className="epos-search-highlight">{text.slice(index, end)}</mark>
      {text.slice(end)}
    </>
  );
}