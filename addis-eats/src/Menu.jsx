import PropTypes from "prop-types";
import Dish from "./Dish.jsx";

function Menu({ dishes, category = "All" }) {
  const filteredDishes = category === "All"
    ? dishes
    : dishes.filter((dish) => dish.category === category);

  if (filteredDishes.length === 0) {
    return <p className="empty-msg">No {category} dishes available on the menu.</p>;
  }

  return (
    <div className="menu-grid">
      {filteredDishes.map((dish) => (
        <Dish key={dish.id} {...dish} />
      ))}
    </div>
  );
}

Menu.propTypes = {
  dishes: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      category: PropTypes.string.isRequired,
      spicy: PropTypes.bool
    })
  ).isRequired,
  category: PropTypes.string
};

export default Menu;