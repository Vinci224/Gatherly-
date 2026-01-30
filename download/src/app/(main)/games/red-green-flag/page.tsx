'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RED_GREEN_FLAG_SCENARIOS } from '@/lib/constants';
import { Flag, ArrowRight, ThumbsDown, ThumbsUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Selection = 'red' | 'green' | null;

export default function RedGreenFlagPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selection, setSelection] = useState<Selection>(null);
  const placeholderImage = PlaceHolderImages.find((img) => img.id === 'red-green-flag');

  const getNextScenario = () => {
    setSelection(null);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % RED_GREEN_FLAG_SCENARIOS.length);
  };
  
  const currentScenario = RED_GREEN_FLAG_SCENARIOS[currentIndex];

  return (
    <div className="container mx-auto max-w-2xl space-y-8">
      {placeholderImage && (
        <div className="relative rounded-xl overflow-hidden h-64 w-full">
          <Image
            src={placeholderImage.imageUrl}
            alt={placeholderImage.description}
            data-ai-hint={placeholderImage.imageHint}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight font-headline">
                Red Flag / Green Flag
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mt-2">
                Judge these scenarios. Is it a good sign or a deal-breaker?
              </p>
            </div>
          </div>
        </div>
      )}
      
      <Card className="w-full text-center shadow-xl">
        <CardHeader>
          <CardTitle>What's the verdict?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="min-h-[120px] flex items-center justify-center p-6 bg-muted rounded-lg">
            <p className="text-2xl font-semibold">
              {currentScenario}
            </p>
          </div>
          <div className="flex justify-center gap-4">
             <Button
                size="lg"
                onClick={() => setSelection('red')}
                className={cn(
                    "bg-red-500 hover:bg-red-600 w-32",
                    selection === 'red' && 'ring-4 ring-offset-2 ring-red-500'
                )}
                disabled={!!selection}
                >
                <ThumbsDown className="mr-2" /> Red Flag
            </Button>
            <Button
                size="lg"
                onClick={() => setSelection('green')}
                className={cn(
                    "bg-green-500 hover:bg-green-600 w-32",
                    selection === 'green' && 'ring-4 ring-offset-2 ring-green-500'
                )}
                disabled={!!selection}
                >
                <ThumbsUp className="mr-2" /> Green Flag
            </Button>
          </div>
           {selection && (
            <div className="flex justify-center pt-4">
                <Button size="lg" onClick={getNextScenario}>
                    Next Scenario <ArrowRight className="ml-2" />
                </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
