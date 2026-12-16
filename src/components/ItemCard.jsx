
import { useNavigate } from "react-router-dom";

function ItemCard({ item }) {
  const navigate = useNavigate();

  return (
    <div className="movie-card">
      <img src={item.image} alt={item.name} />

      <div className="movie-info">
        <h2>{item.name}</h2>
        <p>Category: {item.category}</p>
        <p>Year: {item.year}</p>
        <p>Studio: {item.studio}</p>

        <button onClick={() => navigate(`/items/${item.id}`)}>
          View Details
        </button>
      </div>
    </div>
  );
}

export default ItemCard;
