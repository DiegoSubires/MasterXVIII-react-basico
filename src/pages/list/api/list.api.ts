import {
  MemberGithub,
  RickMortyResponse,
  PokemonResponse,
  ScryfallResponse,
} from "./list.api-model";
import { genericApiFetch } from "./api.helper";

/**
 * GITHUB: Paginación nativa por servidor.
 */
export const getGithubMembers = async (org: string, page: number = 1) => {
  const result = await genericApiFetch<MemberGithub, MemberGithub[]>(
    `https://api.github.com/orgs/${org}/members?page=${page}&per_page=20`,
    (data) => data, // GitHub devuelve el array directamente
    { page },
  );
  return result.items;
};

/**
 * RICK & MORTY: Paginación nativa. Los datos están en .results.
 */
export const getRickMortyCharacters = (name: string, page: number) => {
  const nameFilter = name ? `&name=${name}` : "";
  return genericApiFetch<any, RickMortyResponse>(
    `https://rickandmortyapi.com/api/character/?page=${page}${nameFilter}`,
    (data) => data.results,
    { page },
  );
};

/**
 * POKEMON: Paginación nativa por offset.
 * Maneja tanto la lista como la búsqueda individual.
 */
export const getPokemons = (name: string, page: number) => {
  const searchTerm = name.toLowerCase().trim();
  const url = searchTerm
    ? `https://pokeapi.co/api/v2/pokemon/${searchTerm}`
    : `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${(page - 1) * 20}`;

  return genericApiFetch<any, PokemonResponse>(
    url,
    // Si es búsqueda individual, envolvemos en array para mantener consistencia
    (data) => (data.results ? data.results : [data]),
    { page },
  );
};

/**
 * BEERS: Paginación MANUAL. La API devuelve todo el array de la categoría.
 */
export const getBeers = (type: string, page: number) => {
  const category = type.toLowerCase().trim() || "ale";
  return genericApiFetch<any, any[]>(
    `https://api.sampleapis.com/beers/${category}`,
    (data) => data,
    { page, isManualPaging: true, limit: 20 },
  );
};

/**
 * DOG BREEDS: Paginación MANUAL. La API devuelve todas las fotos en .message.
 */
const DOG_API_KEY =
  "live_E9xvK4e9GXJD3LBZe1du0s50FLAdpobzky3QI8W8mv1zyyoE8pulc72i397Rv8sU";

export const getDogBreeds = (breed: string, page: number) => {
  const searchTerm = breed.trim();

  // Si hay término de búsqueda, usamos el endpoint /search, si no, el listado general
  const url = searchTerm
    ? `https://api.thedogapi.com/v1/breeds/search?q=${searchTerm}`
    : `https://api.thedogapi.com/v1/breeds?limit=20&page=${page - 1}`;

  return genericApiFetch<any, any>(
    url,
    (data) => {
      return Array.isArray(data) ? data : [];
    },
    {
      page,
      isManualPaging: !searchTerm,
      headers: {
        "x-api-key": DOG_API_KEY,
      },
    },
  );
};

/**
 * SCRYFALL: Paginación nativa. Los datos están en .data.
 */
export const getScryfallCards = (name: string, page: number) => {
  const query = name.trim() || "is:funny";
  return genericApiFetch<any, ScryfallResponse>(
    `https://api.scryfall.com/cards/search?q=${encodeURIComponent(query)}`,
    (data) => data.data,
    { page, isManualPaging: true, limit: 20 },
  );
};
