import axios from "axios";

const BASE_URL = "https://pokeapi.co/api/v2";

export async function getRandomPokemon() {
  while (true) {
    try {
      // Random Pokémon (Generation 1-8)
      const id = Math.floor(Math.random() * 898) + 1;

      const pokemonRes = await axios.get(`${BASE_URL}/pokemon/${id}`);

      const pokemon = pokemonRes.data;

      // Choose random move
      const randomMove =
        pokemon.moves[Math.floor(Math.random() * pokemon.moves.length)];

      const moveRes = await axios.get(randomMove.move.url);

      // Skip moves without power
      if (moveRes.data.power === null) {
        continue;
      }

      return {
        name: pokemon.name,
        image:
          pokemon.sprites.other["official-artwork"].front_default ||
          pokemon.sprites.front_default,
        backImage: pokemon.sprites.back_default,
        attack: randomMove.move.name,
        power: moveRes.data.power,
      };
    } catch (err) {
      console.log(err);
    }
  }
}