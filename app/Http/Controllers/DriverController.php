<?php

namespace App\Http\Controllers;

use App\Models\Driver;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DriverController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('drivers/index', [
            'drivers' => Driver::query()
                ->orderBy('driver_name')
                ->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'driver_name' => ['required', 'string', 'max:255'],
            'license_number' => ['required', 'string', 'max:255', 'unique:drivers,license_number'],
            'status' => ['required', 'in:active,suspended'],
        ]);

        Driver::create($validated);

        return to_route('drivers.index')->with('success', 'Driver added successfully.');
    }

    public function update(Request $request, Driver $driver): RedirectResponse
    {
        $validated = $request->validate([
            'driver_name' => ['required', 'string', 'max:255'],
            'license_number' => ['required', 'string', 'max:255', 'unique:drivers,license_number,'.$driver->id],
            'status' => ['required', 'in:active,suspended'],
        ]);

        $driver->update($validated);

        return to_route('drivers.index')->with('success', 'Driver updated successfully.');
    }
}
