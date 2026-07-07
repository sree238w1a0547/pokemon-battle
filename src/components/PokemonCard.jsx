import "../styles/PokemonCard.css";

function PokemonCard({ position, name, attack, power, image }) {
  return (
    <div className={`pokemon-row ${position}`}>
      {position === "top" ? (
        <>
          <div className="pokemon-info">
            <h2>{name}</h2>

            <div className="attack-box">
              {attack} : {power}
            </div>
          </div>

          <img src={image} alt={name} className="pokemon-image" />
        </>
      ) : (
        <>
          <img src={image} alt={name} className="pokemon-image" />

          <div className="pokemon-info">
            <h2>{name}</h2>

            <div className="attack-box">
              {attack} : {power}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default PokemonCard;