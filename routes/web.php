<?php

use App\Http\Controllers\BusBookingController;
use App\Http\Controllers\BusController;
use App\Http\Controllers\CustomerDashboardController;
use App\Http\Controllers\CustomerServiceController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DriverController;
use App\Http\Controllers\PassengerTicketController;
use App\Http\Controllers\TerminalTripController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('customer/dashboard', [CustomerDashboardController::class, 'index'])->name('customer.dashboard');
    Route::get('bus-booking', [BusBookingController::class, 'index'])->name('bus-booking.index');
    Route::post('bus-booking', [BusBookingController::class, 'store'])->name('bus-booking.store');
    Route::post('customer-service-requests', [CustomerServiceController::class, 'store'])
        ->name('customer-service.store');

    Route::get('passenger-tickets', [PassengerTicketController::class, 'index'])
        ->name('passenger-tickets.index');

    Route::middleware('admin')->group(function () {
        Route::get('customer-service-requests', [CustomerServiceController::class, 'index'])
            ->name('customer-service.index');
        Route::resource('buses', BusController::class)->only(['index', 'store', 'update']);
        Route::resource('drivers', DriverController::class)->only(['index', 'store', 'update']);
        Route::resource('terminal-trips', TerminalTripController::class)
            ->only(['index', 'create', 'store', 'update']);
        Route::resource('passenger-tickets', PassengerTicketController::class)
            ->only(['create', 'store', 'update']);
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
