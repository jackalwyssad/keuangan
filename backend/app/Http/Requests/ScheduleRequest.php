<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ScheduleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title'       => 'required|string|max:150',
            'type'        => 'required|in:pemasukan,pengeluaran',
            'amount'      => 'required|numeric|min:1',
            'date'        => 'required|date|date_format:Y-m-d',
            'time'        => 'nullable|date_format:H:i',
            'repeat'      => 'nullable|in:none,daily,weekly,monthly',
            'status'      => 'nullable|in:Mendatang,Selesai,Dibatalkan',
            'category_id' => 'nullable|exists:categories,id',
            'notes'       => 'nullable|string|max:1000',
        ];
    }
}
