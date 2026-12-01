import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import {
    Activity,
    ArrowUpRight,
    Bus,
    BusFront,
    CalendarDays,
    ChartNoAxesColumnIncreasing,
    CircleDollarSign,
    Clock3,
    Hourglass,
    Ticket,
    UserRoundCheck,
    UsersRound,
} from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';

type RevenuePoint = {
    date: string;
    day: string;
    total: number;
};

type TripStatus = {
    label: string;
    count: number;
    percentage: number;
    color: 'blue' | 'green' | 'yellow' | 'red';
};

type DashboardProps = {
    totalTrips: number;
    upcomingTrips: number;
    bookedTickets: number;
    grossRevenue: number;
    completedTrips: number;
    activeDrivers: number;
    availableBuses: number;
    totalPassengers: number;
    tripStatuses: TripStatus[];
    revenueData: RevenuePoint[];
    recentBookings: {
        id: number;
        amount: number;
        passenger: string;
        route: string;
        status: string;
        created_at: string;
    }[];
};

type MetricCardProps = {
    label: string;
    value: string;
    description: string;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    iconColor: string;
    iconBackground: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        maximumFractionDigits: 2,
    }).format(amount);

const statusColors: Record<TripStatus['color'], string> = {
    blue: '#4388ff',
    green: '#2fc779',
    yellow: '#f5bf33',
    red: '#f06565',
};

function MetricCard({ label, value, description, icon: Icon, iconColor, iconBackground }: MetricCardProps) {
    return (
        <section className="rounded-lg border border-[#1e293b] bg-[#0e1728] p-3.5 transition-colors hover:border-[#334155] sm:p-4">
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-slate-400">{label}</p>
                    <h2 className="mt-1 text-xl leading-none font-semibold tracking-tight text-slate-50 sm:text-2xl">{value}</h2>
                </div>
                <span className={`shrink-0 rounded-md p-2 ${iconBackground} ${iconColor}`}>
                    <Icon className="size-4" aria-hidden="true" />
                </span>
            </div>
            <p className="mt-3 truncate text-[11px] text-slate-500">{description}</p>
        </section>
    );
}

export default function Dashboard({
    totalTrips,
    upcomingTrips,
    bookedTickets,
    grossRevenue,
    completedTrips,
    activeDrivers,
    availableBuses,
    totalPassengers,
    tripStatuses,
    revenueData,
    recentBookings,
}: DashboardProps) {
    const metrics: MetricCardProps[] = [
        {
            label: 'Total Trips',
            value: totalTrips.toLocaleString(),
            description: 'All recorded trips',
            icon: BusFront,
            iconColor: 'text-blue-300',
            iconBackground: 'bg-blue-500/15',
        },
        {
            label: 'Upcoming Trips',
            value: upcomingTrips.toLocaleString(),
            description: 'Scheduled departures',
            icon: CalendarDays,
            iconColor: 'text-violet-300',
            iconBackground: 'bg-violet-500/15',
        },
        {
            label: 'Booked Tickets',
            value: bookedTickets.toLocaleString(),
            description: 'Active reservations',
            icon: Ticket,
            iconColor: 'text-amber-300',
            iconBackground: 'bg-amber-500/15',
        },
        {
            label: 'Gross Revenue',
            value: formatCurrency(grossRevenue),
            description: 'Revenue from booked tickets',
            icon: CircleDollarSign,
            iconColor: 'text-emerald-300',
            iconBackground: 'bg-emerald-500/15',
        },
        {
            label: 'Completed Trips',
            value: completedTrips.toLocaleString(),
            description: 'Successfully completed',
            icon: ChartNoAxesColumnIncreasing,
            iconColor: 'text-emerald-300',
            iconBackground: 'bg-emerald-500/15',
        },
        {
            label: 'Active Drivers',
            value: activeDrivers.toLocaleString(),
            description: 'Currently active drivers',
            icon: UserRoundCheck,
            iconColor: 'text-sky-300',
            iconBackground: 'bg-sky-500/15',
        },
        {
            label: 'Available Buses',
            value: availableBuses.toLocaleString(),
            description: 'Inspected and not assigned',
            icon: Bus,
            iconColor: 'text-purple-300',
            iconBackground: 'bg-purple-500/15',
        },
        {
            label: 'Passengers',
            value: totalPassengers.toLocaleString(),
            description: 'Unique passenger names',
            icon: UsersRound,
            iconColor: 'text-orange-300',
            iconBackground: 'bg-orange-500/15',
        },
    ];

    const maxRevenue = Math.max(...revenueData.map((point) => point.total), 0);
    const chartMax = Math.max(Math.ceil(maxRevenue / 500) * 500, 500);
    const chartPoints = revenueData.map((point, index) => ({
        ...point,
        x: 54 + (index * 520) / Math.max(revenueData.length - 1, 1),
        y: 170 - (point.total / chartMax) * 132,
    }));
    const chartGridLines = Array.from({ length: 6 }, (_, index) => ({
        y: 38 + (index * 132) / 5,
        value: Math.round(chartMax * ((5 - index) / 5)),
    }));
    const chartLine = chartPoints.map((point) => `${point.x},${point.y}`).join(' ');
    const chartArea =
        chartPoints.length > 0
            ? `M ${chartPoints[0].x},170 L ${chartPoints.map((point) => `${point.x},${point.y}`).join(' L ')} L ${chartPoints[chartPoints.length - 1].x},170 Z`
            : '';
    const weeklyRevenue = revenueData.reduce((sum, point) => sum + point.total, 0);
    const averageDailyRevenue = revenueData.length > 0 ? weeklyRevenue / revenueData.length : 0;
    const bestRevenueDay = revenueData.reduce<RevenuePoint | undefined>(
        (best, point) => (!best || point.total > best.total ? point : best),
        undefined,
    );
    const tripStatusTotal = tripStatuses.reduce((sum, status) => sum + status.count, 0);
    const donutCircumference = 2 * Math.PI * 45;
    let donutOffset = 0;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <main className="min-h-full bg-[#080e1a] p-4 text-slate-100 sm:p-5 lg:p-6">
                <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Terminal Dashboard</h1>
                        <p className="mt-1 text-xs text-slate-400 sm:text-sm">Welcome back. Here&apos;s what&apos;s happening today.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2 text-xs font-medium text-emerald-400">
                            <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                            System Online
                        </span>
                        <span className="hidden items-center gap-2 rounded-md border border-[#253147] bg-[#0e1728] px-3 py-2 text-xs text-slate-300 sm:flex">
                            <CalendarDays className="size-3.5 text-slate-400" aria-hidden="true" />
                            {new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium' }).format(new Date())}
                        </span>
                    </div>
                </header>

                <section aria-label="Terminal statistics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {metrics.map((metric) => (
                        <MetricCard key={metric.label} {...metric} />
                    ))}
                </section>

                <section className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-3">
                    <div className="rounded-lg border border-[#1e293b] bg-[#0e1728] p-4 sm:p-5 xl:col-span-2">
                        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h2 className="flex items-center gap-1.5 text-sm font-semibold">
                                    <ChartNoAxesColumnIncreasing className="size-3.5 text-blue-400" aria-hidden="true" />
                                    Revenue Analytics
                                </h2>
                                <p className="mt-1 text-[11px] text-slate-400">Weekly local revenue overview</p>
                            </div>
                            <span className="rounded-md border border-[#253147] bg-[#111d30] px-2.5 py-1 text-[11px] text-slate-300">This Week</span>
                        </div>

                        <div
                            role="img"
                            aria-label={`Revenue chart for the last seven days. Total revenue: ${formatCurrency(weeklyRevenue)}.`}
                            className="h-48 w-full sm:h-52"
                        >
                            <svg viewBox="0 0 600 205" preserveAspectRatio="none" className="size-full" aria-hidden="true">
                                <defs>
                                    <linearGradient id="revenue-fill" x1="0" x2="0" y1="0" y2="1">
                                        <stop offset="0%" stopColor="#4388ff" stopOpacity="0.28" />
                                        <stop offset="100%" stopColor="#4388ff" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                {chartGridLines.map((line) => (
                                    <g key={line.y}>
                                        <line x1="48" x2="590" y1={line.y} y2={line.y} stroke="#202b3d" strokeWidth="1" />
                                        <text x="42" y={line.y + 3} fill="#75839a" fontSize="8" textAnchor="end">
                                            {`₱${line.value.toLocaleString('en-PH')}`}
                                        </text>
                                    </g>
                                ))}
                                {chartArea && <path d={chartArea} fill="url(#revenue-fill)" />}
                                {chartPoints.length > 1 && (
                                    <polyline
                                        points={chartLine}
                                        fill="none"
                                        stroke="#4388ff"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2.5"
                                    />
                                )}
                                {chartPoints.map((point) => (
                                    <g key={point.date}>
                                        <circle cx={point.x} cy={point.y} r="3" fill="#4388ff">
                                            <title>{`${point.date}: ${formatCurrency(point.total)}`}</title>
                                        </circle>
                                        <text
                                            x={point.x}
                                            y={Math.max(point.y - 8, 25)}
                                            fill="#f1f5f9"
                                            fontSize="8"
                                            fontWeight="600"
                                            textAnchor="middle"
                                        >
                                            {`₱${Math.round(point.total).toLocaleString('en-PH')}`}
                                        </text>
                                        <text x={point.x} y="194" fill="#8a97aa" fontSize="9" textAnchor="middle">
                                            {point.date}
                                        </text>
                                    </g>
                                ))}
                            </svg>
                        </div>

                        <div className="mt-2 grid grid-cols-1 gap-2 border-t border-[#202b3d] pt-3 sm:grid-cols-3">
                            <div className="flex items-center justify-between gap-3 rounded-md border border-[#202b3d] bg-[#111d30] p-2.5">
                                <div>
                                    <p className="text-[10px] text-slate-400">Total Revenue</p>
                                    <p className="mt-1 text-sm font-semibold text-slate-100">{formatCurrency(weeklyRevenue)}</p>
                                    <p className="text-[10px] text-slate-500">This Week</p>
                                </div>
                                <span className="rounded-md bg-blue-600/25 p-2 text-blue-300">
                                    <ChartNoAxesColumnIncreasing className="size-4" aria-hidden="true" />
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3 rounded-md border border-[#202b3d] bg-[#111d30] p-2.5">
                                <div>
                                    <p className="text-[10px] text-slate-400">Average / Day</p>
                                    <p className="mt-1 text-sm font-semibold text-slate-100">{formatCurrency(averageDailyRevenue)}</p>
                                    <p className="text-[10px] text-slate-500">This Week</p>
                                </div>
                                <span className="rounded-md bg-emerald-500/15 p-2 text-emerald-300">
                                    <Activity className="size-4" aria-hidden="true" />
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3 rounded-md border border-[#202b3d] bg-[#111d30] p-2.5">
                                <div>
                                    <p className="text-[10px] text-slate-400">Best Day</p>
                                    <p className="mt-1 text-sm font-semibold text-slate-100">{bestRevenueDay?.day ?? '—'}</p>
                                    <p className="text-[10px] text-slate-500">
                                        {bestRevenueDay ? formatCurrency(bestRevenueDay.total) : 'No revenue recorded'}
                                    </p>
                                </div>
                                <span className="rounded-md bg-amber-500/20 p-2 text-amber-300">
                                    <Hourglass className="size-4" aria-hidden="true" />
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-lg border border-[#1e293b] bg-[#0e1728] p-4 sm:p-5">
                        <h2 className="text-sm font-semibold">Trip Overview</h2>
                        <p className="mt-1 text-[11px] text-slate-400">Trip status summary</p>

                        <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row xl:flex-col 2xl:flex-row">
                            <div className="relative size-36 shrink-0" role="img" aria-label="Trip count by status">
                                <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
                                    <circle cx="60" cy="60" r="45" fill="none" stroke="#1b2638" strokeWidth="14" />
                                    {tripStatuses.map((status) => {
                                        const segmentLength = tripStatusTotal > 0 ? (status.count / tripStatusTotal) * donutCircumference : 0;
                                        const segment = (
                                            <circle
                                                key={status.label}
                                                cx="60"
                                                cy="60"
                                                r="45"
                                                fill="none"
                                                stroke={statusColors[status.color]}
                                                strokeWidth="14"
                                                strokeDasharray={`${segmentLength} ${donutCircumference}`}
                                                strokeDashoffset={-donutOffset}
                                            />
                                        );
                                        donutOffset += segmentLength;

                                        return segment;
                                    })}
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-2xl font-semibold">{totalTrips}</span>
                                    <span className="text-[10px] text-slate-400">Total Trips</span>
                                </div>
                            </div>

                            <ul className="w-full space-y-2">
                                {tripStatuses.map((status) => (
                                    <li
                                        key={status.label}
                                        className="flex items-center justify-between gap-3 rounded-md bg-[#111d30] px-2.5 py-2 text-[11px]"
                                    >
                                        <span className="flex min-w-0 items-center gap-2 text-slate-300">
                                            <span
                                                className="size-2 shrink-0 rounded-sm"
                                                style={{ backgroundColor: statusColors[status.color] }}
                                                aria-hidden="true"
                                            />
                                            <span className="truncate">{status.label}</span>
                                        </span>
                                        <span className="shrink-0 text-slate-400">
                                            {status.count}
                                            <span className="ml-2 text-slate-500">{status.percentage}%</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="mt-5 overflow-hidden rounded-lg border border-[#1e293b] bg-[#0e1728]">
                    <div className="flex items-center justify-between gap-3 border-b border-[#202b3d] px-4 py-3 sm:px-5">
                        <div>
                            <h2 className="text-sm font-semibold">Recent Activity</h2>
                            <p className="mt-0.5 text-[11px] text-slate-400">Latest ticket bookings</p>
                        </div>
                        <Link
                            href="/passenger-tickets"
                            className="flex items-center gap-1 text-[11px] font-medium text-blue-400 transition hover:text-blue-300"
                        >
                            View all <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                    </div>

                    {recentBookings.length > 0 ? (
                        <ul className="grid grid-cols-1 divide-y divide-[#202b3d] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3 xl:grid-cols-5">
                            {recentBookings.map((booking) => {
                                const isBooked = booking.status === 'Booked';

                                return (
                                    <li key={booking.id} className="flex min-w-0 gap-2.5 p-3.5">
                                        <span
                                            className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md ${
                                                isBooked ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'
                                            }`}
                                        >
                                            {isBooked ? (
                                                <Ticket className="size-4" aria-hidden="true" />
                                            ) : (
                                                <Clock3 className="size-4" aria-hidden="true" />
                                            )}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-[11px] font-medium text-slate-200">
                                                {isBooked ? 'Ticket booked' : 'Booking cancelled'}
                                            </p>
                                            <p className="mt-1 truncate text-[10px] text-slate-400">{booking.passenger}</p>
                                            <p className="mt-1 truncate text-[10px] text-slate-500">{booking.route}</p>
                                            <p className="mt-2 flex items-center justify-between gap-2 text-[10px] text-slate-500">
                                                <span>{booking.created_at}</span>
                                                <span className="shrink-0 text-slate-400">{formatCurrency(booking.amount)}</span>
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <div className="px-5 py-8 text-center text-xs text-slate-500">No recent ticket activity.</div>
                    )}
                </section>

                <footer className="mt-5 text-center text-[10px] text-slate-600">Bus Terminal Management System © {new Date().getFullYear()}</footer>
            </main>
        </AppLayout>
    );
}
