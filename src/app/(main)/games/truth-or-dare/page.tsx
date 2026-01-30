
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TRUTH_OR_DARE_PROMPTS } from '@/lib/constants';
import { Dices, RefreshCw } from 'lucide-react';

type PromptType = 'truth' | 'dare';

export default function TruthOrDarePage() {
  const [prompt, setPrompt] = useState<string | null>(null);
  const [promptType, setPromptType] = useState<PromptType | null>(null);

  const getRandomItem = <T,>(arr: T[]): T => {
    return arr[Math.floor(Math.random() * arr.length)];
  };

  const getNewPrompt = (type: PromptType) => {
    const newPrompt = type === 'truth' 
      ? getRandomItem(TRUTH_OR_DARE_PROMPTS.truths)
      : getRandomItem(TRUTH_OR_DARE_PROMPTS.dares);
    setPrompt(newPrompt);
    setPromptType(type);
  };

  return (
    <div className="container mx-auto max-w-2xl flex flex-col items-center justify-center min-h-[calc(100vh-12rem)]">
      <Card className="w-full text-center shadow-xl">
        <CardHeader>
          <div className="flex justify-center items-center gap-3 mb-4">
            <Dices className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold font-headline">Truth or Dare</h1>
          </div>
          <CardDescription>Choose your fate! Will you tell a secret or complete a challenge?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="min-h-[120px] flex items-center justify-center p-6 bg-muted rounded-lg">
            {prompt ? (
              <p className="text-2xl font-semibold">
                <span className={`capitalize font-bold ${promptType === 'truth' ? 'text-blue-400' : 'text-red-400'}`}>{promptType}: </span>
                {prompt}
              </p>
            ) : (
              <p className="text-muted-foreground">Click a button to get your first prompt!</p>
            )}
          </div>
          <div className="flex justify-center gap-4">
            <Button size="lg" onClick={() => getNewPrompt('truth')} className="bg-blue-500 hover:bg-blue-600">
              Truth
            </Button>
            <Button size="lg" onClick={() => getNewPrompt('dare')} variant="destructive">
              Dare
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
