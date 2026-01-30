'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Flame, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const hotTakeCategories = [
    { name: 'Relationships & Dating', href: '/games/hot-takes/relationships', emoji: '❤️‍🔥' },
    { name: 'Friendships & Social Life', href: '/games/hot-takes/social', emoji: '👥' },
    { name: 'Money & Career', href: '/games/hot-takes/career', emoji: '💰' },
    { name: 'School & Education', href: '/games/hot-takes/education', emoji: '🎓' },
    { name: 'Social Media & Internet Culture', href: '/games/hot-takes/internet', emoji: '🌐' },
    { name: 'Lifestyle & Opinions', href: '/games/hot-takes/lifestyle', emoji: '🤔' },
];

export default function HotTakesCategoryPage() {

  return (
    <div className="container mx-auto max-w-2xl space-y-8">
        <div className="text-center">
            <Flame className="mx-auto h-12 w-12 text-destructive mb-4" />
            <h1 className="text-4xl font-bold font-headline">Hot Takes</h1>
            <p className="text-muted-foreground mt-2">
                Choose a category to start the debate!
            </p>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Select a Topic</CardTitle>
                <CardDescription>What do you want to argue about today?</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {hotTakeCategories.map((category) => (
                    <Button key={category.name} asChild variant="outline" size="lg" className="h-20 justify-start">
                         <Link href={category.href}>
                            <span className="text-2xl mr-4">{category.emoji}</span>
                            <span className="text-base whitespace-normal text-left">{category.name}</span>
                            <ArrowRight className="ml-auto h-5 w-5" />
                        </Link>
                    </Button>
                ))}
            </CardContent>
        </Card>
    </div>
  );
}
