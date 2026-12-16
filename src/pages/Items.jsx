
import { useState } from "react";
import { items } from "../data/items";
import ItemCard from "../components/ItemCard";

function Items() {
  const [search, setSearch] = useState("");

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="items-page">
      <h1>Animation Movies Collection</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Showing {filteredItems.length} of {items.length} movies</p>

      <div className="movie-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))
        ) : (
          <p>No movies found!</p>
        )}
      </div>
    </div>
  );
}

export default Items;
