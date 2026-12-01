import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { ArrowUpRight, CalendarDays, Ticket } from 'lucide-react';

type CustomerTicket = {
    id: number;
    passenger_name: string;
    seat_number: number;
    status: 'booked' | 'cancelled';
    terminal_trip: {
        route_origin: string;
        route_destination: string;
        departure_time: string;
        ticket_price: string;
        bus: {
            bus_plate: string;
            bus_company: {
                company_name: string;
            };
        };
    };
};

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
};

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Dashboard', href: '/customer/dashboard' }];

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

export default function CustomerDashboard({
    bookedTickets,
    upcomingTickets,
    tickets,
}: {
    bookedTickets: number;
    upcomingTickets: number;
    tickets: Paginated<CustomerTicket>;
}) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Dashboard" />
            <main className="min-h-full bg-[#080d18] px-3 pt-4 pb-6 text-slate-100 sm:px-5 lg:px-6">
                <header className="mb-6">
                    <h1 className="text-[28px] leading-tight font-bold tracking-tight text-[#e6edf7]">My Dashboard</h1>
                    <p className="mt-1 text-[15px] text-[#8e9daf]">Your ticket bookings and upcoming trips.</p>
                </header>

                <section aria-label="My booking summary" className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-h-[134px] rounded-lg border border-[#1b2a43] bg-[#0e1a2e] px-4 py-4">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-[13px] font-medium text-[#91a0b8]">Booked Tickets</p>
                                <p className="mt-2 text-[29px] leading-none font-bold text-[#dde7f5]">{bookedTickets}</p>
                            </div>
                            <span className="mt-[-24px] text-[#62a7ff]" aria-hidden="true">
                                <Ticket className="size-[21px]" />
                            </span>
                        </div>
                        <p className="mt-5 text-[12px] text-[#586985]">Your active reservations</p>
                    </div>
                    <div className="min-h-[134px] rounded-lg border border-[#1b2a43] bg-[#0e1a2e] px-4 py-4">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-[13px] font-medium text-[#91a0b8]">Upcoming Trips</p>
                                <p className="mt-2 text-[29px] leading-none font-bold text-[#dde7f5]">{upcomingTickets}</p>
                            </div>
                            <span className="mt-[-24px] text-[#b5c0d2]" aria-hidden="true">
                                <CalendarDays className="size-[21px]" />
                            </span>
                        </div>
                        <p className="mt-5 text-[12px] text-[#586985]">Booked departures still to come</p>
                    </div>
                </section>

                <section className="overflow-hidden rounded-lg border border-[#1b2a43] bg-[#0e1a2e]">
                    <div className="flex items-center justify-between border-b border-[#1b2a43] px-4 py-4 sm:px-5">
                        <div>
                            <h2 className="text-[14px] font-semibold text-[#dbe5f3]">My Bookings</h2>
                            <p className="mt-1 text-[12px] text-[#91a0b8]">Only bookings associated with your account are shown.</p>
                        </div>
                        <Link
                            href="/passenger-tickets"
                            className="flex items-center gap-1 text-[12px] font-medium text-[#69a9ff] transition hover:text-[#91c2ff]"
                        >
                            View all <ArrowUpRight className="size-3" aria-hidden="true" />
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px] text-left text-xs">
                            <thead className="bg-[#111d31] text-[#91a0b8]">
                                <tr>
                                    <th className="px-4 py-3 font-medium">Ticket</th>
                                    <th className="px-4 py-3 font-medium">Route</th>
                                    <th className="px-4 py-3 font-medium">Departure</th>
                                    <th className="px-4 py-3 font-medium">Bus</th>
                                    <th className="px-4 py-3 font-medium">Seat</th>
                                    <th className="px-4 py-3 font-medium">Fare</th>
                                    <th className="px-4 py-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#202b3d]">
                                {tickets.data.length > 0 ? (
                                    tickets.data.map((ticket) => (
                                        <tr key={ticket.id} className="transition hover:bg-[#111d30]">
                                            <td className="px-4 py-3 text-slate-300">#{ticket.id}</td>
                                            <td className="px-4 py-3 font-medium text-slate-200">
                                                {ticket.terminal_trip.route_origin} <span className="text-slate-500">to</span>{' '}
                                                {ticket.terminal_trip.route_destination}
                                            </td>
                                            <td className="px-4 py-3 whitespace-nowrap text-slate-400">
                                                {formatDate(ticket.terminal_trip.departure_time)}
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
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-4 py-10 text-center text-slate-500">
                                            No bookings are linked to your account yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}
