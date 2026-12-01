<?php

namespace App\Http\Controllers;

use App\Models\Bus;
use App\Models\BusCompany;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BusController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('buses/index', [
            'buses' => Bus::query()
                ->with('busCompany')
                ->orderBy('bus_plate')
                ->get(),
            'companies' => BusCompany::query()
                ->orderBy('company_name')
                ->get(['id', 'company_name']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'bus_company_id' => ['required', 'exists:bus_companies,id'],
            'bus_plate' => ['required', 'string', 'max:255', 'unique:buses,bus_plate'],
            'total_seats' => ['required', 'integer', 'min:1'],
            'is_inspected' => ['required', 'boolean'],
        ]);

        Bus::create($validated);

        return to_route('buses.index')->with('success', 'Bus added successfully.');
    }

    public function update(Request $request, Bus $bus): RedirectResponse
    {
        $validated = $request->validate([
            'bus_company_id' => ['required', 'exists:bus_companies,id'],
            'bus_plate' => ['required', 'string', 'max:255', 'unique:buses,bus_plate,'.$bus->id],
            'total_seats' => ['required', 'integer', 'min:1'],
            'is_inspected' => ['required', 'boolean'],
        ]);

        $bus->update($validated);

        return to_route('buses.index')->with('success', 'Bus updated successfully.');
    }
}
