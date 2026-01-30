
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WOULD_YOU_RATHER_PROMPTS } from '@/lib/constants';
import { Users, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

type Selection = 'A' | 'B' | null;

export default function WouldYouRatherPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selection, setSelection] = useState<Selection>(null);

  const getNextPrompt = () => {
    setSelection(null);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % WOULD_YOU_RATHER_PROMPTS.length);
  };

  const handleSelection = (selectedOption: Selection) => {
    if (selection) return;
    setSelection(selectedOption);
  };
  
  const currentPrompt = WOULD_YOU_RATHER_PROMPTS[currentIndex];
  
  return (
    <div className="container mx-auto max-w-3xl flex flex-col items-center justify-center min-h-[calc(100vh-12rem)]">
      <Card className="w-full text-center shadow-xl">
        <CardHeader>
          <div className="flex justify-center items-center gap-3">
            <Users className="h-10 w-10 text-primary" />
            <h1 className="text-3xl font-bold font-headline">Would You Rather...</h1>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button
              className={cn("h-48 text-lg whitespace-normal p-4", selection === 'A' && 'ring-4 ring-primary')}
              variant="outline"
              onClick={() => handleSelection('A')}
            >
              {currentPrompt.optionA}
            </Button>
            <Button
              className={cn("h-48 text-lg whitespace-normal p-4", selection === 'B' && 'ring-4 ring-primary')}
              variant="outline"
              onClick={() => handleSelection('B')}
            >
              {currentPrompt.optionB}
            </Button>
          </div>
          
           {selection && (
            <p className="text-lg font-semibold text-green-500">You chose: {selection === 'A' ? currentPrompt.optionA : currentPrompt.optionB}</p>
          )}

          <Button size="lg" onClick={getNextPrompt}>
            Next Question <RefreshCw className="ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
