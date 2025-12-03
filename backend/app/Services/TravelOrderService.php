<?php

namespace App\Services;

use App\Models\TravelOrder;
use App\Models\User;
use App\Notifications\TravelOrderStatusChanged;

class TravelOrderService
{
    public function updateStatus($orderId, $status, User $user)
    {
        if (!$user->is_admin) {
            return [
                'success' => false,
                'message' => 'Only administrators can update order status',
                'code' => 403
            ];
        }

        $order = TravelOrder::find($orderId);

        if (!$order) {
            return [
                'success' => false,
                'message' => 'Travel order not found',
                'code' => 404
            ];
        }

        if ($status === 'cancelado' && $order->status === 'aprovado') {
            return [
                'success' => false,
                'message' => 'Cannot cancel an approved order',
                'code' => 422
            ];
        }

        $oldStatus = $order->status;
        $order->status = $status;
        $order->save();

        $order->user->notify(new TravelOrderStatusChanged($order, $oldStatus, $status));

        return [
            'success' => true,
            'message' => 'Travel order status updated successfully',
            'order' => $order
        ];
    }
}
