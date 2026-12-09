function SearchBar({ searchText, onSearchChange }) {
  return (
    <div className="search-bar">

      <input
        type="text"
        className="search-input"
        placeholder="Wyszukaj grę..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />

    </div>
  );
}

export default SearchBar;
