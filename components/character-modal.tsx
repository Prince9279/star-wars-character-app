"use client";

import { Character, Homeworld, formatDate } from "@/lib/swapi";
import { Button } from "@/components/ui/button";
import { X, MapPin, Users, Calendar } from 'lucide-react';
import Image from "next/image";

interface CharacterModalProps {
  character: Character;
  homeworld: Homeworld | null;
  filmsCount: number;
  isOpen: boolean;
  onClose: () => void;
}

export function CharacterModal({
  character,
  homeworld,
  filmsCount,
  isOpen,
  onClose,
}: CharacterModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border"
        style={{
          backgroundColor: "var(--color-tertiary)",
          borderColor: "var(--color-border)"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 border-b p-4 flex justify-between items-center" style={{
          backgroundColor: "var(--color-tertiary)",
          borderColor: "var(--color-border)"
        }}>
          <h2 className="text-2xl font-bold" style={{ color: "var(--color-primary)" }}>
            {character.name}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            style={{ backgroundColor: "var(--color-border)" }}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <div className="relative h-64 w-full rounded-lg overflow-hidden border" style={{
            backgroundColor: "var(--color-secondary)",
            borderColor: "var(--color-border)"
          }}>
            <Image
              src="/star-wars-character.jpg"
              alt={character.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                Height
              </label>
              <p className="text-lg font-semibold" style={{ color: "var(--color-text-light)" }}>
                {character.height} cm
              </p>
            </div>
            <div>
              <label className="text-sm" style={{ color: "var(--color-text-muted)" }}>Mass</label>
              <p className="text-lg font-semibold" style={{ color: "var(--color-text-light)" }}>
                {character.mass} kg
              </p>
            </div>
            <div>
              <label className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                Birth Year
              </label>
              <p className="text-lg font-semibold" style={{ color: "var(--color-text-light)" }}>
                {character.birth_year}
              </p>
            </div>
            <div>
              <label className="text-sm" style={{ color: "var(--color-text-muted)" }}>
                Gender
              </label>
              <p className="text-lg font-semibold" style={{ color: "var(--color-text-light)" }}>
                {character.gender}
              </p>
            </div>
            <div>
              <label className="text-sm flex items-center gap-2" style={{ color: "var(--color-text-muted)" }}>
                <Users className="w-4 h-4" /> Films Appearances
              </label>
              <p className="text-lg font-semibold" style={{ color: "var(--color-accent-blue)" }}>
                {filmsCount}
              </p>
            </div>
            <div>
              <label className="text-sm flex items-center gap-2" style={{ color: "var(--color-text-muted)" }}>
                <Calendar className="w-4 h-4" /> Date Added
              </label>
              <p className="text-lg font-semibold" style={{ color: "var(--color-text-light)" }}>
                {formatDate(character.created)}
              </p>
            </div>
          </div>

          {homeworld && (
            <div className="p-4 rounded-lg border" style={{
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)"
            }}>
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-3" style={{ color: "var(--color-primary)" }}>
                <MapPin className="w-5 h-5" /> Homeworld: {homeworld.name}
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label style={{ color: "var(--color-text-muted)" }}>Terrain</label>
                  <p className="font-medium" style={{ color: "var(--color-text-light)" }}>
                    {homeworld.terrain}
                  </p>
                </div>
                <div>
                  <label style={{ color: "var(--color-text-muted)" }}>Climate</label>
                  <p className="font-medium" style={{ color: "var(--color-text-light)" }}>
                    {homeworld.climate}
                  </p>
                </div>
                <div>
                  <label style={{ color: "var(--color-text-muted)" }}>Population</label>
                  <p className="font-medium" style={{ color: "var(--color-text-light)" }}>
                    {homeworld.population === "-1"
                      ? "Unknown"
                      : homeworld.population}
                  </p>
                </div>
                <div>
                  <label style={{ color: "var(--color-text-muted)" }}>Diameter</label>
                  <p className="font-medium" style={{ color: "var(--color-text-light)" }}>
                    {homeworld.diameter} km
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
