import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowUpRight, BusFront, CalendarDays, Headset, Send, Ticket } from 'lucide-react';
import type { FormEvent } from 'react';

type CustomerTicket = {
    id: number;
    passenger_name: string;
    seat_number: number;
    status: 'booked' | 'cancelled';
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
    ticketFeeTotal,
    upcomingTickets,
    tickets,
    serviceRequestSuccess,
}: {
    bookedTickets: number;
    ticketFeeTotal: number;
    upcomingTickets: number;
    tickets: Paginated<CustomerTicket>;
    serviceRequestSuccess?: string;
}) {
    const supportForm = useForm({ subject: '', message: '' });

    function submitSupportRequest(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        supportForm.post('/customer-service-requests', {
            preserveScroll: true,
            onSuccess: () => supportForm.reset(),
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="My Dashboard" />
            <main className="min-h-full bg-[#080d18] px-3 pt-4 pb-6 text-slate-100 sm:px-5 lg:px-6">
                <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-[28px] leading-tight font-bold tracking-tight text-[#e6edf7]">My Dashboard</h1>
                        <p className="mt-1 text-[15px] text-[#8e9daf]">Your ticket bookings and upcoming trips.</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link
                            href="/bus-booking"
                            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-500"
                        >
                            <BusFront className="size-4" aria-hidden="true" />
                            Book a Bus
                        </Link>
                        <Link
                            href="/passenger-tickets"
                            className="inline-flex items-center gap-2 rounded-md border border-[#253147] bg-[#0e1a2e] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-[#172338]"
                        >
                            <Ticket className="size-4 text-blue-300" aria-hidden="true" />
                            My Tickets
                        </Link>
                    </div>
                </header>

                <section aria-label="My booking summary" className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
                    <div className="min-h-[134px] rounded-lg border border-[#1b2a43] bg-[#0e1a2e] px-4 py-4">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-[13px] font-medium text-[#91a0b8]">Ticket Fees</p>
                                <p className="mt-2 text-[29px] leading-none font-bold text-[#dde7f5]">{formatCurrency(ticketFeeTotal)}</p>
                            </div>
                            <span className="mt-[-24px] text-emerald-300" aria-hidden="true">
                                <Ticket className="size-[21px]" />
                            </span>
                        </div>
                        <p className="mt-5 text-[12px] text-[#586985]">Total for your booked tickets</p>
                    </div>
                </section>

                <section aria-label="Customer service" className="mb-6 rounded-lg border border-[#1b2a43] bg-[#0e1a2e] p-4 sm:p-5">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="rounded-md bg-violet-500/15 p-2 text-violet-300">
                            <Headset className="size-4" aria-hidden="true" />
                        </span>
                        <div>
                            <h2 className="text-sm font-semibold text-[#dbe5f3]">Customer Service</h2>
                            <p className="mt-0.5 text-xs text-[#91a0b8]">Send a question about a ticket, fare, or bus arrival.</p>
                        </div>
                    </div>
                    {serviceRequestSuccess && (
                        <p role="status" className="mb-4 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                            {serviceRequestSuccess}
                        </p>
                    )}
                    <form onSubmit={submitSupportRequest} className="grid gap-3 md:grid-cols-[minmax(0,1fr)_2fr_auto] md:items-end">
                        <div>
                            <label htmlFor="support-subject" className="mb-1.5 block text-xs font-medium text-slate-300">Subject</label>
                            <input
                                id="support-subject"
                                value={supportForm.data.subject}
                                onChange={(event) => supportForm.setData('subject', event.target.value)}
                                maxLength={150}
                                required
                                className="h-10 w-full rounded-md border border-[#253147] bg-[#111d30] px-3 text-sm text-slate-100 outline-none focus:border-blue-500"
                                aria-invalid={Boolean(supportForm.errors.subject)}
                            />
                            {supportForm.errors.subject && <p className="mt-1 text-xs text-red-300">{supportForm.errors.subject}</p>}
                        </div>
                        <div>
                            <label htmlFor="support-message" className="mb-1.5 block text-xs font-medium text-slate-300">How can we help?</label>
                            <textarea
                                id="support-message"
                                value={supportForm.data.message}
                                onChange={(event) => supportForm.setData('message', event.target.value)}
                                maxLength={5000}
                                required
                                rows={1}
                                className="min-h-10 w-full resize-y rounded-md border border-[#253147] bg-[#111d30] px-3 py-2 text-sm text-slate-100 outline-none focus:border-blue-500"
                                aria-invalid={Boolean(supportForm.errors.message)}
                            />
                            {supportForm.errors.message && <p className="mt-1 text-xs text-red-300">{supportForm.errors.message}</p>}
                        </div>
                        <button
                            type="submit"
                            disabled={supportForm.processing}
                            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-blue-600 px-4 text-xs font-medium text-white transition hover:bg-blue-500 disabled:opacity-50"
                        >
                            <Send className="size-3.5" aria-hidden="true" />
                            {supportForm.processing ? 'Sending…' : 'Send request'}
                        </button>
                    </form>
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
                        <table className="w-full min-w-[820px] text-left text-xs">
                            <thead className="bg-[#111d31] text-[#91a0b8]">
                                <tr>
                                    <th className="px-4 py-3 font-medium">Ticket</th>
                                    <th className="px-4 py-3 font-medium">Route</th>
                                    <th className="px-4 py-3 font-medium">Departure</th>
                                    <th className="px-4 py-3 font-medium">Arrival</th>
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
                                            <td className="px-4 py-3 whitespace-nowrap text-slate-400">
                                                {ticket.terminal_trip.arrival_time ? formatDate(ticket.terminal_trip.arrival_time) : 'Not set'}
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
                                        <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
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
