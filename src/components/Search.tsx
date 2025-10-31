import { useState } from "react";
import "../css/layout.css";

const Search = ({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (s: string) => void;
}) => {
  const [searchTerm, setSearchTerm] = useState(searchQuery);

  return (
    <input
      id="search-input"
      className="input"
      type="text"
      value={searchTerm}
      placeholder="Search..."
      onChange={(event) => {
        setSearchTerm(event.target.value);
        setSearchQuery(event.target.value);
      }}
    />
  );
};

export default Search;
