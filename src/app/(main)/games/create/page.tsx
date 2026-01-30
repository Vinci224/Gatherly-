'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useFieldArray } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { PlusCircle, Trash2, Wand2, Loader2, Save, Eye } from 'lucide-react';
import { createQuestionPack } from '@/ai/flows/dynamically-create-question-packs';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Switch } from '@/components/ui/switch';
import { toast } from '@/hooks/use-toast';

const questionSchema = z.object({
  text: z.string().min(5, { message: 'Question must be at least 5 characters.' }),
});

const gamePackSchema = z.object({
  title: z.string().min(3, { message: 'Title must be at least 3 characters.' }),
  description: z.string().optional(),
  isPublic: z.boolean().default(false),
  questions: z.array(questionSchema).min(1, { message: 'You must have at least one question.' }),
});

type GamePackFormValues = z.infer<typeof gamePackSchema>;

export default function CreateGamePage() {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const placeholderImage = PlaceHolderImages.find((img) => img.id === 'create-your-own');


  const form = useForm<GamePackFormValues>({
    resolver: zodResolver(gamePackSchema),
    defaultValues: {
      title: '',
      description: '',
      isPublic: false,
      questions: [{ text: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'questions',
  });

  async function handleAiGenerate() {
    const topic = form.getValues('title');
    if (!topic || topic.length < 3) {
        form.setError('title', { type: 'manual', message: 'Please enter a topic for AI generation (at least 3 characters).' });
        return;
    }
    setIsAiLoading(true);
    try {
        const result = await createQuestionPack({ topic, numberOfQuestions: 5 });
        if (result && result.questions) {
            const newQuestions = result.questions.map(q => ({ text: q }));
            form.setValue('questions', newQuestions);
        }
    } catch (error) {
        console.error('AI generation failed', error);
    }
    setIsAiLoading(false);
  }

  function onSubmit(data: GamePackFormValues) {
    console.log('Submitting game pack:', data);
    toast({
      title: "Game Pack Saved!",
      description: `Your game "${data.title}" has been saved. ${data.isPublic ? 'It is now available for the community.' : ''}`,
    });
    // Here you would typically save the data to your backend/Firebase
  }

  return (
    <div className="container mx-auto max-w-3xl space-y-8">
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
                Create Your Own Game
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mt-2">
                Design custom trivia, would-you-rather, or other prompt-based games.
              </p>
            </div>
          </div>
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Game Pack Details</CardTitle>
              <CardDescription>Give your new game a title and description.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title / Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 90s Rock Bands" {...field} />
                    </FormControl>
                    <FormDescription>This will also be used as the topic for AI generation.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="A fun trivia game about the best rock bands of the 90s." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
                 <FormField
                control={form.control}
                name="isPublic"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 w-full">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base flex items-center gap-2">
                        <Eye className="h-4 w-4"/>
                        Make Public
                      </FormLabel>
                      <FormDescription>
                        Allow other users to discover and play your game pack.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <CardTitle>Questions</CardTitle>
                    <CardDescription>Add the questions for your game pack.</CardDescription>
                </div>
                <Button type="button" onClick={handleAiGenerate} disabled={isAiLoading} variant="outline">
                  {isAiLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating with AI</>
                  ) : (
                    <><Wand2 className="mr-2 h-4 w-4" /> Generate with AI</>
                  )}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-start gap-2">
                  <FormField
                    control={form.control}
                    name={`questions.${index}.text`}
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel className="sr-only">Question {index + 1}</FormLabel>
                        <FormControl>
                           <Textarea placeholder={`Question ${index + 1}`} {...field} className="min-h-[40px]"/>
                        </FormControl>
                         <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => remove(index)}
                    className="shrink-0 mt-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                onClick={() => append({ text: '' })}
                className="w-full"
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Question
              </Button>
            </CardContent>
          </Card>
          
          <div className="flex justify-end">
            <Button type="submit">
                <Save className="mr-2 h-4 w-4" />
                Save Game Pack
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
