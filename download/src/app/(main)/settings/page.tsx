'use client';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import {
  Bell,
  Brush,
  CreditCard,
  HardDrive,
  HelpCircle,
  Shield,
  User,
  Wand2,
} from 'lucide-react';
import Link from 'next/link';

const settingsCategories = [
  {
    icon: User,
    title: 'Profile & Identity',
    description: 'Manage your username, avatar, and bio.',
    href: '#',
  },
  {
    icon: Shield,
    title: 'Account & Security',
    description: 'Change your email, password, and manage security settings.',
    href: '#',
  },
    {
    icon: CreditCard,
    title: 'Billing & Payments',
    description: 'Manage your subscription, payment methods, and view history.',
    href: '#',
  },
  {
    icon: Brush,
    title: 'Appearance & Accessibility',
    description: 'Switch themes, adjust fonts, and manage accessibility.',
    href: '#',
  },
  {
    icon: Wand2,
    title: 'Content & AI',
    description: 'Control content filters, AI difficulty, and game preferences.',
    href: '#',
  },
  {
    icon: Bell,
    title: 'Notifications',
    description: 'Choose which alerts and notifications you receive.',
    href: '#',
  },
  {
    icon: HardDrive,
    title: 'Community & Data',
    description: 'Manage your submitted content, blocked users, and data.',
    href: '#',
  },
  {
    icon: HelpCircle,
    title: 'Help & Legal',
    description: 'Find help, view our terms, and read our privacy policy.',
    href: '#',
  },
];

export default function SettingsPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">
          Customize your Gatherly experience, manage your account, and more.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {settingsCategories.map((category) => (
          <Card key={category.title} className="flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <category.icon className="h-8 w-8 text-primary" />
                    <CardTitle>{category.title}</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-muted-foreground text-sm">{category.description}</p>
            </CardContent>
            <CardFooter>
                 <Button variant="outline" asChild className="w-full">
                    <Link href={category.href}>Manage</Link>
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
