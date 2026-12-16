
import { useParams, useNavigate } from "react-router-dom";
import { items } from "../data/items";

function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const item = items.find((movie) => movie.id === Number(id));

  if (!item) {
    return <h2>Movie not found!</h2>;
  }

  return (
    <div className="detail-page">
      <div className="detail-card">

        <img
          src={item.image}
          alt={item.name}
          className="detail-image"
        />

        <div className="detail-info">
          <h1>{item.name}</h1>

          <p><strong>Category:</strong> {item.category}</p>
          <p><strong>Release Year:</strong> {item.year}</p>
          <p><strong>Studio:</strong> {item.studio}</p>
          <p><strong>Description:</strong> {item.description}</p>

          <button onClick={() => navigate("/items")}>
            Back to Movies
          </button>
        </div>

      </div>
    </div>
  );
}

export default ItemDetail;
