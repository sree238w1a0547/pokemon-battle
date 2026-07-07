import { useEffect, useState } from "react";

import "./styles/App.css";

import PokemonCard from "./components/PokemonCard";
import BattleButton from "./components/BattleButton";
import BattleLog from "./components/BattleLog";

import { getRandomPokemon } from "./api/pokeapi";

function App() {
  const [pokemon1, setPokemon1] = useState(null);
  const [pokemon2, setPokemon2] = useState(null);

  const [battleLog, setBattleLog] = useState("");

  async function startBattle() {
    const first = await getRandomPokemon();
    const second = await getRandomPokemon();

    setPokemon1(first);
    setPokemon2(second);

    if (first.power > second.power) {
      setBattleLog(
        `${first.name} lands a decisive blow with ${first.attack} knocking out ${second.name}!`
      );
    } else if (second.power > first.power) {
      setBattleLog(
        `${second.name} lands a decisive blow with ${second.attack} knocking out ${first.name}!`
      );
    } else {
      setBattleLog(
        `${first.name} and ${second.name} fought bravely. It's a draw!`
      );
    }
  }

  useEffect(() => {
    startBattle();
  }, []);

  if (!pokemon1 || !pokemon2) {
    return <h2>Loading Pokémon...</h2>;
  }

  return (
    <div className="app">
      <h1 className="title">Pokémon Battle</h1>

      <div className="battle-container">
        <PokemonCard
          position="top"
          name={pokemon1.name}
          attack={pokemon1.attack}
          power={pokemon1.power}
          image={pokemon1.image}
        />

        <div className="vs">VS</div>

        <PokemonCard
          position="bottom"
          name={pokemon2.name}
          attack={pokemon2.attack}
          power={pokemon2.power}
          image={pokemon2.backImage || pokemon2.image}
        />
      </div>

      <div className="bottom-section">
        <BattleLog text={battleLog} />

        <BattleButton onClick={startBattle} />
      </div>
    </div>
  );
}

export default App;