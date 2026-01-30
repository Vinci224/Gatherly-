'use client';

import {
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { Gamepad2, ChevronUp } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible';
import { GAMES } from '@/lib/constants';
import { useClientRender } from '@/hooks/use-client-render';

export function GamesMenu() {
  const pathname = usePathname();
  const isClient = useClientRender();
  const isActive = (path: string) => pathname === path;

  if (!isClient) {
    return null;
  }

  return (
    <Collapsible defaultOpen>
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
            <SidebarMenuButton>
                <Gamepad2 />
                <span>Games</span>
                <ChevronUp className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
            </SidebarMenuButton>
        </CollapsibleTrigger>
      </SidebarMenuItem>
      <CollapsibleContent asChild>
        <SidebarMenuSub>
          {GAMES.map((game) => (
            <SidebarMenuSubItem key={game.href}>
              <SidebarMenuSubButton asChild isActive={isActive(game.href)}>
                <Link href={game.href}>
                  <game.icon className="text-muted-foreground" />
                  <span>{game.title}</span>
                </Link>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  );
}
