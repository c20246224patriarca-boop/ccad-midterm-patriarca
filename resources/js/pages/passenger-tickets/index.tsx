import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ChevronLeft, ChevronRight, Ticket } from 'lucide-react';

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};

type PassengerTicket = {
    id: number;
    passenger_name: string;
    passenger_email: string | null;
    seat_number: number;
    status: 'booked' | 'cancelled';
    created_at: string;
    terminal_trip: {
        route_origin: string;
        route_destination: string;
        departure_time: string;
        arrival_time: string | null;
        ticket_price: string;
        bus: {
            bus_plate: string;
            bus_company: {
                company_name: string;
            };
        };
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Tickets', href: '/passenger-tickets' },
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

export default function PassengerTicketsIndex({
    tickets,
    isAdmin,
    success,
}: {
    tickets: Paginated<PassengerTicket>;
    isAdmin: boolean;
    success?: string;
}) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isAdmin ? 'Passenger Tickets' : 'My Bookings'} />
            <main className="min-h-full bg-[#080e1a] p-4 text-slate-100 sm:p-5 lg:p-6">
                <header className="mb-5">
                    <Link href="/dashboard" className="mb-4 inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-slate-200">
                        <ArrowLeft className="size-3.5" aria-hidden="true" />
                        Back to dashboard
                    </Link>
                    <div className="flex items-center gap-3">
                        <span className="rounded-lg bg-blue-500/15 p-2.5 text-blue-300">
                            <Ticket className="size-5" aria-hidden="true" />
                        </span>
                        <div>
                            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{isAdmin ? 'Passenger Tickets' : 'My Bookings'}</h1>
                            <p className="mt-1 text-xs text-slate-400">
                                {isAdmin ? 'Browse ticket reservations and passenger details.' : 'Tickets associated with your account.'}
                            </p>
                        </div>
                    </div>
                </header>

                {success && (
                    <p role="status" className="mb-4 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                        {success}
                    </p>
                )}

                <section className="overflow-hidden rounded-lg border border-[#1e293b] bg-[#0e1728]">
                    <div className="flex items-center justify-between border-b border-[#202b3d] px-4 py-3 sm:px-5">
                        <h2 className="text-sm font-semibold">{isAdmin ? 'All Tickets' : 'My Tickets'}</h2>
                        <span className="text-xs text-slate-400">{tickets.total} records</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[950px] text-left text-xs">
                            <thead className="bg-[#111d30] text-slate-400">
                                <tr>
                                    <th className="px-4 py-3 font-medium">Ticket</th>
                                    <th className="px-4 py-3 font-medium">Passenger</th>
                                    <th className="px-4 py-3 font-medium">Route</th>
                                    <th className="px-4 py-3 font-medium">Bus</th>
                                    <th className="px-4 py-3 font-medium">Seat</th>
                                    <th className="px-4 py-3 font-medium">Fare</th>
                                    <th className="px-4 py-3 font-medium">Status</th>
                                    <th className="px-4 py-3 font-medium">Departure</th>
                                    <th className="px-4 py-3 font-medium">Arrival</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#202b3d]">
                                {tickets.data.length > 0 ? (
                                    tickets.data.map((ticket) => (
                                        <tr key={ticket.id} className="transition hover:bg-[#111d30]">
                                            <td className="px-4 py-3 text-slate-300">#{ticket.id}</td>
                                            <td className="px-4 py-3">
                                                <p className="font-medium text-slate-200">{ticket.passenger_name}</p>
                                                <p className="mt-0.5 text-[10px] text-slate-500">{ticket.passenger_email ?? 'No email'}</p>
                                            </td>
                                            <td className="px-4 py-3 text-slate-300">
                                                {ticket.terminal_trip.route_origin} <span className="text-slate-500">to</span>{' '}
                                                {ticket.terminal_trip.route_destination}
                                            </td>
                                            <td className="px-4 py-3">
                                                <p className="text-slate-200">{ticket.terminal_trip.bus.bus_plate}</p>
                                                <p className="mt-0.5 text-[10px] text-slate-500">
                                                    {ticket.terminal_trip.bus.bus_company.company_name}
                                                </p>
                                            </td>
                                            <td className="px-4 py-3 text-slate-300">{ticket.seat_number}</td>
                                            <td className="px-4 py-3 text-slate-300">{formatCurrency(Number(ticket.terminal_trip.ticket_price))}</td>
                                            <td className="px-4 py-3">
                                                <span
                                                    className={`rounded-full px-2 py-1 text-[10px] font-medium ${
                                                        ticket.status === 'booked'
                                                            ? 'bg-emerald-500/15 text-emerald-300'
                                                            : 'bg-amber-500/15 text-amber-300'
                                                    }`}
                                                >
                                                    {ticket.status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-slate-400">
                                                {formatDate(ticket.terminal_trip.departure_time)}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-slate-400">
                                                {ticket.terminal_trip.arrival_time ? formatDate(ticket.terminal_trip.arrival_time) : 'Not set'}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={9} className="px-4 py-10 text-center text-slate-500">
                                            No tickets have been recorded yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#202b3d] px-4 py-3 text-xs sm:px-5">
                        <span className="text-slate-400">
                            Page {tickets.current_page} of {tickets.last_page}
                        </span>
                        <div className="flex gap-2">
                            {tickets.prev_page_url ? (
                                <Link
                                    href={tickets.prev_page_url}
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
                            {tickets.next_page_url ? (
                                <Link
                                    href={tickets.next_page_url}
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
