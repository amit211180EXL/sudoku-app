import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface ValidationMessageProps {
  errorCount: number;
}

export function ValidationMessage({ errorCount }: ValidationMessageProps) {
  if (errorCount === 0) {
    return (
      <Alert className="border-2 border-green-500 bg-gradient-to-r from-green-50 to-emerald-50 shadow-md">
        <CheckCircle className="h-5 w-5 text-green-600" />
        <AlertTitle className="text-green-800 font-bold text-base">Perfect! No Errors</AlertTitle>
        <AlertDescription className="text-green-700 font-medium">
          All cells are valid. Keep solving! 🎯
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert variant="destructive" className="border-2 border-red-500 bg-gradient-to-r from-red-50 to-rose-50 shadow-md animate-pulse">
      <AlertCircle className="h-5 w-5 text-red-600" />
      <AlertTitle className="font-bold text-base">⚠️ Found {errorCount} Conflict{errorCount !== 1 ? 's' : ''}</AlertTitle>
      <AlertDescription className="font-medium">
        Highlighted cells have duplicate numbers in their row, column, or 3×3 box
      </AlertDescription>
    </Alert>
  );
}

