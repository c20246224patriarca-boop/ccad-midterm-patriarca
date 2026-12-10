<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CustomerServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_customers_can_send_support_requests_and_admins_can_view_them(): void
    {
        $customer = User::factory()->create();

        $this->actingAs($customer)
            ->from(route('customer.dashboard'))
            ->post(route('customer-service.store'), [
                'subject' => 'Ticket question',
                'message' => 'Can you confirm the bus arrival time?',
            ])
            ->assertRedirect(route('customer.dashboard'))
            ->assertSessionHas('customer_service_success', 'Your message was sent to customer service.');

        $this->assertDatabaseHas('customer_service_requests', [
            'user_id' => $customer->id,
            'subject' => 'Ticket question',
            'message' => 'Can you confirm the bus arrival time?',
            'status' => 'open',
        ]);

        $this->actingAs(User::factory()->create(['role' => 'admin']))
            ->get(route('customer-service.index'))
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('customer-service/index')
                ->where('requests.total', 1)
                ->where('requests.data.0.subject', 'Ticket question')
                ->where('requests.data.0.user.email', $customer->email)
            );
    }

    public function test_customers_cannot_view_the_admin_support_inbox(): void
    {
        $this->actingAs(User::factory()->create())
            ->get(route('customer-service.index'))
            ->assertForbidden();
    }
}
