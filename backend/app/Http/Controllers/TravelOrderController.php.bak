<?php

namespace App\Http\Controllers;

use App\Models\TravelOrder;
use App\Services\TravelOrderService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TravelOrderController extends Controller
{
    protected $travelOrderService;

    public function __construct(TravelOrderService $travelOrderService)
    {
        $this->travelOrderService = $travelOrderService;
    }

    public function index(Request $request)
    {
        $user = auth()->user();

        $query = TravelOrder::query();

        if (!$user->is_admin) {
            $query->where('user_id', $user->id);
        }

        if ($request->has('status')) {
            $query->byStatus($request->status);
        }

        if ($request->has('destination')) {
            $query->byDestination($request->destination);
        }

        if ($request->has('start_date') && $request->has('end_date')) {
            $query->byDateRange($request->start_date, $request->end_date);
        }

        $orders = $query->latest()->get();

        return response()->json($orders);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'requester_name' => 'required|string|max:255',
            'destination' => 'required|string|max:255',
            'departure_date' => 'required|date|after_or_equal:today',
            'return_date' => 'required|date|after:departure_date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $order = TravelOrder::create([
            'user_id' => auth()->id(),
            'requester_name' => $request->requester_name,
            'destination' => $request->destination,
            'departure_date' => $request->departure_date,
            'return_date' => $request->return_date,
            'status' => 'solicitado',
        ]);

        return response()->json([
            'message' => 'Travel order created successfully',
            'data' => $order
        ], 201);
    }

    public function show($id)
    {
        $user = auth()->user();

        $query = TravelOrder::query();
        if (!$user->is_admin) {
            $query->where('user_id', $user->id);
        }

        $order = $query->findOrFail($id);

        return response()->json($order);
    }

    public function update(Request $request, $id)
    {
        $user = auth()->user();

        $query = TravelOrder::query();
        if (!$user->is_admin) {
            $query->where('user_id', $user->id);
        }

        $order = $query->findOrFail($id);

        if ($order->status !== 'solicitado') {
            return response()->json([
                'error' => 'Cannot update order that is not in requested status'
            ], 422);
        }

        $validator = Validator::make($request->all(), [
            'requester_name' => 'sometimes|required|string|max:255',
            'destination' => 'sometimes|required|string|max:255',
            'departure_date' => 'sometimes|required|date|after_or_equal:today',
            'return_date' => 'sometimes|required|date|after:departure_date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $order->update($request->only([
            'requester_name',
            'destination',
            'departure_date',
            'return_date'
        ]));

        return response()->json([
            'message' => 'Travel order updated successfully',
            'data' => $order
        ]);
    }

    public function destroy($id)
    {
        $user = auth()->user();

        $query = TravelOrder::query();
        if (!$user->is_admin) {
            $query->where('user_id', $user->id);
        }

        $order = $query->findOrFail($id);

        if (!$order->canBeCancelled()) {
            return response()->json([
                'error' => 'Can only delete orders with status "solicitado"'
            ], 422);
        }

        $order->delete();

        return response()->json([
            'message' => 'Travel order deleted successfully'
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|in:aprovado,cancelado',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $result = $this->travelOrderService->updateStatus($id, $request->status, auth()->user());

        if (!$result['success']) {
            return response()->json(['error' => $result['message']], $result['code']);
        }

        return response()->json([
            'message' => $result['message'],
            'data' => $result['order']
        ]);
    }
}
