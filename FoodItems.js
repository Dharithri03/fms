import { Link } from "react-router-dom";
import "./FoodItems.css";
function FoodItems() {
  return (
    <div className="hero">
      <h1>Our Food Items</h1>
      <div className="food-list">
        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1550547660-d9450f859349"
            alt="Burger"
          />
          <h3>Burger</h3>
          <p>₹120</p>
        </div>
        <div className="food-card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/d/d3/Supreme_pizza.jpg"
            alt="Pizza"
          />
          <h3>Pizza</h3>
          <p>₹250</p>
        </div>
        <div className="food-card">
          <img
            src="https://images.unsplash.com/photo-1525755662778-989d0524087e"
            alt="Pasta"
          />
          <h3>Pasta</h3>
          <p>₹180</p>
        </div>
      </div>
      <p style={{ marginTop: "20px" }}>
        <Link to="/">← Back to Landing Page</Link>
      </p>
    </div>
  );
}

export default FoodItems;
