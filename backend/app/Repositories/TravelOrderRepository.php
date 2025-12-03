<?php

namespace App\Repositories;

use App\Models\TravelOrder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

class TravelOrderRepository
{
    public function __construct(
        protected TravelOrder $model
    ) {}

    public function all(array $filters = []): Collection
    {
        $query = $this->model->query();

        if (isset($filters['user_id'])) {
            $query->where('user_id', $filters['user_id']);
        }

        if (isset($filters['status'])) {
            $query->byStatus($filters['status']);
        }

        if (isset($filters['destination'])) {
            $query->byDestination($filters['destination']);
        }

        if (isset($filters['start_date']) && isset($filters['end_date'])) {
            $query->byDateRange($filters['start_date'], $filters['end_date']);
        }

        return $query->latest()->get();
    }

    public function find(int $id): ?Model
    {
        return $this->model->find($id);
    }

    public function findOrFail(int $id): Model
    {
        return $this->model->findOrFail($id);
    }

    public function create(array $data): Model
    {
        return $this->model->create($data);
    }

    public function update(Model $order, array $data): bool
    {
        return $order->update($data);
    }

    public function delete(Model $order): bool
    {
        return $order->delete();
    }

    public function updateStatus(Model $order, string $status): bool
    {
        $order->status = $status;
        return $order->save();
    }
}
