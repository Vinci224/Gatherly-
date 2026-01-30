'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Crown, Star } from 'lucide-react';

const freeFeatures = [
  'Play all public games',
  'Create up to 3 custom game packs',
  'Basic AI assistance for game creation',
  'Join public chat rooms',
];

const premiumFeatures = [
  'Unlimited custom game creation',
  'Advanced AI assistance & content generation',
  'Priority placement in game discovery',
  'Create private game rooms',
  'Exclusive access to new game modes',
  'Ad-free experience',
  'Premium support',
];

export default function PremiumPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-12">
      <div className="text-center">
        <Crown className="mx-auto h-12 w-12 text-yellow-400 mb-4" />
        <h1 className="text-4xl font-bold font-headline">Upgrade to Premium</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Unlock the ultimate Gatherly experience and unleash your creativity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* Free Plan */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="text-2xl">Standard Plan</CardTitle>
            <CardDescription>Perfect for casual players</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <div className="text-4xl font-bold">
              $0<span className="text-lg font-normal text-muted-foreground">/month</span>
            </div>
            <ul className="space-y-3">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full" disabled>
              Your Current Plan
            </Button>
          </CardFooter>
        </Card>

        {/* Premium Plan */}
        <Card className="border-primary border-2 flex flex-col relative shadow-lg shadow-primary/20">
            <div className="absolute top-0 right-4 -mt-3">
                <div className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    <Star className="h-4 w-4" />
                    Most Popular
                </div>
            </div>
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Premium Plan</CardTitle>
            <CardDescription>For the ultimate creator and social gamer</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
             <div className="text-4xl font-bold">
              $9.99<span className="text-lg font-normal text-muted-foreground">/month</span>
            </div>
            <ul className="space-y-3">
              {premiumFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <Crown className="mr-2 h-4 w-4" />
              Upgrade Now
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
