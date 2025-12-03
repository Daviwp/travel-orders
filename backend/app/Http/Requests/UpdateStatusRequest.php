<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->user()->is_admin;
    }

    public function rules(): array
    {
        return [
            'status' => 'required|in:solicitado,aprovado,cancelado',
        ];
    }

    public function messages(): array
    {
        return [
            'status.required' => 'O status é obrigatório',
            'status.in' => 'Status inválido. Valores aceitos: solicitado, aprovado, cancelado',
        ];
    }
}
