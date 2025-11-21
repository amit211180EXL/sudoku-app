import React from 'react';
import { cn } from '@/lib/utils';
import type { SudokuGrid as GridType } from '@/lib/sudoku/utils';

interface SudokuGridProps {
  grid: GridType;
  originalGrid: GridType;
  errorCells?: Set<string>;
  showSolution?: boolean;
  onCellChange?: (row: number, col: number, value: number) => void;
  onCellSelect?: (row: number, col: number) => void;
  selectedCell?: [number, number] | null;
  disabled?: boolean;
}

export function SudokuGrid({ 
  grid, 
  originalGrid,
  errorCells = new Set(),
  showSolution = false,
  onCellChange,
  onCellSelect,
  selectedCell = null,
  disabled = false
}: SudokuGridProps) {
  
  const handleInputChange = (row: number, col: number, value: string) => {
    if (disabled || !onCellChange) return;
    
    // Check if this is an original cell (locked)
    if (originalGrid[row][col] !== 0) return;
    
    // Parse and validate input
    if (value === '') {
      onCellChange(row, col, 0);
      return;
    }
    
    const num = parseInt(value);
    if (num >= 1 && num <= 9) {
      onCellChange(row, col, num);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, row: number, col: number) => {
    // Allow backspace/delete to clear cell
    if (e.key === 'Backspace' || e.key === 'Delete') {
      if (originalGrid[row][col] === 0) {
        onCellChange?.(row, col, 0);
      }
      e.preventDefault();
    }
  };

  const handleCellClick = (row: number, col: number) => {
    // Only allow selection of editable cells
    if (originalGrid[row][col] === 0 && !showSolution && !disabled) {
      onCellSelect?.(row, col);
    }
  };

  return (
    <div className="inline-block p-2 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl">
      <div className="grid grid-cols-9 gap-0 border-[4px] border-gray-700 rounded-xl overflow-hidden bg-white shadow-2xl">
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            // Determine if this is a 3x3 block border
            const isRightBorder = (colIndex + 1) % 3 === 0 && colIndex !== 8;
            const isBottomBorder = (rowIndex + 1) % 3 === 0 && rowIndex !== 8;
            const isOriginal = originalGrid[rowIndex][colIndex] !== 0;
            const isEditable = !isOriginal && !showSolution && !disabled;
            const isSelected = selectedCell && selectedCell[0] === rowIndex && selectedCell[1] === colIndex;
            const hasError = errorCells.has(`${rowIndex},${colIndex}`);
            
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                onClick={() => handleCellClick(rowIndex, colIndex)}
                className={cn(
                  "w-12 h-12 flex items-center justify-center relative",
                  "text-lg font-semibold transition-all duration-200",
                  "border-[0.5px] border-gray-300",
                  isRightBorder && "border-r-[3px] border-r-gray-700",
                  isBottomBorder && "border-b-[3px] border-b-gray-700",
                  isSelected && "ring-[3px] ring-blue-500 ring-inset z-10 shadow-lg",
                  hasError && "ring-[3px] ring-red-500 ring-inset animate-pulse",
                  isEditable && "cursor-pointer hover:bg-blue-50/50 active:scale-95"
                )}
              >
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={cell === 0 ? '' : cell}
                  onChange={(e) => handleInputChange(rowIndex, colIndex, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, rowIndex, colIndex)}
                  onFocus={() => handleCellClick(rowIndex, colIndex)}
                  disabled={!isEditable}
                  className={cn(
                    "w-full h-full text-center outline-none transition-all duration-200",
                    "text-lg font-bold pointer-events-none",
                    isOriginal && "bg-gradient-to-br from-gray-100 to-gray-200 text-gray-800 font-extrabold",
                    !isOriginal && cell === 0 && "bg-white text-gray-700",
                    !isOriginal && cell !== 0 && !hasError && "bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-700",
                    hasError && !isOriginal && "bg-gradient-to-br from-red-100 to-red-200 text-red-700 font-extrabold",
                    showSolution && "bg-gradient-to-br from-green-50 to-emerald-50 text-green-700 font-extrabold",
                    !isEditable && "cursor-not-allowed"
                  )}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

