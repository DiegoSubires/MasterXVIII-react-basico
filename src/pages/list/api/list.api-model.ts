export interface MemberGithub {
  id: number;
  login: string;
  avatar_url: string;
}

export interface CharacterRickMorty {
  id: number;
  name: string;
  image: string;
}

export interface RickMortyResponse {
  results: CharacterRickMorty[];
  info: { count: number; pages: number; next: string; prev: string };
  totalPages?: number;
}

export interface PokemonResponse {
  results: { name: string; url: string }[];
  count: number;
}

export interface Brewery {
  id: string;
  name: string;
  brewery_type: string;
}

export interface Beer {
  id: number;
  name: string;
  image: string;
  price: string;
}

export interface DogBreedsResponse {
  message: string[];
  status: string;
}

export interface ScryfallCard {
  id: string;
  name: string;
  image_uris?: {
    normal: string;
  };
  type_line: string;
}

export interface ScryfallResponse {
  data: ScryfallCard[];
  has_more: boolean;
  total_cards: number;
}
