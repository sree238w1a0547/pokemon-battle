import "../styles/BattleButton.css";

function BattleButton({ onClick }) {
  return (
    <button className="battle-btn" onClick={onClick}>
      Start Battle
    </button>
  );
}

export default BattleButton;