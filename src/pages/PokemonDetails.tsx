// src/pages/PokemonDetails.tsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPokemonDetails, getPokemonSpecies } from "../api";
import { Pokemon } from "../types/pokemon";

export default function PokemonDetails() {
  const { name } = useParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [entry, setEntry] = useState<string>("");

  useEffect(() => {
    async function fetchData() {
      if (name) {
        try {
          const data = await getPokemonDetails(name);
          setPokemon(data);

          const speciesEntry = await getPokemonSpecies(name);
          setEntry(speciesEntry);
        } catch {
          setPokemon(null);
          setEntry("No entry found.");
        }
      }
    }
    fetchData();
  }, [name]);

  if (!pokemon) return <p>Loading...</p>;

  return (
    <div className="pokemon-details">
      <h2>{pokemon.name.toUpperCase()}</h2>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <p><strong>Height:</strong> {pokemon.height}</p>
      <p><strong>Weight:</strong> {pokemon.weight}</p>
      <p><strong>Type:</strong> {pokemon.types.map((t) => t.type.name).join(", ")}</p>
      <p style={{ marginTop: "1rem", fontStyle: "italic", color: "#555" }}>
        "{entry}"
      </p>
    </div>
  );
}
