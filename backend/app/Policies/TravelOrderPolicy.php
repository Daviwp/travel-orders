<?php

namespace App\Policies;

use App\Models\TravelOrder;
use App\Models\User;

class TravelOrderPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, TravelOrder $travelOrder): bool
    {
        return $user->is_admin || $travelOrder->user_id === $user->id;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, TravelOrder $travelOrder): bool
    {
        if ($user->is_admin) {
            return true;
        }

        return $travelOrder->user_id === $user->id && $travelOrder->status === 'solicitado';
    }

    public function delete(User $user, TravelOrder $travelOrder): bool
    {
        if ($user->is_admin) {
            return true;
        }

        return $travelOrder->user_id === $user->id && $travelOrder->canBeCancelled();
    }

    public function updateStatus(User $user, TravelOrder $travelOrder): bool
    {
        return $user->is_admin;
    }
}
