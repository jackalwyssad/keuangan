<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class SavingTargetRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'          => 'required|string|max:100',
            'target_amount' => 'required|numeric|min:1',
            'saved_amount'  => 'nullable|numeric|min:0',
            'deadline'      => 'nullable|date|date_format:Y-m-d|after_or_equal:today',
            'icon'          => 'nullable|string|max:50',
            'color'         => 'nullable|string|regex:/^#[0-9A-Fa-f]{6}$/',
            'notes'         => 'nullable|string|max:1000',
            'status'        => 'nullable|in:aktif,tercapai,dibatalkan',
        ];
    }

    public function messages(): array
    {
        return [
            'target_amount.min' => 'Target tabungan minimal Rp 1.',
            'deadline.after_or_equal' => 'Deadline minimal hari ini.',
            'color.regex'       => 'Format warna harus #RRGGBB.',
        ];
    }
}
