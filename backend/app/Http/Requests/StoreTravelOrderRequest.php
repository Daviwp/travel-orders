<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTravelOrderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'requester_name' => 'required|string|max:255',
            'destination' => 'required|string|max:255',
            'departure_date' => 'required|date|after_or_equal:today',
            'return_date' => 'required|date|after:departure_date',
        ];
    }

    public function messages(): array
    {
        return [
            'requester_name.required' => 'O nome do solicitante é obrigatório',
            'destination.required' => 'O destino é obrigatório',
            'departure_date.required' => 'A data de partida é obrigatória',
            'departure_date.after_or_equal' => 'A data de partida não pode ser no passado',
            'return_date.required' => 'A data de retorno é obrigatória',
            'return_date.after' => 'A data de retorno deve ser após a data de partida',
        ];
    }
}
