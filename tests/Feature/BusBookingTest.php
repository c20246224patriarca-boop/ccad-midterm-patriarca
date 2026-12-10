<?php

namespace Tests\Feature;

use App\Models\Bus;
use App\Models\BusCompany;
use App\Models\Driver;
use App\Models\TerminalTrip;
use App\Models\User;
use App\Services\TerminalTripService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class BusBookingTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_customer_can_browse_trips_and_book_an_available_seat(): void
    {
        $customer = User::factory()->create();
        $trip = $this->createTrip();

        $this->actingAs($customer);

        $this->get(route('bus-booking.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('bus-booking/index')
                ->where('trips.total', 1)
                ->where('trips.data.0.id', $trip->id)
                ->where('trips.data.0.available_seats', [1, 2, 3])
                ->where('trips.data.0.arrival_time', $trip->arrival_time->toIso8601String())
            );

        $this->post(route('bus-booking.store'), [
            'terminal_trip_id' => $trip->id,
            'seat_number' => 2,
            'passenger_name' => 'Different Passenger',
            'passenger_email' => 'different@example.test',
            'status' => 'cancelled',
        ])
            ->assertRedirect(route('passenger-tickets.index'))
            ->assertSessionHas('success', 'Your bus ticket has been booked.');

        $this->assertDatabaseHas('passenger_tickets', [
            'terminal_trip_id' => $trip->id,
            'user_id' => $customer->id,
            'passenger_name' => $customer->name,
            'passenger_email' => $customer->email,
            'seat_number' => 2,
            'status' => 'booked',
        ]);

        $this->get(route('passenger-tickets.index'))
            ->assertInertia(fn ($page) => $page
                ->where('success', 'Your bus ticket has been booked.')
                ->where('tickets.total', 1)
            );

        $this->get(route('customer.dashboard'))
            ->assertInertia(fn ($page) => $page
                ->where('ticketFeeTotal', 125)
                ->has('tickets.data.0.terminal_trip.arrival_time')
            );

        $this->get(route('bus-booking.index'))
            ->assertInertia(fn ($page) => $page
                ->where('trips.data.0.available_seats', [1, 3])
            );
    }

    public function test_a_customer_cannot_book_a_trip_that_is_no_longer_scheduled(): void
    {
        $customer = User::factory()->create();
        $trip = $this->createTrip();
        $trip->update(['trip_status' => 'cancelled']);

        $this->actingAs($customer)
            ->from(route('bus-booking.index'))
            ->post(route('bus-booking.store'), [
                'terminal_trip_id' => $trip->id,
                'seat_number' => 1,
            ])
            ->assertSessionHasErrors('terminal_trip_id');

        $this->assertDatabaseCount('passenger_tickets', 0);
    }

    private function createTrip(): TerminalTrip
    {
        $company = BusCompany::create(['company_name' => 'Booking Bus Co']);
        $bus = Bus::create([
            'bus_company_id' => $company->id,
            'bus_plate' => 'BOOKING 100',
            'total_seats' => 3,
            'is_inspected' => true,
        ]);
        $driver = Driver::create([
            'driver_name' => 'Booking Driver',
            'license_number' => 'BOOKING-LIC-100',
            'status' => 'active',
        ]);

        return app(TerminalTripService::class)->create([
            'bus_id' => $bus->id,
            'driver_id' => $driver->id,
            'route_origin' => 'Central Terminal',
            'route_destination' => 'North Terminal',
            'departure_time' => now()->addDay()->toDateTimeString(),
            'arrival_time' => now()->addDay()->addHours(4)->toDateTimeString(),
            'ticket_price' => 125,
        ]);
    }
}
