<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreCustomerServiceRequest;
use App\Models\CustomerServiceRequest as CustomerServiceRequestModel;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CustomerServiceController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('customer-service/index', [
            'requests' => CustomerServiceRequestModel::query()
                ->with('user:id,name,email')
                ->latest()
                ->paginate(15),
        ]);
    }

    public function store(StoreCustomerServiceRequest $request): RedirectResponse
    {
        CustomerServiceRequestModel::create([
            ...$request->validated(),
            'user_id' => $request->user()->id,
        ]);

        return to_route('customer.dashboard')
            ->with('customer_service_success', 'Your message was sent to customer service.');
    }
}
