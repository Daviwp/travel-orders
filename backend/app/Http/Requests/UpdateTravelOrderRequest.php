<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTravelOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->route('travel_order')->user_id === auth()->id() || auth()->user()->is_admin;
    }

    public function rules(): array
    {
        return [
            'requester_name' => 'sometimes|required|string|max:255',
            'destination' => 'sometimes|required|string|max:255',
            'departure_date' => 'sometimes|required|date|after_or_equal:today',
            'return_date' => 'sometimes|required|date|after:departure_date',
        ];
    }

    public function messages(): array
    {
        return [
            'requester_name.required' => 'O nome do solicitante é obrigatório',
            'destination.required' => 'O destino é obrigatório',
            'departure_date.after_or_equal' => 'A data de partida não pode ser no passado',
            'return_date.after' => 'A data de retorno deve ser após a data de partida',
        ];
    }
}
