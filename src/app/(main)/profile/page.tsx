'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Edit, ShieldCheck, Gamepad2, BarChart2, MessageSquare } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <Avatar className="h-24 w-24">
            <AvatarImage src="https://picsum.photos/seed/avatar/200/200" alt="User Avatar" />
            <AvatarFallback>
              <User className="h-12 w-12" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <CardTitle className="text-3xl font-bold">GuestUser123</CardTitle>
              <Button variant="outline" size="icon">
                <Edit className="h-4 w-4" />
                <span className="sr-only">Edit Profile</span>
              </Button>
            </div>
            <CardDescription className="mt-1">
              Just here to play some games and make some friends!
            </CardDescription>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-green-500" />
              <span>Public Profile</span>
              <span className="mx-1">·</span>
              <span>Joined June 2024</span>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>User Stats</CardTitle>
          <CardDescription>Your gaming activity at a glance.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-lg bg-muted">
                <Gamepad2 className="mx-auto h-8 w-8 text-primary mb-2" />
                <p className="text-2xl font-bold">42</p>
                <p className="text-sm text-muted-foreground">Games Played</p>
            </div>
             <div className="p-4 rounded-lg bg-muted">
                <BarChart2 className="mx-auto h-8 w-8 text-primary mb-2" />
                <p className="text-2xl font-bold">128</p>
                <p className="text-sm text-muted-foreground">Votes Received</p>
            </div>
             <div className="p-4 rounded-lg bg-muted">
                <MessageSquare className="mx-auto h-8 w-8 text-primary mb-2" />
                <p className="text-2xl font-bold">5</p>
                <p className="text-sm text-muted-foreground">Hot Takes Posted</p>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>My Game Packs</CardTitle>
            <CardDescription>Custom games you've created.</CardDescription>
        </CardHeader>
        <CardContent>
            {/* This will be populated with user's created games */}
             <div className="text-center text-muted-foreground py-8">
                <p>You haven't created any game packs yet.</p>
                <Button variant="link" className="mt-2">Create your first game</Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
