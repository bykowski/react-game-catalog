
function SearchBar({ searchText, onSearchChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="form-control search-input"
        placeholder="🔍 Szukaj gry..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
