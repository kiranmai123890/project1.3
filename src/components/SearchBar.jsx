function SearchBar({ city, setCity, getWeather }) {
  return (
    <div className="searchBar">
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;