<?php

namespace App\Http\Controllers;

use App\Exceptions\OrderCannotBeCancelledException;
use App\Exceptions\OrderCannotBeUpdatedException;
use App\Http\Requests\StoreTravelOrderRequest;
use App\Http\Requests\UpdateStatusRequest;
use App\Http\Requests\UpdateTravelOrderRequest;
use App\Http\Resources\TravelOrderResource;
use App\Models\TravelOrder;
use App\Repositories\TravelOrderRepository;
use App\Services\TravelOrderService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TravelOrderController extends Controller
{
    public function __construct(
        protected TravelOrderRepository $repository,
        protected TravelOrderService $service
    ) {}

    public function index(Request $request): JsonResponse
    {
        $this->authorize('viewAny', TravelOrder::class);

        $filters = [
            'status' => $request->status,
            'destination' => $request->destination,
            'start_date' => $request->start_date,
            'end_date' => $request->end_date,
        ];

        if (!auth()->user()->is_admin) {
            $filters['user_id'] = auth()->id();
        }

        $orders = $this->repository->all($filters);

        return response()->json(TravelOrderResource::collection($orders));
    }

    public function store(StoreTravelOrderRequest $request): JsonResponse
    {
        $this->authorize('create', TravelOrder::class);

        $order = $this->repository->create(array_merge(
            $request->validated(),
            [
                'user_id' => auth()->id(),
                'status' => 'solicitado',
            ]
        ));

        return response()->json([
            'message' => 'Pedido de viagem criado com sucesso',
            'data' => new TravelOrderResource($order)
        ], 201);
    }

    public function show(TravelOrder $travelOrder): JsonResponse
    {
        $this->authorize('view', $travelOrder);

        return response()->json(new TravelOrderResource($travelOrder));
    }

    public function update(UpdateTravelOrderRequest $request, TravelOrder $travelOrder): JsonResponse
    {
        $this->authorize('update', $travelOrder);

        if ($travelOrder->status !== 'solicitado') {
            throw new OrderCannotBeUpdatedException();
        }

        $this->repository->update($travelOrder, $request->validated());

        return response()->json([
            'message' => 'Pedido de viagem atualizado com sucesso',
            'data' => new TravelOrderResource($travelOrder->fresh())
        ]);
    }

    public function destroy(TravelOrder $travelOrder): JsonResponse
    {
        $this->authorize('delete', $travelOrder);

        if (!$travelOrder->canBeCancelled()) {
            throw new OrderCannotBeCancelledException();
        }

        $this->repository->delete($travelOrder);

        return response()->json([
            'message' => 'Pedido de viagem excluído com sucesso'
        ]);
    }

    public function updateStatus(UpdateStatusRequest $request, TravelOrder $travelOrder): JsonResponse
    {
        $this->authorize('updateStatus', $travelOrder);

        $this->service->updateStatus(
            $travelOrder,
            $request->input('status')
        );

        return response()->json([
            'message' => 'Status do pedido atualizado com sucesso',
            'data' => new TravelOrderResource($travelOrder->fresh())
        ]);
    }
}
