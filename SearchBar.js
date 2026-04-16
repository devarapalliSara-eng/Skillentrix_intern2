import React from "react";

function SearchBar({ setSearch }) {
  return (
    <input
      className="search"
      placeholder="Search by name or company..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;