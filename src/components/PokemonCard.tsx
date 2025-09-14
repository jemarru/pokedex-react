// src/components/PokemonCard.tsx
import React from "react";
import { Pokemon } from "../types/pokemon";

interface Props {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: Props) {
  return (
    <div className="pokemon-card">
      <img src={pokemon.sprites?.front_default} alt={pokemon.name} />
      <h3>{pokemon.name.toUpperCase()}</h3>
    </div>
  );
}
