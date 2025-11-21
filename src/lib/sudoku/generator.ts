/**
 * Sudoku Generator
 * Generates valid Sudoku puzzles with unique solutions
 */

import {
  createEmptyGrid,
  deepCopyGrid,
  shuffleArray,
  isValid,
  findEmptyCell,
  getCellsToRemove,
  countSolutions,
  type SudokuGrid,
  type Difficulty,
} from './utils';

/**
 * Generates a complete, valid Sudoku grid
 */
function generateCompleteGrid(): SudokuGrid {
  const grid = createEmptyGrid();
  fillGrid(grid);
  return grid;
}

/**
 * Fills a Sudoku grid using backtracking with randomization
 */
function fillGrid(grid: SudokuGrid): boolean {
  const emptyCell = findEmptyCell(grid);
  
  if (!emptyCell) {
    return true; // Grid is complete
  }
  
  const [row, col] = emptyCell;
  
  // Try numbers in random order for varied puzzles
  const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  
  for (const num of numbers) {
    if (isValid(grid, row, col, num)) {
      grid[row][col] = num;
      
      if (fillGrid(grid)) {
        return true;
      }
      
      grid[row][col] = 0;
    }
  }
  
  return false;
}

/**
 * Removes cells from a complete grid while maintaining unique solution
 * @param grid - Complete Sudoku grid
 * @param cellsToRemove - Number of cells to remove
 * @returns Grid with cells removed
 */
function removeNumbers(grid: SudokuGrid, cellsToRemove: number): SudokuGrid {
  const puzzle = deepCopyGrid(grid);
  let removed = 0;
  const maxAttempts = cellsToRemove * 3; // Prevent infinite loops
  let attempts = 0;
  
  // Create array of all cell positions
  const positions: [number, number][] = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      positions.push([row, col]);
    }
  }
  
  // Shuffle positions for random removal
  const shuffledPositions = shuffleArray(positions);
  
  for (const [row, col] of shuffledPositions) {
    if (removed >= cellsToRemove || attempts >= maxAttempts) {
      break;
    }
    
    attempts++;
    
    const backup = puzzle[row][col];
    puzzle[row][col] = 0;
    
    // Check if puzzle still has unique solution
    const solutions = countSolutions(puzzle, 2);
    
    if (solutions === 1) {
      removed++;
    } else {
      // Restore the number if multiple solutions exist
      puzzle[row][col] = backup;
    }
  }
  
  return puzzle;
}

/**
 * Generates a Sudoku puzzle with the specified difficulty
 * @param difficulty - 'easy', 'medium', or 'hard'
 * @returns A solvable Sudoku puzzle with unique solution
 */
export function generateSudoku(difficulty: Difficulty): SudokuGrid {
  console.log(`Generating ${difficulty} Sudoku puzzle...`);
  
  // Generate a complete, valid grid
  const completeGrid = generateCompleteGrid();
  
  // Remove numbers based on difficulty
  const cellsToRemove = getCellsToRemove(difficulty);
  const puzzle = removeNumbers(completeGrid, cellsToRemove);
  
  console.log(`Generated puzzle with ${cellsToRemove} cells removed`);
  
  return puzzle;
}

/**
 * Generates a Sudoku puzzle with a guaranteed solution
 * Faster version that doesn't check for unique solutions (for development)
 */
export function generateFastSudoku(difficulty: Difficulty): SudokuGrid {
  const completeGrid = generateCompleteGrid();
  const puzzle = deepCopyGrid(completeGrid);
  const cellsToRemove = getCellsToRemove(difficulty);
  
  // Create array of all cell positions
  const positions: [number, number][] = [];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      positions.push([row, col]);
    }
  }
  
  // Shuffle and remove specified number of cells
  const shuffledPositions = shuffleArray(positions);
  for (let i = 0; i < cellsToRemove && i < shuffledPositions.length; i++) {
    const [row, col] = shuffledPositions[i];
    puzzle[row][col] = 0;
  }
  
  return puzzle;
}

