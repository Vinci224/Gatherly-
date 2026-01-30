import { GameCard } from '@/components/game-card';
import { Button } from '@/components/ui/button';
import { GAMES } from '@/lib/constants';
import { ArrowRight, Gamepad2 } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 font-headline bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">
          Gatherly
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          The ultimate social gaming hub. Jump into classic party games, test your wits with AI-powered trivia, and create hilarious memes with your friends.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="#games">
              Browse Games <Gamepad2 className="ml-2" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/chat">
              Find Friends <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="games">
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Choose Your Game</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {GAMES.map((game) => (
            <GameCard key={game.title} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
}
