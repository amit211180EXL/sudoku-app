import React, { useState, useEffect } from 'react';
import { SudokuGrid } from './components/SudokuGrid';
import { Controls } from './components/Controls';
import { NumberPad } from './components/NumberPad';
import { ValidationMessage } from './components/ValidationMessage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { generateFastSudoku } from './lib/sudoku/generator';
import { solveSudoku } from './lib/sudoku/solver';
import { deepCopyGrid, getErrorCells, type SudokuGrid as GridType, type Difficulty } from './lib/sudoku/utils';

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [originalPuzzle, setOriginalPuzzle] = useState<GridType>([]); // Original puzzle (locked cells)
  const [currentGrid, setCurrentGrid] = useState<GridType>([]); // Current state with user input
  const [solutionGrid, setSolutionGrid] = useState<GridType>([]);
  const [showingSolution, setShowingSolution] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [isNumberPadOpen, setIsNumberPadOpen] = useState(false);
  const [errorCells, setErrorCells] = useState<Set<string>>(new Set());

  // Generate initial puzzle on mount
  useEffect(() => {
    generateNewPuzzle();
  }, []);

  const generateNewPuzzle = async () => {
    setIsGenerating(true);
    setShowingSolution(false);
    
    // Small delay to show loading state
    await new Promise(resolve => setTimeout(resolve, 100));
    
    try {
      console.log(`Generating ${difficulty} puzzle...`);
      const puzzle = generateFastSudoku(difficulty);
      setOriginalPuzzle(deepCopyGrid(puzzle));
      setCurrentGrid(deepCopyGrid(puzzle));
      
      // Pre-compute solution
      const solution = solveSudoku(deepCopyGrid(puzzle));
      setSolutionGrid(solution);
      
      console.log('Puzzle generated successfully!');
    } catch (error) {
      console.error('Error generating puzzle:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
  };

  const handleShowSolution = () => {
    setShowingSolution(!showingSolution);
    if (!showingSolution) {
      setErrorCells(new Set()); // Clear errors when showing solution
    } else {
      // Recalculate errors when hiding solution
      const errors = getErrorCells(currentGrid);
      setErrorCells(errors);
    }
  };

  const handleCellChange = (row: number, col: number, value: number) => {
    const newGrid = deepCopyGrid(currentGrid);
    newGrid[row][col] = value;
    setCurrentGrid(newGrid);
    
    // Update error cells after change
    const errors = getErrorCells(newGrid);
    setErrorCells(errors);
  };

  const handleCellSelect = (row: number, col: number) => {
    setSelectedCell([row, col]);
    setIsNumberPadOpen(true); // Open dialog when cell is selected
  };

  const handleNumberSelect = (num: number) => {
    if (selectedCell) {
      handleCellChange(selectedCell[0], selectedCell[1], num);
    }
  };

  const handleClearSelectedCell = () => {
    if (selectedCell) {
      handleCellChange(selectedCell[0], selectedCell[1], 0);
    }
  };

  const handleClearInputs = () => {
    // Reset to original puzzle (clear all user inputs)
    setCurrentGrid(deepCopyGrid(originalPuzzle));
    setSelectedCell(null);
    setIsNumberPadOpen(false);
    setErrorCells(new Set());
  };

  const handleCheckSolution = () => {
    // Check if current grid matches solution
    let isCorrect = true;
    let filledCells = 0;
    
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (currentGrid[row][col] !== 0) {
          filledCells++;
          if (currentGrid[row][col] !== solutionGrid[row][col]) {
            isCorrect = false;
          }
        }
      }
    }
    
    if (filledCells === 81 && isCorrect) {
      alert('🎉 Congratulations! You solved it correctly!');
    } else if (isCorrect) {
      alert(`✅ Looking good! Keep going... (${filledCells}/81 cells filled)`);
    } else {
      alert('❌ Some cells are incorrect. Keep trying!');
    }
  };

  const displayGrid = showingSolution ? solutionGrid : currentGrid;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-6 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6">
          <div className="bg-white/80 backdrop-blur border-2 border-blue-200 rounded-3xl shadow-2xl p-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              {/* Logo and Title */}
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl p-3 shadow-lg">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 tracking-tight">
                    Sudoku Master
                  </h1>
                  <p className="text-gray-600 text-sm font-medium mt-1">
                    Challenge your mind • Solve puzzles • Have fun
                  </p>
                </div>
              </div>

              {/* Quick Stats in Header */}
              {currentGrid.length > 0 && (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200 rounded-xl px-4 py-2">
                    <span className="text-xl">🎯</span>
                    <div className="text-left">
                      <div className="text-xs text-gray-500 font-medium uppercase">Level</div>
                      <div className="text-sm font-black text-purple-600 capitalize">{difficulty}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 bg-gradient-to-br from-red-50 to-rose-50 border border-red-200 rounded-xl px-4 py-2">
                    <span className="text-xl">{errorCells.size > 0 ? '⚠️' : '✅'}</span>
                    <div className="text-left">
                      <div className="text-xs text-gray-500 font-medium uppercase">Errors</div>
                      <div className={`text-sm font-black ${errorCells.size > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {errorCells.size}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl px-4 py-2">
                    <span className="text-xl">📝</span>
                    <div className="text-left">
                      <div className="text-xs text-gray-500 font-medium uppercase">Progress</div>
                      <div className="text-sm font-black text-blue-600">
                        {currentGrid.flat().filter(n => n !== 0).length}/81
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
          {/* Sudoku Grid */}
          <Card className="flex-shrink-0">
            <CardHeader>
              <CardTitle>
                {showingSolution ? 'Solution' : 'Puzzle'}
              </CardTitle>
              <CardDescription>
                {showingSolution
                  ? 'Complete solved Sudoku grid'
                  : `${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} difficulty puzzle`}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              {currentGrid.length > 0 ? (
                <SudokuGrid 
                  grid={displayGrid} 
                  originalGrid={originalPuzzle}
                  errorCells={errorCells}
                  showSolution={showingSolution}
                  onCellChange={handleCellChange}
                  onCellSelect={handleCellSelect}
                  selectedCell={selectedCell}
                  disabled={showingSolution || isGenerating}
                />
              ) : (
                <div className="w-[456px] h-[456px] flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border-2 border-gray-200">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-500 font-medium">Loading puzzle...</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Number Pad Modal */}
          <NumberPad
            open={isNumberPadOpen}
            onOpenChange={setIsNumberPadOpen}
            onNumberSelect={handleNumberSelect}
            onClear={handleClearSelectedCell}
            selectedCell={selectedCell}
          />

          {/* Controls */}
          <div className="w-full lg:w-auto space-y-4">
            {/* Validation Message - Moved to side panel */}
            {!showingSolution && !isGenerating && currentGrid.length > 0 && (
              <ValidationMessage errorCount={errorCells.size} />
            )}
            
            <Controls
              difficulty={difficulty}
              onDifficultyChange={handleDifficultyChange}
              onGeneratePuzzle={generateNewPuzzle}
              onShowSolution={handleShowSolution}
              onClearInputs={handleClearInputs}
              onCheckSolution={handleCheckSolution}
              isGenerating={isGenerating}
              showingSolution={showingSolution}
            />

            {/* Info Card */}
            <Card className="shadow-xl border-2 border-indigo-100 bg-gradient-to-br from-white to-indigo-50/30">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <span className="text-indigo-600">💡</span> How to Play
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-gray-700 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 font-bold text-lg">1</span>
                  <p><strong className="text-gray-900">Tap a cell:</strong> Opens number pad to enter values</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 font-bold text-lg">2</span>
                  <p><strong className="text-gray-900">Fill the grid:</strong> Each row, column, and 3×3 box must contain 1-9</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 font-bold text-lg">3</span>
                  <p><strong className="text-gray-900">Validation:</strong> Conflicts highlighted in red automatically</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-500 font-bold text-lg">4</span>
                  <p><strong className="text-gray-900">Check solution:</strong> See if you solved it correctly!</p>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pb-6">
          <div className="inline-flex items-center gap-2 text-gray-500 text-sm bg-white/60 backdrop-blur px-6 py-3 rounded-full border border-gray-200 shadow-sm">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 9a1 1 0 112 0v4a1 1 0 11-2 0V9zm1-5a1 1 0 100 2 1 1 0 000-2z"/>
            </svg>
            <span>Built with React, TypeScript, TailwindCSS & shadcn/ui • All puzzles generated locally</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

