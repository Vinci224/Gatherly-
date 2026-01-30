
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Image as ImageIcon, Loader2, Wand2 } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { generateMemeCaptions } from '@/ai/flows/generate-meme-captions';
import { toast } from '@/hooks/use-toast';

export default function MemeGamePage() {
  const [caption, setCaption] = useState('');
  const [generatedCaptions, setGeneratedCaptions] = useState<string[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  
  const memeTemplate = PlaceHolderImages.find(img => img.id === 'meme-template');

  const handleGenerateCaptions = async () => {
    if (!memeTemplate) return;

    setIsAiLoading(true);
    setGeneratedCaptions([]);
    try {
      const result = await generateMemeCaptions({
        imageUri: memeTemplate.imageUrl,
        numberOfCaptions: 3,
      });
      if (result.captions) {
        setGeneratedCaptions(result.captions);
      }
    } catch (error) {
      console.error("AI caption generation failed", error);
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Failed to generate meme captions. Please try again.',
      })
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <ImageIcon className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-bold font-headline">Meme Generator</h1>
        <p className="text-muted-foreground mt-2">
          Create the next viral meme. Add a caption or let our AI do the work!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Meme Template</CardTitle>
          </CardHeader>
          <CardContent>
            {memeTemplate && (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image
                  src={memeTemplate.imageUrl}
                  alt={memeTemplate.description}
                  data-ai-hint={memeTemplate.imageHint}
                  fill
                  className="object-contain"
                />
              </div>
            )}
          </CardContent>
        </Card>
        
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add Your Caption</CardTitle>
              <CardDescription>Enter your own witty caption below.</CardDescription>
            </CardHeader>
            <CardContent>
              <Input 
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Your hilarious caption..."
              />
            </CardContent>
            <CardFooter>
              <Button className="w-full">Create Meme</Button>
            </CardFooter>
          </Card>
          
          <Card>
             <CardHeader>
              <CardTitle>AI Suggestions</CardTitle>
              <CardDescription>Stuck? Let our AI generate some ideas.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {isAiLoading ? (
                <div className="flex justify-center items-center h-24">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : generatedCaptions.length > 0 ? (
                generatedCaptions.map((cap, index) => (
                    <Button key={index} variant="outline" className="w-full justify-start text-left h-auto" onClick={() => setCaption(cap)}>
                        {cap}
                    </Button>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center">Click the button to generate captions!</p>
              )}
            </CardContent>
            <CardFooter>
              <Button variant="secondary" className="w-full" onClick={handleGenerateCaptions} disabled={isAiLoading}>
                <Wand2 className="mr-2 h-4 w-4" />
                {isAiLoading ? 'Generating...' : 'Generate with AI'}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
