'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { Home, MessageSquare, LifeBuoy, Settings, Crown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { GamesMenu } from './games-menu';

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;
  const isSettingsActive = () => pathname.startsWith('/settings');


  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 p-2">
          <Icons.logo className="size-8 text-primary" />
          <h1 className="text-xl font-semibold font-headline">Gatherly</h1>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1 p-2">
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={isActive('/')}>
            <Link href="/">
              <Home />
              <span>Home</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        
        <GamesMenu />

        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={isActive('/chat')}>
            <Link href="/chat">
              <MessageSquare />
              <span>Chat</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
         <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={isActive('/premium')}>
            <Link href="/premium">
              <Crown />
              <span>Premium</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={isActive('/support')}>
            <Link href="/support">
              <LifeBuoy />
              <span>Support</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      <SidebarFooter className="border-t border-sidebar-border">
        <Separator className="my-1" />
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={isSettingsActive()}>
            <Link href="/settings">
              <Settings />
              <span>Settings</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarFooter>
    </Sidebar>
  );
}
