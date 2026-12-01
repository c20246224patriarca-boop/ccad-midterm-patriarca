import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { BusFront, LayoutGrid, Settings, Ticket, UsersRound, Wrench } from 'lucide-react';
import AppLogo from './app-logo';

const dashboardNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutGrid,
    },
];

const customerDashboardNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/customer/dashboard',
        icon: LayoutGrid,
    },
];

const adminNavItems: NavItem[] = [
    {
        title: 'Trips',
        url: '/terminal-trips',
        icon: BusFront,
    },
    {
        title: 'Buses',
        url: '/buses',
        icon: Wrench,
    },
    {
        title: 'Drivers',
        url: '/drivers',
        icon: UsersRound,
    },
    {
        title: 'Tickets',
        url: '/passenger-tickets',
        icon: Ticket,
    },
];

const customerNavItems: NavItem[] = [
    {
        title: 'My Bookings',
        url: '/passenger-tickets',
        icon: Ticket,
    },
];

const systemNavItems: NavItem[] = [
    {
        title: 'Settings',
        url: '/settings/profile',
        icon: Settings,
    },
];

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    const isAdmin = auth.user.role === 'admin';

    return (
        <Sidebar collapsible="icon" variant="sidebar" className="border-r border-[#202b3d] bg-[#070d17] text-slate-200">
            <SidebarHeader className="h-12 border-b border-[#202b3d] px-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={isAdmin ? dashboardNavItems : customerDashboardNavItems} label="Overview" />
                <NavMain items={isAdmin ? adminNavItems : customerNavItems} label={isAdmin ? 'Management' : 'Bookings'} />
                <NavMain items={systemNavItems} label="System" />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
