import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, BusFront, CalendarDays, Ticket } from 'lucide-react';
import type { FormEvent } from 'react';

type Trip = {
    id: number;
    route_origin: string;
    route_destination: string;
    departure_time: string;
    arrival_time: string | null;
    ticket_price: string;
    booked_tickets_count: number;
    available_seats: number[];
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

type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Bus Booking', href: '/bus-booking' },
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

function TripCard({ trip }: { trip: Trip }) {
    const form = useForm({
        terminal_trip_id: trip.id,
        seat_number: trip.available_seats[0] ?? 1,
    });
    const remainingSeats = trip.available_seats.length;
    const isFull = remainingSeats === 0;

    function bookTicket(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/bus-booking');
    }

    return (
        <article className="flex flex-col rounded-lg border border-[#1e293b] bg-[#0e1728] p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
                <span className="rounded-lg bg-blue-500/15 p-2.5 text-blue-300">
                    <BusFront className="size-5" aria-hidden="true" />
                </span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${isFull ? 'bg-red-500/15 text-red-300' : 'bg-emerald-500/15 text-emerald-300'}`}>
                    {isFull ? 'Full' : `${remainingSeats} seats left`}
                </span>
            </div>

            <h2 className="mt-4 text-base font-semibold text-slate-100">
                {trip.route_origin} <span className="text-slate-500">to</span> {trip.route_destination}
            </h2>
            <p className="mt-1 text-xs text-slate-400">{trip.bus.bus_company.company_name} · {trip.bus.bus_plate}</p>

            <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-[#202b3d] py-3 text-xs">
                <div>
                    <dt className="flex items-center gap-1.5 text-slate-500">
                        <CalendarDays className="size-3.5" aria-hidden="true" /> Departure
                    </dt>
                    <dd className="mt-1 text-slate-200">{formatDate(trip.departure_time)}</dd>
                </div>
                <div>
                    <dt className="text-slate-500">Fare per ticket</dt>
                    <dd className="mt-1 font-semibold text-slate-100">{formatCurrency(Number(trip.ticket_price))}</dd>
                </div>
                <div>
                    <dt className="text-slate-500">Expected arrival</dt>
                    <dd className="mt-1 text-slate-200">{trip.arrival_time ? formatDate(trip.arrival_time) : 'Not set'}</dd>
                </div>
                <div>
                    <dt className="text-slate-500">Driver</dt>
                    <dd className="mt-1 text-slate-200">{trip.driver.driver_name}</dd>
                </div>
                <div>
                    <dt className="text-slate-500">Seats</dt>
                    <dd className="mt-1 text-slate-200">{trip.booked_tickets_count} / {trip.bus.total_seats} booked</dd>
                </div>
            </dl>

            <form onSubmit={bookTicket} className="mt-auto pt-4">
                <label htmlFor={`seat-${trip.id}`} className="mb-1.5 block text-xs font-medium text-slate-300">
                    Choose seat
                </label>
                <div className="flex gap-2">
                    <select
                        id={`seat-${trip.id}`}
                        aria-label={`Seat for ${trip.route_origin} to ${trip.route_destination}`}
                        value={form.data.seat_number}
                        onChange={(event) => form.setData('seat_number', Number(event.target.value))}
                        disabled={isFull || form.processing}
                        className="h-10 w-24 rounded-md border border-[#253147] bg-[#111d30] px-3 text-sm text-slate-100 outline-none focus:border-blue-500 disabled:opacity-50"
                        aria-invalid={Boolean(form.errors.seat_number)}
                    >
                        {trip.available_seats.map((seat) => (
                            <option key={seat} value={seat}>Seat {seat}</option>
                        ))}
                    </select>
                    <button
                        type="submit"
                        disabled={isFull || form.processing}
                        className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md bg-blue-600 px-3 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Ticket className="size-4" aria-hidden="true" />
                        {form.processing ? 'Booking…' : 'Book ticket'}
                    </button>
                </div>
                {form.errors.seat_number && <p className="mt-1.5 text-xs text-red-300">{form.errors.seat_number}</p>}
                {form.errors.terminal_trip_id && <p className="mt-1.5 text-xs text-red-300">{form.errors.terminal_trip_id}</p>}
            </form>
        </article>
    );
}

export default function BusBooking({ trips }: { trips: Paginated<Trip> }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bus Booking" />
            <main className="min-h-full bg-[#080e1a] p-4 text-slate-100 sm:p-5 lg:p-6">
                <header className="mb-5">
                    <Link href="/dashboard" className="mb-4 inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-slate-200">
                        <ArrowLeft className="size-3.5" aria-hidden="true" />
                        Back to dashboard
                    </Link>
                    <div className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Book a Bus</h1>
                            <p className="mt-1 text-xs text-slate-400">Choose a scheduled trip and reserve your ticket.</p>
                        </div>
                        <Link
                            href="/passenger-tickets"
                            className="inline-flex items-center gap-2 rounded-md border border-[#253147] bg-[#0e1728] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-[#172338]"
                        >
                            <Ticket className="size-3.5 text-blue-300" aria-hidden="true" />
                            My tickets
                        </Link>
                    </div>
                </header>

                {trips.data.length > 0 ? (
                    <section aria-label="Available bus trips" className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {trips.data.map((trip) => <TripCard key={trip.id} trip={trip} />)}
                    </section>
                ) : (
                    <section className="rounded-lg border border-[#1e293b] bg-[#0e1728] px-5 py-12 text-center">
                        <BusFront className="mx-auto size-8 text-slate-500" aria-hidden="true" />
                        <h2 className="mt-3 text-sm font-semibold text-slate-200">No trips available right now</h2>
                        <p className="mt-1 text-xs text-slate-400">Check back later for new scheduled bus trips.</p>
                        <Link href="/passenger-tickets" className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300">
                            View my tickets <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                    </section>
                )}

                <footer className="mt-5 flex items-center justify-between border-t border-[#202b3d] pt-3 text-xs text-slate-500">
                    <span>{trips.total} available trips</span>
                    <span>Page {trips.current_page} of {trips.last_page}</span>
                </footer>
            </main>
        </AppLayout>
    );
}
