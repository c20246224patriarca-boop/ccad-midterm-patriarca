<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCustomerBookingRequest;
use App\Models\TerminalTrip;
use App\Services\PassengerTicketService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class BusBookingController extends Controller
{
    public function index(): Response
    {
        $trips = TerminalTrip::query()
            ->where('trip_status', 'scheduled')
            ->where('departure_time', '>', now())
            ->whereHas('bus', fn ($query) => $query->where('is_inspected', true))
            ->whereHas('driver', fn ($query) => $query->where('status', 'active'))
            ->with([
                'bus.busCompany',
                'driver',
                'passengerTickets' => fn ($query) => $query
                    ->where('status', 'booked')
                    ->select('terminal_trip_id', 'seat_number'),
            ])
            ->withCount([
                'passengerTickets as booked_tickets_count' => fn ($query) => $query
                    ->where('status', 'booked'),
            ])
            ->orderBy('departure_time')
            ->paginate(12);

        $trips->through(fn (TerminalTrip $trip): array => [
            'id' => $trip->id,
            'route_origin' => $trip->route_origin,
            'route_destination' => $trip->route_destination,
            'departure_time' => $trip->departure_time->toIso8601String(),
            'arrival_time' => $trip->arrival_time?->toIso8601String(),
            'ticket_price' => $trip->ticket_price,
            'booked_tickets_count' => (int) $trip->booked_tickets_count,
            'available_seats' => array_values(array_diff(
                range(1, $trip->bus->total_seats),
                $trip->passengerTickets->pluck('seat_number')->all()
            )),
            'bus' => [
                'bus_plate' => $trip->bus->bus_plate,
                'total_seats' => $trip->bus->total_seats,
                'bus_company' => [
                    'company_name' => $trip->bus->busCompany->company_name,
                ],
            ],
            'driver' => [
                'driver_name' => $trip->driver->driver_name,
            ],
        ]);

        return Inertia::render('bus-booking/index', [
            'trips' => $trips,
        ]);
    }

    public function store(
        StoreCustomerBookingRequest $request,
        PassengerTicketService $service
    ): RedirectResponse {
        $user = $request->user();
        $service->create([
            ...$request->validated(),
            'passenger_name' => $user->name,
            'passenger_email' => $user->email,
            'user_id' => $user->id,
            'status' => 'booked',
        ]);

        return to_route('passenger-tickets.index')
            ->with('success', 'Your bus ticket has been booked.');
    }
}
