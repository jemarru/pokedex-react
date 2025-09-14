// src/components/PokemonList.tsx
import React, { useEffect, useState } from "react";
import { getPokemonList, getPokemonDetails } from "../api";
import { Pokemon } from "../types/pokemon";
import PokemonCard from "./PokemonCard";
import { Link } from "react-router-dom";

export default function PokemonList() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);

  const limit = 24; // how many per page

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const data = await getPokemonList(limit, offset);
        const details = await Promise.all(
          data.results.map((p) => getPokemonDetails(p.name))
        );
        setPokemons(details);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    }
    fetchData();
  }, [offset]);

  const handlePrev = () => {
    if (offset >= limit) {
      setOffset(offset - limit);
    }
  };

  const handleNext = () => {
    setOffset(offset + limit);
  };

  return (
    <div>
      {loading ? (
        <p style={{ textAlign: "center" }}>Loading...</p>
      ) : (
        <>
          <div className="pokemon-list">
            {pokemons.map((pokemon) => (
              <Link key={pokemon.id} to={`/pokemon/${pokemon.name}`}>
                <PokemonCard pokemon={pokemon} />
              </Link>
            ))}
          </div>

          <div className="pagination">
            <button onClick={handlePrev} disabled={offset === 0}>
              ⬅ Prev
            </button>
            <span>Page {offset / limit + 1}</span>
            <button onClick={handleNext}>Next ➡</button>
          </div>
        </>
      )}
    </div>
  );
}
