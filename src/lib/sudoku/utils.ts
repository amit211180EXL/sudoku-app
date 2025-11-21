/**
 * Sudoku Utility Functions
 * Helper functions for grid validation, copying, and checking
 */

export type SudokuGrid = number[][];
export type Difficulty = 'easy' | 'medium' | 'hard';

/**
 * Creates a deep copy of a Sudoku grid
 */
export function deepCopyGrid(grid: SudokuGrid): SudokuGrid {
  return grid.map(row => [...row]);
}

/**
 * Creates an empty 9x9 Sudoku grid filled with zeros
 */
export function createEmptyGrid(): SudokuGrid {
  return Array(9).fill(0).map(() => Array(9).fill(0));
}

/**
 * Checks if a number can be placed at a specific position
 */
export function isValid(
  grid: SudokuGrid,
  row: number,
  col: number,
  num: number
): boolean {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) return false;
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) return false;
  }

  // Check 3x3 box
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[boxRow + i][boxCol + j] === num) return false;
    }
  }

  return true;
}

/**
 * Finds the next empty cell in the grid
 * Returns [row, col] or null if no empty cells
 */
export function findEmptyCell(grid: SudokuGrid): [number, number] | null {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) {
        return [row, col];
      }
    }
  }
  return null;
}

/**
 * Shuffles an array using Fisher-Yates algorithm
 */
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Gets the number of cells to remove based on difficulty
 */
export function getCellsToRemove(difficulty: Difficulty): number {
  switch (difficulty) {
    case 'easy':
      return 35; // ~40% of 81 cells
    case 'medium':
      return 45; // ~55% of 81 cells
    case 'hard':
      return 57; // ~70% of 81 cells
    default:
      return 40;
  }
}

/**
 * Counts the number of solutions for a given grid (used for validation)
 * Stops counting after finding 2 solutions to save time
 */
export function countSolutions(grid: SudokuGrid, limit: number = 2): number {
  let count = 0;
  
  function solve(g: SudokuGrid): boolean {
    if (count >= limit) return true;
    
    const emptyCell = findEmptyCell(g);
    if (!emptyCell) {
      count++;
      return count >= limit;
    }
    
    const [row, col] = emptyCell;
    
    for (let num = 1; num <= 9; num++) {
      if (isValid(g, row, col, num)) {
        g[row][col] = num;
        
        if (solve(g)) return true;
        
        g[row][col] = 0;
      }
    }
    
    return false;
  }
  
  solve(deepCopyGrid(grid));
  return count;
}

/**
 * Check if the entire grid is valid (no conflicts)
 */
export function isGridValid(grid: SudokuGrid): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] !== 0) {
        const num = grid[r][c];
        grid[r][c] = 0; // Temporarily remove to check validity
        if (!isValid(grid, r, c, num)) {
          grid[r][c] = num; // Put it back
          return false;
        }
        grid[r][c] = num; // Put it back
      }
    }
  }
  return true;
}

/**
 * Check if a specific cell has any conflicts
 * Returns array of [row, col] positions that conflict with this cell
 */
export function getCellConflicts(grid: SudokuGrid, row: number, col: number): Array<[number, number]> {
  const conflicts: Array<[number, number]> = [];
  const num = grid[row][col];
  
  if (num === 0) return conflicts;

  // Check row conflicts
  for (let c = 0; c < 9; c++) {
    if (c !== col && grid[row][c] === num) {
      conflicts.push([row, c]);
    }
  }

  // Check column conflicts
  for (let r = 0; r < 9; r++) {
    if (r !== row && grid[r][col] === num) {
      conflicts.push([r, col]);
    }
  }

  // Check 3x3 box conflicts
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && grid[r][c] === num) {
        // Avoid duplicates from row/column checks
        if (!conflicts.some(([cr, cc]) => cr === r && cc === c)) {
          conflicts.push([r, c]);
        }
      }
    }
  }

  return conflicts;
}

/**
 * Get all cells that have validation errors
 * Returns a Set of cell keys in format "row,col"
 */
export function getErrorCells(grid: SudokuGrid): Set<string> {
  const errorCells = new Set<string>();

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] !== 0) {
        const conflicts = getCellConflicts(grid, row, col);
        if (conflicts.length > 0) {
          errorCells.add(`${row},${col}`);
          // Also mark conflicting cells as errors
          conflicts.forEach(([r, c]) => errorCells.add(`${r},${c}`));
        }
      }
    }
  }

  return errorCells;
}

