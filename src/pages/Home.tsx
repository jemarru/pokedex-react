// src/pages/Home.tsx
import React, { useState } from "react";
import PokemonList from "../components/PokemonList";
import SearchBar from "../components/SearchBar";
import { getPokemonDetails } from "../api";
import PokemonCard from "../components/PokemonCard";
import { Pokemon } from "../types/pokemon";

export default function Home() {
  const [searchedPokemon, setSearchedPokemon] = useState<Pokemon | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async (name: string) => {
    try {
      const data = await getPokemonDetails(name);
      setSearchedPokemon(data);
      setNotFound(false);
    } catch {
      setSearchedPokemon(null);
      setNotFound(true);
    }
  };

  return (
    <div>
      <h2>Pokédex</h2>
      <SearchBar onSearch={handleSearch} />

      {notFound && <p>❌ Pokémon not found</p>}

      {searchedPokemon ? (
        <div style={{ marginTop: "1rem" }}>
          <PokemonCard pokemon={searchedPokemon} />
        </div>
      ) : (
        <PokemonList />
      )}
    </div>
  );
}
