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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Flame, Dices, GlassWater } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SPICY_TRUTH_OR_DARE_PROMPTS, SPICY_NEVER_HAVE_I_EVER_PROMPTS } from '@/lib/constants';

type PromptType = 'truth' | 'dare';

export default function SpicyGamesPage() {
  const [isVerified, setIsVerified] = useState(false);
  const placeholderImage = PlaceHolderImages.find((img) => img.id === 'spicy-games');

  // State for Spicy Truth or Dare
  const [todPrompt, setTodPrompt] = useState<string | null>(null);
  const [todPromptType, setTodPromptType] = useState<PromptType | null>(null);

  // State for Spicy Never Have I Ever
  const [nhieIndex, setNhieIndex] = useState(0);

  const getRandomItem = <T,>(arr: T[], currentItem?: T): T => {
    let newItem = arr[Math.floor(Math.random() * arr.length)];
    while (newItem === currentItem && arr.length > 1) {
      newItem = arr[Math.floor(Math.random() * arr.length)];
    }
    return newItem;
  };

  const getNewTodPrompt = (type: PromptType) => {
    const promptList = type === 'truth' ? SPICY_TRUTH_OR_DARE_PROMPTS.truths : SPICY_TRUTH_OR_DARE_PROMPTS.dares;
    const newPrompt = getRandomItem(promptList, todPrompt);
    setTodPrompt(newPrompt);
    setTodPromptType(type);
  };
  
  const getNextNhiePrompt = () => {
    setNhieIndex((prevIndex) => (prevIndex + 1) % SPICY_NEVER_HAVE_I_EVER_PROMPTS.length);
  };

  const currentNhiePrompt = SPICY_NEVER_HAVE_I_EVER_PROMPTS[nhieIndex];


  if (!isVerified) {
    return (
      <div className="container mx-auto max-w-2xl flex items-center justify-center min-h-[calc(100vh-12rem)]">
        <Card className="w-full text-center">
          <CardHeader>
            <Flame className="mx-auto h-12 w-12 text-destructive" />
            <CardTitle className="text-2xl">Age Verification Required</CardTitle>
            <CardDescription>
              This section contains content intended for mature audiences (18+).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>Please confirm that you are 18 years of age or older to proceed.</p>
          </CardContent>
          <CardFooter className="flex justify-center">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="lg" variant="destructive">I am 18 or older</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    By entering, you confirm you are of legal age to view adult content in your region. This action cannot be undone for this session.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Go Back</AlertDialogCancel>
                  <AlertDialogAction onClick={() => setIsVerified(true)}>Continue</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardFooter>
        </Card>
      </div>
    );
  }


  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      {placeholderImage && <div className="relative rounded-xl overflow-hidden h-64 w-full">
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
              Spicy Games
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mt-2">
              Turn up the heat with these daring games.
            </p>
          </div>
        </div>
      </div>}
      
      <Tabs defaultValue="truth-or-dare" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="truth-or-dare"><Dices className="mr-2"/>Truth or Dare</TabsTrigger>
          <TabsTrigger value="never-have-i-ever"><GlassWater className="mr-2" />Never Have I Ever</TabsTrigger>
        </TabsList>
        <TabsContent value="truth-or-dare">
           <Card className="w-full text-center shadow-xl">
              <CardHeader>
                <h2 className="text-2xl font-bold font-headline">Spicy Truth or Dare</h2>
                <CardDescription>Choose your fate! Will you tell a juicy secret or complete a racy challenge?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="min-h-[120px] flex items-center justify-center p-6 bg-muted rounded-lg">
                  {todPrompt ? (
                    <p className="text-2xl font-semibold">
                      <span className={`capitalize font-bold ${todPromptType === 'truth' ? 'text-blue-400' : 'text-red-400'}`}>{todPromptType}: </span>
                      {todPrompt}
                    </p>
                  ) : (
                    <p className="text-muted-foreground">Click a button to get your first prompt!</p>
                  )}
                </div>
                <div className="flex justify-center gap-4">
                  <Button size="lg" onClick={() => getNewTodPrompt('truth')} className="bg-blue-500 hover:bg-blue-600">
                    Truth
                  </Button>
                  <Button size="lg" onClick={() => getNewTodPrompt('dare')} variant="destructive">
                    Dare
                  </Button>
                </div>
              </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="never-have-i-ever">
            <Card className="w-full text-center shadow-xl">
                <CardHeader>
                    <h2 className="text-2xl font-bold font-headline">Spicy Never Have I Ever</h2>
                </CardHeader>
                <CardContent className="space-y-8">
                <div className="min-h-[120px] flex items-center justify-center p-6 bg-muted rounded-lg">
                    <p className="text-2xl font-semibold">
                    ...{currentNhiePrompt}
                    </p>
                </div>
                <Button size="lg" onClick={getNextNhiePrompt}>
                    Next Statement
                </Button>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
