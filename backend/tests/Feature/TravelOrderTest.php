<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\TravelOrder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TravelOrderTest extends TestCase
{
    use RefreshDatabase;

    protected $user;
    protected $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $this->user = User::factory()->create(['is_admin' => false]);
        $this->admin = User::factory()->create(['is_admin' => true]);
    }

    public function test_user_can_create_travel_order()
    {
        $response = $this->actingAs($this->user, 'api')
            ->postJson('/api/travel-orders', [
                'requester_name' => 'John Doe',
                'destination' => 'Paris',
                'departure_date' => now()->addDays(5)->format('Y-m-d'),
                'return_date' => now()->addDays(10)->format('Y-m-d'),
            ]);

        $response->assertStatus(201)
                 ->assertJson([
                     'message' => 'Travel order created successfully',
                 ]);

        $this->assertDatabaseHas('travel_orders', [
            'user_id' => $this->user->id,
            'destination' => 'Paris',
            'status' => 'solicitado',
        ]);
    }

    public function test_user_can_list_only_own_travel_orders()
    {
        TravelOrder::factory()->create(['user_id' => $this->user->id]);
        TravelOrder::factory()->create(['user_id' => $this->admin->id]);

        $response = $this->actingAs($this->user, 'api')
            ->getJson('/api/travel-orders');

        $response->assertStatus(200);
        $this->assertCount(1, $response->json());
    }

    public function test_user_can_view_own_travel_order()
    {
        $order = TravelOrder::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user, 'api')
            ->getJson("/api/travel-orders/{$order->id}");

        $response->assertStatus(200)
                 ->assertJson([
                     'id' => $order->id,
                     'destination' => $order->destination,
                 ]);
    }

    public function test_user_cannot_update_status_of_travel_order()
    {
        $order = TravelOrder::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user, 'api')
            ->patchJson("/api/travel-orders/{$order->id}/status", [
                'status' => 'aprovado',
            ]);

        $response->assertStatus(403);
    }

    public function test_admin_can_approve_travel_order()
    {
        $order = TravelOrder::factory()->create([
            'user_id' => $this->user->id,
            'status' => 'solicitado'
        ]);

        $response = $this->actingAs($this->admin, 'api')
            ->patchJson("/api/travel-orders/{$order->id}/status", [
                'status' => 'aprovado',
            ]);

        $response->assertStatus(200);
        $this->assertDatabaseHas('travel_orders', [
            'id' => $order->id,
            'status' => 'aprovado',
        ]);
    }

    public function test_cannot_cancel_approved_travel_order()
    {
        $order = TravelOrder::factory()->create([
            'user_id' => $this->user->id,
            'status' => 'aprovado'
        ]);

        $response = $this->actingAs($this->admin, 'api')
            ->patchJson("/api/travel-orders/{$order->id}/status", [
                'status' => 'cancelado',
            ]);

        $response->assertStatus(422)
                 ->assertJson([
                     'error' => 'Cannot cancel an approved order',
                 ]);
    }

    public function test_user_can_delete_only_requested_travel_order()
    {
        $order = TravelOrder::factory()->create([
            'user_id' => $this->user->id,
            'status' => 'solicitado'
        ]);

        $response = $this->actingAs($this->user, 'api')
            ->deleteJson("/api/travel-orders/{$order->id}");

        $response->assertStatus(200);
        $this->assertDatabaseMissing('travel_orders', ['id' => $order->id]);
    }

    public function test_user_cannot_delete_approved_travel_order()
    {
        $order = TravelOrder::factory()->create([
            'user_id' => $this->user->id,
            'status' => 'aprovado'
        ]);

        $response = $this->actingAs($this->user, 'api')
            ->deleteJson("/api/travel-orders/{$order->id}");

        $response->assertStatus(422);
        $this->assertDatabaseHas('travel_orders', ['id' => $order->id]);
    }
}
