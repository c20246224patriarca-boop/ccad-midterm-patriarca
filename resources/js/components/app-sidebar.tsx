import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem, type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Activity, Bus, BusFront, ChartNoAxesColumnIncreasing, CircleDollarSign, Headset, LayoutGrid, Settings, Ticket, UsersRound, Wrench } from 'lucide-react';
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
        title: 'Bus Booking',
        url: '/bus-booking',
        icon: Bus,
    },
    {
        title: 'Tickets',
        url: '/passenger-tickets',
        icon: Ticket,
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
];

const customerNavItems: NavItem[] = [
    {
        title: 'Bus Booking',
        url: '/bus-booking',
        icon: BusFront,
    },
    {
        title: 'My Tickets',
        url: '/passenger-tickets',
        icon: Ticket,
    },
];

const reportNavItems: NavItem[] = [
    {
        title: 'Analytics',
        url: '/dashboard#revenue-analytics',
        icon: ChartNoAxesColumnIncreasing,
    },
    {
        title: 'Revenue',
        url: '/dashboard#revenue-analytics',
        icon: CircleDollarSign,
    },
    {
        title: 'Performance',
        url: '/dashboard#trip-overview',
        icon: Activity,
    },
];

const systemNavItems: NavItem[] = [
    {
        title: 'Settings',
        url: '/settings/profile',
        icon: Settings,
    },
];

const adminSystemNavItems: NavItem[] = [
    {
        title: 'Customer Service',
        url: '/customer-service-requests',
        icon: Headset,
    },
    ...systemNavItems,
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
                {isAdmin && <NavMain items={reportNavItems} label="Reports" />}
                <NavMain items={isAdmin ? adminSystemNavItems : systemNavItems} label="System" />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
