import React from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { Eraser } from 'lucide-react';

interface NumberPadProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNumberSelect: (num: number) => void;
  onClear: () => void;
  selectedCell: [number, number] | null;
}

export function NumberPad({ 
  open,
  onOpenChange,
  onNumberSelect, 
  onClear, 
  selectedCell 
}: NumberPadProps) {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  
  const handleNumberClick = (num: number) => {
    onNumberSelect(num);
    onOpenChange(false); // Close dialog after selecting a number
  };

  const handleClearClick = () => {
    onClear();
    onOpenChange(false); // Close dialog after clearing
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-white to-blue-50 border-2 border-blue-200">
        <DialogHeader>
          <DialogTitle className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 text-center">
            Select Number
          </DialogTitle>
          {selectedCell && (
            <DialogDescription className="text-center text-base font-semibold text-gray-600 bg-blue-100 py-2 px-4 rounded-lg inline-block mx-auto">
              📍 Row {selectedCell[0] + 1}, Column {selectedCell[1] + 1}
            </DialogDescription>
          )}
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Number Grid */}
          <div className="grid grid-cols-3 gap-3">
            {numbers.map((num) => (
              <Button
                key={num}
                onClick={() => handleNumberClick(num)}
                className={cn(
                  "text-4xl font-black h-20 transition-all duration-200",
                  "bg-gradient-to-br from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700",
                  "text-white shadow-lg hover:shadow-xl",
                  "hover:scale-110 active:scale-95",
                  "border-2 border-blue-400"
                )}
              >
                {num}
              </Button>
            ))}
          </div>
          
          {/* Clear Button */}
          <Button
            onClick={handleClearClick}
            className="w-full text-xl h-14 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Eraser className="mr-2 h-6 w-6" />
            Clear Cell
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

