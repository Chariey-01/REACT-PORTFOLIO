function SearchBar({ search, setSearch }) {
  return (
    <input
      placeholder="Search projects..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
export default SearchBar;