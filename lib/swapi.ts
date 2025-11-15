export interface Character {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  homeworld: string;
  films: string[];
  species: string[];
  vehicles: string[];
  starships: string[];
  created: string;
  edited: string;
  url: string;
}

export interface Homeworld {
  name: string;
  rotation_period: string;
  orbital_period: string;
  diameter: string;
  climate: string;
  gravity: string;
  terrain: string;
  surface_water: string;
  population: string;
  residents: string[];
  films: string[];
  created: string;
  edited: string;
  url: string;
}

export interface Species {
  name: string;
  classification: string;
  designation: string;
  average_height: string;
  skin_colors: string;
  hair_colors: string;
  eye_colors: string;
  average_lifespan: string;
  homeworld: string;
  language: string;
  people: string[];
  films: string[];
  created: string;
  edited: string;
  url: string;
}

const SWAPI_BASE_URL = "https://swapi.dev/api";

export async function fetchCharacters(page: number = 1) {
  try {
    const response = await fetch(
      `${SWAPI_BASE_URL}/people/?page=${page}`,
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) throw new Error("Failed to fetch characters");
    return response.json();
  } catch (error) {
    console.error("Error fetching characters:", error);
    throw error;
  }
}

export async function fetchCharacterDetails(url: string) {
  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error("Failed to fetch character details");
    return response.json() as Promise<Character>;
  } catch (error) {
    console.error("Error fetching character details:", error);
    throw error;
  }
}

export async function fetchHomeworld(url: string) {
  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error("Failed to fetch homeworld");
    return response.json() as Promise<Homeworld>;
  } catch (error) {
    console.error("Error fetching homeworld:", error);
    throw error;
  }
}

export async function fetchSpecies(url: string) {
  try {
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error("Failed to fetch species");
    return response.json() as Promise<Species>;
  } catch (error) {
    console.error("Error fetching species:", error);
    throw error;
  }
}

export async function fetchFilmsCount(filmUrls: string[]): Promise<number> {
  try {
    return filmUrls.length;
  } catch (error) {
    console.error("Error counting films:", error);
    return 0;
  }
}

export function getSpeciesColor(speciesNames: string[]): string {
  const colorMap: { [key: string]: string } = {
    human: "#00d4ff",
    droid: "#ff8c00",
    wookiee: "#00ff00",
    gungan: "#bf40bf",
    "yoda's species": "#00ff00",
    default: "#ff0000",
  };

  if (speciesNames.length === 0) return colorMap.default;

  const species = speciesNames[0]?.toLowerCase() || "";
  return colorMap[species] || colorMap.default;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}
