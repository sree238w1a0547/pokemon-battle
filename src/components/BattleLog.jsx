import "../styles/BattleLog.css";

function BattleLog({ text }) {
  return (
    <div className="log-section">
      <h3>Battle Log</h3>

      <div className="log-box">
        {text || "Click 'Start Battle' to begin the battle."}
      </div>
    </div>
  );
}

export default BattleLog;