"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPreviousPage,
  onNextPage,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-4 mt-8">
      <Button
        onClick={onPreviousPage}
        disabled={currentPage === 1}
        variant="outline"
        style={{
          borderColor: "var(--color-primary)",
          color: "var(--color-primary)"
        }}
      >
        <ChevronLeft className="w-4 h-4 mr-2" />
        Previous
      </Button>

      <div style={{ color: "var(--color-text-light)" }}>
        Page {currentPage} of {totalPages}
      </div>

      <Button
        onClick={onNextPage}
        disabled={currentPage === totalPages}
        variant="outline"
        style={{
          borderColor: "var(--color-primary)",
          color: "var(--color-primary)"
        }}
      >
        Next
        <ChevronRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
}
