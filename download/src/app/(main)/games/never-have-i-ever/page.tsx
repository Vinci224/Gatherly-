
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { NEVER_HAVE_I_EVER_PROMPTS } from '@/lib/constants';
import { GlassWater, ArrowRight } from 'lucide-react';

export default function NeverHaveIEverPage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const getNextPrompt = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % NEVER_HAVE_I_EVER_PROMPTS.length);
  };
  
  const currentPrompt = NEVER_HAVE_I_EVER_PROMPTS[currentIndex];

  return (
    <div className="container mx-auto max-w-2xl flex flex-col items-center justify-center min-h-[calc(100vh-12rem)]">
      <Card className="w-full text-center shadow-xl">
        <CardHeader>
          <div className="flex justify-center items-center gap-3 mb-4">
            <GlassWater className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold font-headline">Never Have I Ever...</h1>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="min-h-[120px] flex items-center justify-center p-6 bg-muted rounded-lg">
            <p className="text-2xl font-semibold">
              ...{currentPrompt}
            </p>
          </div>
          <Button size="lg" onClick={getNextPrompt}>
            Next Statement <ArrowRight className="ml-2" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
