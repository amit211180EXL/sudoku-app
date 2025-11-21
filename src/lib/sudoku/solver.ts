/**
 * Sudoku Solver
 * Implements backtracking algorithm to solve Sudoku puzzles
 */

import { deepCopyGrid, findEmptyCell, isValid, type SudokuGrid } from './utils';

/**
 * Solves a Sudoku puzzle using backtracking algorithm
 * @param grid - The Sudoku grid to solve (0 represents empty cells)
 * @returns Solved grid or original grid if unsolvable
 */
export function solveSudoku(grid: SudokuGrid): SudokuGrid {
  const gridCopy = deepCopyGrid(grid);
  
  if (solve(gridCopy)) {
    return gridCopy;
  }
  
  // If unsolvable, return original grid
  return grid;
}

/**
 * Recursive backtracking function to solve the puzzle
 * Modifies the grid in place
 */
function solve(grid: SudokuGrid): boolean {
  // Find the next empty cell
  const emptyCell = findEmptyCell(grid);
  
  // If no empty cells, puzzle is solved
  if (!emptyCell) {
    return true;
  }
  
  const [row, col] = emptyCell;
  
  // Try numbers 1-9
  for (let num = 1; num <= 9; num++) {
    if (isValid(grid, row, col, num)) {
      // Place the number
      grid[row][col] = num;
      
      // Recursively try to solve the rest
      if (solve(grid)) {
        return true;
      }
      
      // Backtrack if it doesn't work
      grid[row][col] = 0;
    }
  }
  
  // No valid number found, trigger backtracking
  return false;
}

/**
 * Checks if a Sudoku puzzle is solvable
 * @param grid - The Sudoku grid to check
 * @returns true if solvable, false otherwise
 */
export function isSolvable(grid: SudokuGrid): boolean {
  const gridCopy = deepCopyGrid(grid);
  return solve(gridCopy);
}

/**
 * Gets a hint for the next move
 * @param grid - The current Sudoku grid
 * @returns [row, col, number] for the hint or null if no hint available
 */
export function getHint(grid: SudokuGrid): [number, number, number] | null {
  const emptyCell = findEmptyCell(grid);
  if (!emptyCell) return null;
  
  const [row, col] = emptyCell;
  
  // Find the correct number for this cell
  for (let num = 1; num <= 9; num++) {
    if (isValid(grid, row, col, num)) {
      const testGrid = deepCopyGrid(grid);
      testGrid[row][col] = num;
      if (solve(testGrid)) {
        return [row, col, num];
      }
    }
  }
  
  return null;
}

