import { render, screen } from "@testing-library/react";
import { CharacterModal } from "@/components/character-modal";

describe("CharacterModal", () => {
  const mockCharacter = {
    name: "Luke Skywalker",
    height: "172",
    mass: "77",
    hair_color: "blond",
    skin_color: "fair",
    eye_color: "blue",
    birth_year: "19BBY",
    gender: "male",
    homeworld: "https://swapi.dev/api/planets/1/",
    films: ["https://swapi.dev/api/films/1/"],
    species: ["https://swapi.dev/api/species/1/"],
    vehicles: [],
    starships: [],
    created: "2014-12-20T21:17:56.891000Z",
    edited: "2014-12-20T21:17:56.891000Z",
    url: "https://swapi.dev/api/people/1/",
  };

  const mockHomeworld = {
    name: "Tatooine",
    rotation_period: "23",
    orbital_period: "304",
    diameter: "10465",
    climate: "arid",
    gravity: "1 standard",
    terrain: "desert",
    surface_water: "1",
    population: "200000",
    residents: [],
    films: [],
    created: "2014-12-09T13:50:49.641000Z",
    edited: "2014-12-20T21:17:56.891000Z",
    url: "https://swapi.dev/api/planets/1/",
  };

  it("renders character details correctly", () => {
    render(
      <CharacterModal
        character={mockCharacter}
        homeworld={mockHomeworld}
        filmsCount={1}
        isOpen={true}
        onClose={() => {}}
      />
    );

    expect(screen.getByText("Luke Skywalker")).toBeInTheDocument();
    expect(screen.getByText("172 cm")).toBeInTheDocument();
    expect(screen.getByText("77 kg")).toBeInTheDocument();
  });

  it("displays homeworld information", () => {
    render(
      <CharacterModal
        character={mockCharacter}
        homeworld={mockHomeworld}
        filmsCount={1}
        isOpen={true}
        onClose={() => {}}
      />
    );

    expect(screen.getByText("Tatooine")).toBeInTheDocument();
    expect(screen.getByText("desert")).toBeInTheDocument();
    expect(screen.getByText("arid")).toBeInTheDocument();
  });
});
