"use client";

import { useState, useEffect, useMemo } from "react";
import { fetchCharacters, fetchHomeworld, Character, getSpeciesColor, formatDate } from "@/lib/swapi";
import { CharacterGrid } from "@/components/character-grid";
import { CharacterModal } from "@/components/character-modal";
import { Pagination } from "@/components/pagination";
import { SearchFilter } from "@/components/search-filter";
import { LoginForm } from "@/components/auth/login-form";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { Loader2, LogOut } from 'lucide-react';

export default function Home() {
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const [characters, setCharacters] = useState<Character[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(
    null
  );
  const [selectedHomeworld, setSelectedHomeworld] = useState<{
    [key: string]: any;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<{
    homeworld?: string;
    species?: string;
  }>({});

  // Fetch characters for current page
  useEffect(() => {
    if (!user) return;

    const loadCharacters = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchCharacters(currentPage);
        setCharacters(data.results);
        setTotalPages(Math.ceil(data.count / 10));
      } catch (err) {
        setError("Failed to load characters. Please try again.");
        toast({
          title: "Error",
          description: "Failed to load characters",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadCharacters();
  }, [currentPage, user, toast]);

  // Handle character selection
  const handleCharacterSelect = async (character: Character) => {
    setSelectedCharacter(character);
    setIsModalOpen(true);

    try {
      if (character.homeworld) {
        const homeworld = await fetchHomeworld(character.homeworld);
        setSelectedHomeworld(homeworld);
      }
    } catch (err) {
      console.error("Failed to fetch homeworld:", err);
    }
  };

  // Get unique species and homeworlds for filters
  const { speciesOptions, homeworldOptions } = useMemo(() => {
    const species = new Set<string>();
    const homeworlds = new Set<string>();

    characters.forEach((char) => {
      if (char.species.length > 0) {
        species.add(char.species[0]);
      }
      if (char.homeworld) {
        homeworlds.add(char.homeworld);
      }
    });

    return {
      speciesOptions: Array.from(species).sort(),
      homeworldOptions: Array.from(homeworlds).sort(),
    };
  }, [characters]);

  // Filter and search characters
  const filteredCharacters = useMemo(() => {
    return characters.filter((char) => {
      // Search filter
      if (
        searchQuery &&
        !char.name.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Species filter
      if (
        filters.species &&
        !char.species.some((s) => s === filters.species)
      ) {
        return false;
      }

      return true;
    });
  }, [characters, searchQuery, filters]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-secondary)" }}>
        <div className="w-full max-w-md mx-auto px-4">
          <div className="rounded-lg p-8 border" style={{ backgroundColor: "var(--color-tertiary)", borderColor: "var(--color-border)" }}>
            <h1 className="text-4xl font-bold mb-2 text-center" style={{ color: "var(--color-primary)" }}>
              Star Wars
            </h1>
            <h2 className="text-2xl font-bold mb-8 text-center" style={{ color: "var(--color-text-light)" }}>
              Characters Explorer
            </h2>
            <LoginForm />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-secondary)" }}>
      {/* Header */}
      <header className="border-b sticky top-0 z-40" style={{ backgroundColor: "var(--color-tertiary)", borderColor: "var(--color-border)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold" style={{ color: "var(--color-primary)" }}>
              Star Wars
            </h1>
            <p style={{ color: "var(--color-text-muted)" }}>
              Explore the Galaxy's Greatest Characters
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p style={{ color: "var(--color-text-light)" }}>
                Welcome, {user.name}
              </p>
              <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>{user.email}</p>
            </div>
            <Button
              onClick={logout}
              variant="outline"
              style={{
                borderColor: "var(--color-primary)",
                color: "var(--color-primary)"
              }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <SearchFilter
          onSearch={setSearchQuery}
          onFilterChange={setFilters}
          homeworldOptions={homeworldOptions}
          speciesOptions={speciesOptions}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--color-primary)" }} />
            <span className="ml-3" style={{ color: "var(--color-text-light)" }}>
              Loading characters...
            </span>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="p-4 rounded-lg mt-6 border" style={{
            backgroundColor: "rgba(244, 63, 94, 0.2)",
            borderColor: "var(--color-error)",
            color: "var(--color-error)"
          }}>
            {error}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredCharacters.length === 0 && !error && (
          <div className="text-center py-12">
            <p className="text-lg" style={{ color: "var(--color-text-muted)" }}>
              No characters found matching your search.
            </p>
          </div>
        )}

        {/* Character Grid */}
        {!isLoading && filteredCharacters.length > 0 && (
          <>
            <div className="mt-8">
              <CharacterGrid
                characters={filteredCharacters}
                onSelectCharacter={handleCharacterSelect}
              />
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPreviousPage={() =>
                setCurrentPage((prev) => Math.max(1, prev - 1))
              }
              onNextPage={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
            />
          </>
        )}
      </main>

      {/* Character Modal */}
      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          homeworld={selectedHomeworld}
          filmsCount={selectedCharacter.films.length}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedCharacter(null);
            setSelectedHomeworld(null);
          }}
        />
      )}
    </div>
  );
}
