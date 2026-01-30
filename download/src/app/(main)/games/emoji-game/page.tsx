'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EMOJI_PUZZLES } from '@/lib/constants';
import { ArrowRight, Lightbulb } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function EmojiGamePage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const placeholderImage = PlaceHolderImages.find((img) => img.id === 'emoji-game');

  const getNextPuzzle = () => {
    setShowAnswer(false);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % EMOJI_PUZZLES.length);
  };

  const currentPuzzle = EMOJI_PUZZLES[currentIndex];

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
                Emoji Game
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mt-2">
                Guess the phrase from a sequence of emojis.
              </p>
            </div>
          </div>
        </div>
      )}
      
      <Card className="w-full text-center shadow-xl">
        <CardHeader>
          <CardTitle>Guess the Emoji Puzzle!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="min-h-[120px] flex items-center justify-center p-6 bg-muted rounded-lg">
            <p className="text-5xl tracking-widest">
              {currentPuzzle.emojis}
            </p>
          </div>
          <div className="min-h-[60px] flex flex-col items-center justify-center">
            {showAnswer ? (
                <>
                    <p className="text-2xl font-bold text-primary">{currentPuzzle.answer}</p>
                    <p className="text-sm text-muted-foreground">Did you guess it right?</p>
                </>
            ) : (
                <Button variant="outline" onClick={() => setShowAnswer(true)}>
                    <Lightbulb className="mr-2 h-4 w-4" />
                    Reveal Answer
                </Button>
            )}
          </div>
          <Button size="lg" onClick={getNextPuzzle}>
            Next Puzzle <ArrowRight className="ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
