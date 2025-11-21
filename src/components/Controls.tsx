import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { Difficulty } from '@/lib/sudoku/utils';
import { Sparkles, Eye, RotateCw, Eraser, CheckCircle } from 'lucide-react';

interface ControlsProps {
  difficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onGeneratePuzzle: () => void;
  onShowSolution: () => void;
  onClearInputs?: () => void;
  onCheckSolution?: () => void;
  isGenerating: boolean;
  showingSolution: boolean;
}

export function Controls({
  difficulty,
  onDifficultyChange,
  onGeneratePuzzle,
  onShowSolution,
  onClearInputs,
  onCheckSolution,
  isGenerating,
  showingSolution,
}: ControlsProps) {
  return (
    <Card className="w-full max-w-md shadow-2xl border-2 border-purple-100 bg-white/90 backdrop-blur">
      <CardContent className="pt-6 space-y-3">
        {/* Difficulty Selector */}
        <div className="space-y-2 p-3 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl border border-purple-200">
          <label className="text-sm font-bold text-gray-800 flex items-center gap-2">
            <span className="text-purple-600">🎯</span> Difficulty Level
          </label>
          <div className="flex gap-2">
            {(['easy', 'medium', 'hard'] as Difficulty[]).map((level) => (
              <Button
                key={level}
                onClick={() => onDifficultyChange(level)}
                variant={difficulty === level ? 'default' : 'outline'}
                className="flex-1 capitalize"
              >
                {level}
              </Button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={onGeneratePuzzle}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            size="lg"
          >
            {isGenerating ? (
              <>
                <RotateCw className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate New Puzzle
              </>
            )}
          </Button>

          <Button
            onClick={onShowSolution}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            size="lg"
            disabled={isGenerating}
          >
            <Eye className="mr-2 h-4 w-4" />
            {showingSolution ? 'Hide Solution' : 'Show Solution'}
          </Button>

          <div className="grid grid-cols-2 gap-3">
            {onCheckSolution && (
              <Button
                onClick={onCheckSolution}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                disabled={isGenerating || showingSolution}
              >
                <CheckCircle className="mr-2 h-4 w-4" />
                Check
              </Button>
            )}
            
            {onClearInputs && (
              <Button
                onClick={onClearInputs}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                disabled={isGenerating || showingSolution}
              >
                <Eraser className="mr-2 h-4 w-4" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="text-xs text-muted-foreground text-center pt-2 space-y-1">
          <p>
            {difficulty === 'easy' && 'Easy: ~35 cells removed'}
            {difficulty === 'medium' && 'Medium: ~45 cells removed'}
            {difficulty === 'hard' && 'Hard: ~57 cells removed'}
          </p>
          <p className="text-xs text-blue-600 font-medium">
            💡 Click cells to enter numbers (1-9)
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

