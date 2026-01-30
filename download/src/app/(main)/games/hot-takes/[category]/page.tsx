'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { HOT_TAKES_PROMPTS } from '@/lib/constants';
import { ArrowRight, Flame } from 'lucide-react';
import { useParams } from 'next/navigation';

const categoryTitles: { [key: string]: string } = {
    relationships: 'Relationships & Dating',
    social: 'Friendships & Social Life',
    career: 'Money & Career',
    education: 'School & Education',
    internet: 'Social Media & Internet Culture',
    lifestyle: 'Lifestyle & Opinions',
};

export default function HotTakePromptPage() {
  const params = useParams();
  const category = Array.isArray(params.category) ? params.category[0] : params.category;
  const prompts = HOT_TAKES_PROMPTS[category] || HOT_TAKES_PROMPTS['lifestyle'];
  
  const [currentIndex, setCurrentIndex] = useState(0);

  const getNextPrompt = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % prompts.length);
  };
  
  const currentPrompt = prompts[currentIndex];
  const categoryTitle = categoryTitles[category] || 'Hot Takes';

  return (
    <div className="container mx-auto max-w-2xl flex flex-col items-center justify-center min-h-[calc(100vh-12rem)]">
      <Card className="w-full text-center shadow-xl">
        <CardHeader>
          <div className="flex justify-center items-center gap-3 mb-4">
            <Flame className="h-10 w-10 text-destructive" />
            <div>
              <h1 className="text-4xl font-bold font-headline">{categoryTitle}</h1>
              <p className="text-muted-foreground mt-1">Debate this take!</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="min-h-[120px] flex items-center justify-center p-6 bg-muted rounded-lg">
            <p className="text-2xl font-semibold">
              {currentPrompt}
            </p>
          </div>
          <Button size="lg" onClick={getNextPrompt}>
            Next Hot Take <ArrowRight className="ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}