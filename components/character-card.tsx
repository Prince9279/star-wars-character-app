"use client";

import { Character } from "@/lib/swapi";
import Image from "next/image";
import { useEffect, useState } from "react";

interface CharacterCardProps {
  character: Character;
  speciesColor: string;
  onClick: () => void;
}

export function CharacterCard({
  character,
  speciesColor,
  onClick,
}: CharacterCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      onClick={onClick}
      className="rounded-lg overflow-hidden border transition-all duration-300 cursor-pointer transform hover:scale-105"
      style={{
        backgroundColor: "var(--color-tertiary)",
        borderColor: "var(--color-border)"
      }}
      onMouseEnter={(e) => {
        const target = e.currentTarget;
        target.style.borderColor = "var(--color-primary)";
        target.style.boxShadow = "0 0 20px rgba(255, 215, 0, 0.2)";
      }}
      onMouseLeave={(e) => {
        const target = e.currentTarget;
        target.style.borderColor = "var(--color-border)";
        target.style.boxShadow = "none";
      }}
    >
      <div className="relative h-48 w-full overflow-hidden" style={{ backgroundColor: "var(--color-secondary)" }}>
        <Image
          src="/placeholder.svg?height=192&width=400"
          alt={character.name}
          fill
          className="object-cover"
          onLoadingComplete={() => setIsLoaded(true)}
        />
      </div>

      <div className="h-1" style={{ backgroundColor: speciesColor }} />

      <div className="p-4">
        <h3 className="text-lg font-bold truncate" style={{ color: "var(--color-text-light)" }}>
          {character.name}
        </h3>
        <div className="mt-2 space-y-1 text-sm" style={{ color: "var(--color-text-muted)" }}>
          <p>Height: {character.height} cm</p>
          <p>Mass: {character.mass} kg</p>
          <p>Films: {character.films.length}</p>
        </div>
      </div>
    </div>
  );
}
