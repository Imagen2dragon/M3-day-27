import PropTypes from "prop-types";
import Card from "./Card.jsx";

function Dish({ name, price, spicy = false, currency = "ETB" }) {
  return (
    <Card>
      <div className="dish-header">
        <h3 className="dish-name">{name}</h3>
        {spicy && <span className="badge-spicy">🌶️ Spicy</span>}
      </div>
      <p className="dish-price">
        {price} {currency}
      </p>
    </Card>
  );
}

Dish.propTypes = {
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  spicy: PropTypes.bool,
  currency: PropTypes.string
};

export default Dish;