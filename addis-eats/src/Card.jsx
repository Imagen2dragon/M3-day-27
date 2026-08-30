import PropTypes from "prop-types";

function Card({ children }) {
  return <div className="card-box">{children}</div>;
}

Card.propTypes = {
  children: PropTypes.node.isRequired
};

export default Card;