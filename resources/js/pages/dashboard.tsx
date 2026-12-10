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
    CreditCard,
    Headset,
    Hourglass,
    MapPin,
    Ticket,
    TicketCheck,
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
    todayRevenue: number;
    completedTrips: number;
    inspectedBuses: number;
    activeDrivers: number;
    availableBuses: number;
    totalPassengers: number;
    tripStatuses: TripStatus[];
    revenueData: RevenuePoint[];
    departures: {
        id: number;
        route_origin: string;
        route_destination: string;
        departure_date: string;
        departure_time: string;
        status: string;
        bus_plate: string;
        company_name: string;
        driver_name: string;
        booked_seats: number;
        total_seats: number;
    }[];
    recentBookings: {
        id: number;
        amount: number;
        passenger: string;
        route: string;
        status: string;
        created_at: string;
    }[];
    customers: {
        id: number;
        name: string;
        email: string;
        ticket_count: number;
        joined_at: string;
    }[];
    passengerTickets: {
        id: number;
        passenger: string;
        email: string | null;
        seat_number: number;
        route: string;
        fare: number;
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
        <section className="group rounded-xl border border-[#25334a] bg-gradient-to-br from-[#111d30] to-[#0c1524] p-4 shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-0.5 hover:border-[#3b506f] hover:shadow-xl hover:shadow-black/20">
            <div className="flex min-w-0 items-center gap-2.5">
                <span className={`shrink-0 rounded-lg p-2.5 transition-transform duration-200 group-hover:scale-105 ${iconBackground} ${iconColor}`}>
                    <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-slate-400">{label}</p>
                    <h2 className="mt-1 truncate text-lg leading-none font-semibold tracking-tight text-slate-50 sm:text-xl">{value}</h2>
                </div>
            </div>
            <p className="mt-3 truncate border-t border-white/5 pt-2 text-[10px] text-slate-500">{description}</p>
        </section>
    );
}

export default function Dashboard({
    totalTrips,
    bookedTickets,
    todayRevenue,
    inspectedBuses,
    availableBuses,
    totalPassengers,
    tripStatuses,
    revenueData,
    departures,
    recentBookings,
    customers,
    passengerTickets,
}: DashboardProps) {
    const metrics: MetricCardProps[] = [
        {
            label: 'Total Tickets',
            value: bookedTickets.toLocaleString(),
            description: '+12% this month',
            icon: Ticket,
            iconColor: 'text-blue-300',
            iconBackground: 'bg-blue-500/15',
        },
        {
            label: 'Passengers',
            value: totalPassengers.toLocaleString(),
            description: 'Registered',
            icon: UsersRound,
            iconColor: 'text-sky-300',
            iconBackground: 'bg-sky-500/15',
        },
        {
            label: 'Available Buses',
            value: availableBuses.toLocaleString(),
            description: `${inspectedBuses} operational`,
            icon: Bus,
            iconColor: 'text-purple-300',
            iconBackground: 'bg-purple-500/15',
        },
        {
            label: 'Total Revenue',
            value: formatCurrency(todayRevenue).replace('PHP', '₱'),
            description: "Today's sales",
            icon: CircleDollarSign,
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
            <main className="min-h-full bg-[radial-gradient(ellipse_at_top,_#14223a_0%,_#080e1a_42%,_#080e1a_100%)] p-4 text-slate-100 sm:p-6 lg:p-8">
                <header className="relative mb-5 overflow-hidden rounded-2xl border border-[#293952] bg-gradient-to-r from-[#12213a] via-[#101b2d] to-[#111827] px-4 py-5 shadow-xl shadow-black/20 sm:px-6 sm:py-6">
                    <div className="pointer-events-none absolute -top-20 right-20 size-48 rounded-full bg-blue-500/10 blur-3xl" aria-hidden="true" />
                    <div className="relative flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <span className="hidden rounded-xl border border-blue-400/20 bg-blue-500/10 p-3 text-blue-300 sm:block">
                                <BusFront className="size-6" aria-hidden="true" />
                            </span>
                            <div>
                                <p className="mb-1 text-[10px] font-semibold tracking-[0.18em] text-blue-300/80 uppercase">BUS TERMINAL</p>
                                <p className="text-xs font-medium text-slate-400">Admin Panel</p>
                                <h1 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">Dashboard Overview</h1>
                                <p className="mt-1 text-xs text-slate-400 sm:text-sm">Welcome back, Administrator!</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-3 py-1.5 text-[11px] font-medium text-emerald-300">
                                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" aria-hidden="true" />
                                System Online
                            </span>
                            <span className="hidden items-center gap-2 rounded-lg border border-white/10 bg-black/10 px-3 py-2 text-xs text-slate-300 sm:flex">
                                <CalendarDays className="size-3.5 text-blue-300" aria-hidden="true" />
                                Terminal Operations •{' '}
                                {new Intl.DateTimeFormat('en-PH', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date())}
                            </span>
                        </div>
                    </div>
                </header>

                <section aria-label="Terminal statistics" className="mb-5 grid grid-cols-1 gap-3 min-[440px]:grid-cols-2 xl:grid-cols-4">
                    {metrics.map((metric) => (
                        <MetricCard key={metric.label} {...metric} />
                    ))}
                </section>

                <section className="mb-5">
                    <h2 className="mb-3 text-sm font-semibold text-slate-200">Terminal Management</h2>
                    <div aria-label="Management shortcuts" className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {[
                            {
                                title: 'Ticket Booking',
                                description: 'Manage reservations',
                                icon: TicketCheck,
                                color: 'text-blue-400',
                                href: '/passenger-tickets/create',
                            },
                            {
                                title: 'Passengers',
                                description: 'Passenger records',
                                icon: UsersRound,
                                color: 'text-blue-400',
                                href: '/passenger-tickets',
                            },
                            {
                                title: 'Bus Management',
                                description: 'Manage bus units',
                                icon: Bus,
                                color: 'text-emerald-400',
                                href: '/buses',
                            },
                            {
                                title: 'Routes',
                                description: 'Destinations and fares',
                                icon: CalendarDays,
                                color: 'text-yellow-400',
                                href: '/terminal-trips',
                            },
                            {
                                title: 'Schedules',
                                description: 'Departure times',
                                icon: Clock3,
                                color: 'text-blue-400',
                                href: '/terminal-trips',
                            },
                            {
                                title: 'Drivers',
                                description: 'Driver information',
                                icon: UsersRound,
                                color: 'text-blue-400',
                                href: '/drivers',
                            },
                            {
                                title: 'Payments',
                                description: 'Payment transactions',
                                icon: CreditCard,
                                color: 'text-cyan-400',
                                href: '/dashboard#revenue-analytics',
                            },
                            {
                                title: 'Reports',
                                description: 'Sales and analytics',
                                icon: ChartNoAxesColumnIncreasing,
                                color: 'text-orange-400',
                                href: '/dashboard#revenue-analytics',
                            },
                            {
                                title: 'Customer Service',
                                description: 'Support requests',
                                icon: Headset,
                                color: 'text-violet-400',
                                href: '/customer-service-requests',
                            },
                            {
                                title: 'Bus Booking',
                                description: 'Create reservations',
                                icon: BusFront,
                                color: 'text-blue-400',
                                href: '/bus-booking',
                            },
                            {
                                title: 'Passenger Tickets',
                                description: 'Ticket records',
                                icon: Ticket,
                                color: 'text-amber-400',
                                href: '/passenger-tickets',
                            },
                            {
                                title: 'Terminal Trips',
                                description: 'Trip operations',
                                icon: MapPin,
                                color: 'text-emerald-400',
                                href: '/terminal-trips',
                            },
                        ].map((item) => (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="group min-h-[82px] rounded-md border border-[#25334a] bg-[#0d1728] px-4 py-3 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-400/40 hover:bg-[#111d30]"
                            >
                                <item.icon className={`size-5 ${item.color}`} aria-hidden="true" />
                                <h2 className="mt-2 text-sm font-semibold text-white transition group-hover:text-blue-200">{item.title}</h2>
                                <p className="mt-1 text-xs text-slate-300">{item.description}</p>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
                    <div
                        id="revenue-analytics"
                        className="rounded-xl border border-[#25334a] bg-gradient-to-br from-[#101b2d] to-[#0c1524] p-4 shadow-lg shadow-black/10 sm:p-5 xl:col-span-2"
                    >
                        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h2 className="flex items-center gap-1.5 text-sm font-semibold">
                                    <ChartNoAxesColumnIncreasing className="size-3.5 text-blue-400" aria-hidden="true" />
                                    Revenue Analytics
                                </h2>
                                <p className="mt-1 text-[11px] text-slate-400">Weekly local revenue overview</p>
                            </div>
                            <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-[10px] font-medium text-blue-200">
                                Last 7 days
                            </span>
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
                            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#25334a] bg-[#111d30]/80 p-3">
                                <div>
                                    <p className="text-[10px] text-slate-400">Total Revenue</p>
                                    <p className="mt-1 text-sm font-semibold text-slate-100">{formatCurrency(weeklyRevenue)}</p>
                                    <p className="text-[10px] text-slate-500">This Week</p>
                                </div>
                                <span className="rounded-md bg-blue-600/25 p-2 text-blue-300">
                                    <ChartNoAxesColumnIncreasing className="size-4" aria-hidden="true" />
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#25334a] bg-[#111d30]/80 p-3">
                                <div>
                                    <p className="text-[10px] text-slate-400">Average / Day</p>
                                    <p className="mt-1 text-sm font-semibold text-slate-100">{formatCurrency(averageDailyRevenue)}</p>
                                    <p className="text-[10px] text-slate-500">This Week</p>
                                </div>
                                <span className="rounded-md bg-emerald-500/15 p-2 text-emerald-300">
                                    <Activity className="size-4" aria-hidden="true" />
                                </span>
                            </div>
                            <div className="flex items-center justify-between gap-3 rounded-lg border border-[#25334a] bg-[#111d30]/80 p-3">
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

                    <div
                        id="trip-overview"
                        className="rounded-xl border border-[#25334a] bg-gradient-to-br from-[#101b2d] to-[#0c1524] p-4 shadow-lg shadow-black/10 sm:p-5"
                    >
                        <h2 className="text-sm font-semibold tracking-wide">Trip Overview</h2>
                        <p className="mt-1 text-[11px] text-slate-400">Trip status summary</p>

                        <div className="mt-5 flex flex-col items-center gap-5 2xl:flex-row">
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
                                        className="flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-[#111d30]/80 px-3 py-2.5 text-[11px]"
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

                <section className="mt-6 overflow-hidden rounded-xl border border-[#25334a] bg-gradient-to-br from-[#101b2d] to-[#0c1524] shadow-lg shadow-black/10">
                    <div className="flex items-center justify-between gap-3 border-b border-[#25334a] px-4 py-4 sm:px-5">
                        <div>
                            <h2 className="text-sm font-semibold">Upcoming Bus Departures</h2>
                            <p className="mt-0.5 text-[11px] text-slate-400">Scheduled trips and boarding updates</p>
                        </div>
                        <Link
                            href="/terminal-trips"
                            className="flex items-center gap-1 text-[11px] font-medium text-blue-400 transition hover:text-blue-300"
                        >
                            View all <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </Link>
                    </div>

                    {departures.length > 0 ? (
                        <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
                            {departures.slice(0, 3).map((departure, index) => (
                                <article
                                    key={departure.id}
                                    className="flex items-center justify-between gap-3 rounded-lg border border-[#25334a] bg-[#111d30]/80 p-4"
                                >
                                    <div className="min-w-0">
                                        <p className="flex items-center gap-1.5 truncate text-xs font-semibold text-slate-100">
                                            <MapPin className="size-3.5 shrink-0 text-blue-400" aria-hidden="true" />
                                            {departure.route_origin} <span className="text-slate-500">→</span> {departure.route_destination}
                                        </p>
                                        <p className="mt-3 text-sm font-semibold text-slate-200">{departure.departure_time}</p>
                                        <p className="mt-1 truncate text-[10px] text-slate-500">
                                            {departure.bus_plate} · {departure.driver_name}
                                        </p>
                                    </div>
                                    <span
                                        className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ${
                                            index === 0 ? 'bg-blue-500/15 text-blue-300' : 'bg-amber-500/15 text-amber-300'
                                        }`}
                                    >
                                        {index === 0 ? 'Boarding' : 'Scheduled'}
                                    </span>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="px-5 py-8 text-center text-xs text-slate-500">No upcoming departures.</div>
                    )}
                </section>

                <section className="mt-6 overflow-hidden rounded-xl border border-[#25334a] bg-gradient-to-br from-[#101b2d] to-[#0c1524] shadow-lg shadow-black/10">
                    <div className="flex items-center justify-between gap-3 border-b border-[#25334a] px-4 py-4 sm:px-5">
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
                        <ul className="grid grid-cols-1 divide-y divide-[#202b3d] sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-3 2xl:grid-cols-5">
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

                <section aria-label="Customer and passenger ticket records" className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
                    <div className="overflow-hidden rounded-xl border border-[#25334a] bg-gradient-to-br from-[#101b2d] to-[#0c1524] shadow-lg shadow-black/10">
                        <div className="flex items-center justify-between border-b border-[#25334a] px-4 py-4 sm:px-5">
                            <div>
                                <h2 className="text-sm font-semibold">Customers</h2>
                                <p className="mt-0.5 text-[11px] text-slate-400">Recently registered accounts</p>
                            </div>
                            <span className="rounded-lg bg-sky-400/10 p-2 text-sky-300">
                                <UsersRound className="size-4" aria-hidden="true" />
                            </span>
                        </div>
                        {customers.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[440px] text-left text-xs">
                                    <thead className="bg-[#111d31] text-[10px] tracking-wide text-slate-500 uppercase">
                                        <tr>
                                            <th className="px-4 py-3 font-medium sm:px-5">Customer</th>
                                            <th className="px-4 py-3 font-medium">Tickets</th>
                                            <th className="px-4 py-3 font-medium">Account Status</th>
                                            <th className="px-4 py-3 text-right font-medium sm:px-5">Joined</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#202b3d]">
                                        {customers.map((customer) => (
                                            <tr key={customer.id} className="transition hover:bg-[#111d30]">
                                                <td className="px-4 py-3 sm:px-5">
                                                    <p className="truncate font-medium text-slate-200">{customer.name}</p>
                                                    <p className="mt-1 truncate text-[10px] text-slate-500">{customer.email}</p>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="rounded-md border border-blue-400/15 bg-blue-500/10 px-2 py-1 text-[10px] font-medium text-blue-300">
                                                        {customer.ticket_count} {customer.ticket_count === 1 ? 'ticket' : 'tickets'}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-300">
                                                        <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                                                        Active
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-right text-[10px] text-slate-400 sm:px-5">{customer.joined_at}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="px-5 py-8 text-center text-xs text-slate-500">No customer accounts yet.</div>
                        )}
                    </div>

                    <div className="overflow-hidden rounded-xl border border-[#25334a] bg-gradient-to-br from-[#101b2d] to-[#0c1524] shadow-lg shadow-black/10">
                        <div className="flex items-center justify-between border-b border-[#25334a] px-4 py-4 sm:px-5">
                            <div>
                                <h2 className="text-sm font-semibold">Passenger Tickets</h2>
                                <p className="mt-0.5 text-[11px] text-slate-400">Latest ticket reservations</p>
                            </div>
                            <Link
                                href="/passenger-tickets"
                                className="flex items-center gap-1 text-[11px] font-medium text-blue-400 transition hover:text-blue-300"
                            >
                                View all <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            </Link>
                        </div>
                        {passengerTickets.length > 0 ? (
                            <ul className="divide-y divide-[#202b3d]">
                                {passengerTickets.map((ticket) => (
                                    <li key={ticket.id} className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
                                        <div className="flex min-w-0 items-center gap-2.5">
                                            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-blue-500/15 text-blue-300">
                                                <Ticket className="size-4" aria-hidden="true" />
                                            </span>
                                            <div className="min-w-0">
                                                <p className="truncate text-xs font-medium text-slate-200">
                                                    #{ticket.id} · {ticket.passenger}
                                                </p>
                                                <p className="mt-1 truncate text-[10px] text-slate-500">{ticket.route}</p>
                                                <p className="mt-1 text-[10px] text-slate-500">
                                                    Seat {ticket.seat_number} · {ticket.created_at}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="shrink-0 text-right">
                                            <p className="text-xs font-medium text-slate-200">{formatCurrency(ticket.fare)}</p>
                                            <span
                                                className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${
                                                    ticket.status === 'Booked'
                                                        ? 'bg-emerald-500/15 text-emerald-300'
                                                        : 'bg-amber-500/15 text-amber-300'
                                                }`}
                                            >
                                                {ticket.status}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="px-5 py-8 text-center text-xs text-slate-500">No passenger tickets yet.</div>
                        )}
                    </div>
                </section>

                <footer className="mt-5 text-center text-[10px] text-slate-600">Bus Terminal Management System © {new Date().getFullYear()}</footer>
            </main>
        </AppLayout>
    );
}
