import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, BusFront, ChevronLeft, ChevronRight } from 'lucide-react';

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};

type TerminalTrip = {
    id: number;
    route_origin: string;
    route_destination: string;
    departure_time: string;
    ticket_price: string;
    trip_status: 'scheduled' | 'departed' | 'completed' | 'cancelled';
    booked_seats: number;
    bus: {
        bus_plate: string;
        total_seats: number;
        bus_company: {
            company_name: string;
        };
    };
    driver: {
        driver_name: string;
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Trips', href: '/terminal-trips' },
];

const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
        maximumFractionDigits: 2,
    }).format(amount);

const formatDate = (date: string) =>
    new Intl.DateTimeFormat('en-PH', {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(date));

const statusClasses: Record<TerminalTrip['trip_status'], string> = {
    scheduled: 'bg-blue-500/15 text-blue-300',
    departed: 'bg-amber-500/15 text-amber-300',
    completed: 'bg-emerald-500/15 text-emerald-300',
    cancelled: 'bg-red-500/15 text-red-300',
};

export default function TerminalTripsIndex({ trips }: { trips: Paginated<TerminalTrip> }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Terminal Trips" />
            <main className="min-h-full bg-[#080e1a] p-4 text-slate-100 sm:p-5 lg:p-6">
                <header className="mb-5">
                    <Link href="/dashboard" className="mb-4 inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-slate-200">
                        <ArrowLeft className="size-3.5" aria-hidden="true" />
                        Back to dashboard
                    </Link>
                    <div className="flex items-center gap-3">
                        <span className="rounded-lg bg-blue-500/15 p-2.5 text-blue-300">
                            <BusFront className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Terminal Trips</h1>
                            <p className="mt-1 text-xs text-slate-400">Review routes, schedules, buses, and trip status.</p>
                        </div>
                    </div>
                </header>

                <section className="overflow-hidden rounded-lg border border-[#1e293b] bg-[#0e1728]">
                    <div className="flex items-center justify-between border-b border-[#202b3d] px-4 py-3 sm:px-5">
                        <h2 className="text-sm font-semibold">All Trips</h2>
                        <span className="text-xs text-slate-400">{trips.total} records</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left text-xs">
                            <thead className="bg-[#111d30] text-slate-400">
                                <tr>
                                    <th className="px-4 py-3 font-medium">Trip</th>
                                    <th className="px-4 py-3 font-medium">Route</th>
                                    <th className="px-4 py-3 font-medium">Departure</th>
                                    <th className="px-4 py-3 font-medium">Bus</th>
                                    <th className="px-4 py-3 font-medium">Driver</th>
                                    <th className="px-4 py-3 font-medium">Seats</th>
                                    <th className="px-4 py-3 font-medium">Fare</th>
                                    <th className="px-4 py-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#202b3d]">
                                {trips.data.length > 0 ? (
                                    trips.data.map((trip) => (
                                        <tr key={trip.id} className="transition hover:bg-[#111d30]">
                                            <td className="px-4 py-3 text-slate-300">#{trip.id}</td>
                                            <td className="px-4 py-3 font-medium text-slate-200">
                                                {trip.route_origin} <span className="text-slate-500">to</span> {trip.route_destination}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-slate-400">{formatDate(trip.departure_time)}</td>
                                            <td className="px-4 py-3">
                                                <p className="text-slate-200">{trip.bus.bus_plate}</p>
                                                <p className="mt-0.5 text-[10px] text-slate-500">{trip.bus.bus_company.company_name}</p>
                                            </td>
                                            <td className="px-4 py-3 text-slate-300">{trip.driver.driver_name}</td>
                                            <td className="px-4 py-3 text-slate-300">
                                                {trip.booked_seats} / {trip.bus.total_seats}
                                            </td>
                                            <td className="px-4 py-3 text-slate-300">{formatCurrency(Number(trip.ticket_price))}</td>
                                            <td className="px-4 py-3">
                                                <span className={`rounded-full px-2 py-1 text-[10px] font-medium ${statusClasses[trip.trip_status]}`}>
                                                    {trip.trip_status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                                            No trips have been scheduled yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#202b3d] px-4 py-3 text-xs sm:px-5">
                        <span className="text-slate-400">
                            Page {trips.current_page} of {trips.last_page}
                        </span>
                        <div className="flex gap-2">
                            {trips.prev_page_url ? (
                                <Link
                                    href={trips.prev_page_url}
                                    className="inline-flex items-center gap-1 rounded-md border border-[#253147] px-2.5 py-1.5 text-slate-300 hover:bg-[#172338]"
                                >
                                    <ChevronLeft className="size-3.5" aria-hidden="true" />
                                    Previous
                                </Link>
                            ) : (
                                <span className="inline-flex items-center gap-1 rounded-md border border-[#202b3d] px-2.5 py-1.5 text-slate-600">
                                    <ChevronLeft className="size-3.5" aria-hidden="true" />
                                    Previous
                                </span>
                            )}
                            {trips.next_page_url ? (
                                <Link
                                    href={trips.next_page_url}
                                    className="inline-flex items-center gap-1 rounded-md border border-[#253147] px-2.5 py-1.5 text-slate-300 hover:bg-[#172338]"
                                >
                                    Next
                                    <ChevronRight className="size-3.5" aria-hidden="true" />
                                </Link>
                            ) : (
                                <span className="inline-flex items-center gap-1 rounded-md border border-[#202b3d] px-2.5 py-1.5 text-slate-600">
                                    Next
                                    <ChevronRight className="size-3.5" aria-hidden="true" />
                                </span>
                            )}
                        </div>
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}
