export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  gender: string;
  location: {
    name: string;
  };
}

export interface CharactersResponse {
  info: { count: number; pages: number; next: string | null; prev: string | null };
  results: Character[];
}

export interface CharactersResult {
  page: number;
  search: string;
  items: Character[];
  totalPages: number;
  error?: string;
}

export interface DetailsResult {
  character: Character | null;
  error?: string;
}
