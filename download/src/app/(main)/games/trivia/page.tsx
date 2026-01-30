'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { generateTriviaQuestions } from '@/ai/flows/generate-unlimited-trivia';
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BrainCircuit, Loader2, Wand2 } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const triviaFormSchema = z.object({
  topic: z.string().min(2, {
    message: 'Topic must be at least 2 characters.',
  }),
  numberOfQuestions: z.number().min(1).max(20),
});

type TriviaFormValues = z.infer<typeof triviaFormSchema>;

export default function TriviaPage() {
  const [questions, setQuestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<TriviaFormValues>({
    resolver: zodResolver(triviaFormSchema),
    defaultValues: {
      topic: 'World History',
      numberOfQuestions: 10,
    },
  });

  async function onSubmit(data: TriviaFormValues) {
    setIsLoading(true);
    setQuestions([]);
    setError(null);
    try {
      const result = await generateTriviaQuestions(data);
      if (result && result.questions) {
        setQuestions(result.questions);
      } else {
        setError('Failed to generate questions. The AI returned an unexpected response.');
      }
    } catch (e) {
      setError('An error occurred while communicating with the AI. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-3xl space-y-8">
      <div className="text-center">
        <BrainCircuit className="mx-auto h-12 w-12 text-primary mb-4" />
        <h1 className="text-4xl font-bold font-headline">AI-Powered Trivia</h1>
        <p className="text-muted-foreground mt-2">
          Generate unlimited trivia questions on any topic imaginable.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create Your Trivia</CardTitle>
          <CardDescription>Enter a topic and select the number of questions to generate.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="topic"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topic</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Space Exploration" {...field} />
                    </FormControl>
                    <FormDescription>What should the trivia be about?</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="numberOfQuestions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Questions: {field.value}</FormLabel>
                    <FormControl>
                      <Slider
                        min={1}
                        max={20}
                        step={1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Questions
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {questions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your Trivia Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {questions.map((q, index) => (
                <li key={index} className="flex items-start gap-4 p-4 rounded-md bg-muted/50">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm shrink-0 mt-1">
                    {index + 1}
                  </span>
                  <p className="text-foreground">{q}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
