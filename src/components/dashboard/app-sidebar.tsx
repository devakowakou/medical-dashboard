'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { LogoIcon } from '@/components/icons/logo';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Bookmark,
  Globe,
  UsersRound,
  CreditCard,
  ChevronRight,
} from 'lucide-react';
import { StethoscopeIcon } from '@/components/icons/stethoscope-icon';

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <LogoIcon className="size-8 text-primary" />
          <h2 className="text-xl font-semibold font-headline text-sidebar-foreground">
            dashboard
          </h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive
              tooltip={{
                children: 'Overview',
              }}
              className="justify-between"
            >
              <div className="flex items-center gap-2">
                <LayoutDashboard />
                <span>Overview</span>
              </div>
              <ChevronRight className="size-4" />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{
                children: 'Doctors',
              }}
            >
              <StethoscopeIcon className="size-5" />
              <span>Doctors</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{
                children: 'Patients',
              }}
            >
              <Users />
              <span>Patients</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{
                children: 'Messages',
              }}
            >
              <MessageSquare />
              <span>Messages</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{
                children: 'Specialties',
              }}
            >
              <Bookmark />
              <span>Specialties</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{
                children: 'Countries',
              }}
            >
              <Globe />
              <span>Countries</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{
                children: 'Users & Roles',
              }}
            >
              <UsersRound />
              <span>Users & Roles</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{
                children: 'Payments',
              }}
            >
              <CreditCard />
              <span>Payments</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
