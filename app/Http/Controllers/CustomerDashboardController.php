<?php

namespace App\Http\Controllers;

use App\Models\PassengerTicket;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerDashboardController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        $user = $request->user();

        if ($user->isAdmin()) {
            return to_route('dashboard');
        }

        $bookedTickets = $this->ownedTickets($user)
            ->where('status', 'booked')
            ->count();

        $upcomingTickets = $this->ownedTickets($user)
            ->where('status', 'booked')
            ->whereHas('terminalTrip', fn ($query) => $query
                ->where('departure_time', '>=', now()))
            ->count();

        $tickets = $this->ownedTickets($user)
            ->with('terminalTrip.bus.busCompany')
            ->latest()
            ->paginate(8);

        return Inertia::render('customer-dashboard', [
            'bookedTickets' => $bookedTickets,
            'upcomingTickets' => $upcomingTickets,
            'tickets' => $tickets,
        ]);
    }

    private function ownedTickets(User $user): Builder
    {
        return PassengerTicket::query()
            ->where('user_id', $user->id);
    }
}
