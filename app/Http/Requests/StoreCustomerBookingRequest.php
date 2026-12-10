<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCustomerBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'terminal_trip_id' => ['required', 'integer', 'exists:terminal_trips,id'],
            'seat_number' => ['required', 'integer', 'min:1'],
        ];
    }
}
