"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X } from 'lucide-react';
import { useState } from "react";

interface SearchFilterProps {
  onSearch: (query: string) => void;
  onFilterChange: (filter: { homeworld?: string; species?: string }) => void;
  homeworldOptions: string[];
  speciesOptions: string[];
}

export function SearchFilter({
  onSearch,
  onFilterChange,
  homeworldOptions,
  speciesOptions,
}: SearchFilterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHomeworld, setSelectedHomeworld] = useState("");
  const [selectedSpecies, setSelectedSpecies] = useState("");

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  const handleHomeworldChange = (value: string) => {
    setSelectedHomeworld(value);
    onFilterChange({ homeworld: value, species: selectedSpecies });
  };

  const handleSpeciesChange = (value: string) => {
    setSelectedSpecies(value);
    onFilterChange({ homeworld: selectedHomeworld, species: value });
  };

  const handleClear = () => {
    setSearchQuery("");
    setSelectedHomeworld("");
    setSelectedSpecies("");
    onSearch("");
    onFilterChange({});
  };

  return (
    <div className="p-6 rounded-lg border space-y-4" style={{ backgroundColor: "var(--color-tertiary)", borderColor: "var(--color-border)" }}>
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5" style={{ color: "var(--color-text-muted)" }} />
          <Input
            type="text"
            placeholder="Search by character name..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            style={{
              paddingLeft: "2.5rem",
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
              color: "var(--color-text-light)"
            }}
            className="placeholder-gray-500"
          />
        </div>
        {(searchQuery || selectedHomeworld || selectedSpecies) && (
          <Button
            onClick={handleClear}
            variant="outline"
            size="icon"
            style={{
              borderColor: "var(--color-primary)",
              color: "var(--color-primary)"
            }}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm block mb-2" style={{ color: "var(--color-text-muted)" }}>
            Filter by Species
          </label>
          <select
            value={selectedSpecies}
            onChange={(e) => handleSpeciesChange(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem 0.75rem",
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
              color: "var(--color-text-light)",
              borderRadius: "0.5rem"
            }}
            className="border"
          >
            <option value="">All Species</option>
            {speciesOptions.map((species) => (
              <option key={species} value={species}>
                {species}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm block mb-2" style={{ color: "var(--color-text-muted)" }}>
            Filter by Homeworld
          </label>
          <select
            value={selectedHomeworld}
            onChange={(e) => handleHomeworldChange(e.target.value)}
            style={{
              width: "100%",
              padding: "0.5rem 0.75rem",
              backgroundColor: "var(--color-secondary)",
              borderColor: "var(--color-border)",
              color: "var(--color-text-light)",
              borderRadius: "0.5rem"
            }}
            className="border"
          >
            <option value="">All Homeworlds</option>
            {homeworldOptions.map((homeworld) => (
              <option key={homeworld} value={homeworld}>
                {homeworld}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
