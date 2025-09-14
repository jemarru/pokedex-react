// src/api.ts
import { Pokemon, PokemonListResponse } from "./types/pokemon";

const API_URL = "https://pokeapi.co/api/v2/";

export async function getPokemonList(
  limit = 20,
  offset = 0
): Promise<PokemonListResponse> {
  const res = await fetch(`${API_URL}pokemon?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error("Failed to fetch Pokémon list");
  return res.json();
}

export async function getPokemonDetails(name: string): Promise<Pokemon> {
  const res = await fetch(`${API_URL}pokemon/${name}`);
  if (!res.ok) throw new Error("Pokémon not found");
  return res.json();
}

// NEW: fetch Pokédex entry
export async function getPokemonSpecies(name: string): Promise<string> {
  const res = await fetch(`${API_URL}pokemon-species/${name}`);
  if (!res.ok) throw new Error("Pokémon species not found");
  const data = await res.json();
  // find the English flavor text
  const entryObj = data.flavor_text_entries.find(
    (entry: any) => entry.language.name === "en"
  );
  return entryObj ? entryObj.flavor_text.replace(/\f/g, " ") : "No entry found.";
}
