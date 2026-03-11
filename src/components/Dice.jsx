import PropTypes from "prop-types";

function Dice(props) {
  return (
    <button
      aria-pressed={props.isHeld}
      aria-label={`Dice with value ${props.value}`}
      className={props.isHeld ? "dice held" : "dice"}
      onClick={props.toggleHold}
    >
      {props.value}
    </button>
  );
}

export default Dice;

Dice.propTypes = {
  value: PropTypes.number,
  isHeld: PropTypes.bool,
  toggleHold: PropTypes.func,
};
