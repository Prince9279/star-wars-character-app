"use client";

import { CharacterCard } from "./character-card";
import { Character, getSpeciesColor } from "@/lib/swapi";

interface CharacterGridProps {
  characters: Character[];
  onSelectCharacter: (character: Character) => void;
}

export function CharacterGrid({
  characters,
  onSelectCharacter,
}: CharacterGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {characters.map((character) => (
        <CharacterCard
          key={character.url}
          character={character}
          speciesColor={getSpeciesColor(character.species)}
          onClick={() => onSelectCharacter(character)}
        />
      ))}
    </div>
  );
}
