<?php

namespace App\Services;

use App\Models\TravelOrder;
use App\Notifications\TravelOrderStatusChanged;

class TravelOrderService
{
    /**
     * Update the status of a travel order and notify the user
     *
     * @param TravelOrder $order
     * @param string $newStatus
     * @return void
     */
    public function updateStatus(TravelOrder $order, string $newStatus): void
    {
        $oldStatus = $order->status;

        $order->status = $newStatus;
        $order->save();

        // Notify the user about the status change
        $order->user->notify(new TravelOrderStatusChanged($order, $oldStatus, $newStatus));
    }
}
