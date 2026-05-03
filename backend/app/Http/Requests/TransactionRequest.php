<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class TransactionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'type'        => 'required|in:pemasukan,pengeluaran',
            'amount'      => 'required|numeric|min:1|max:999999999999',
            'date'        => 'required|date|date_format:Y-m-d',
            'category_id' => 'nullable|exists:categories,id',
            'description' => 'nullable|string|max:255',
            'notes'       => 'nullable|string|max:2000',
            // Validasi file: maks 2MB, hanya gambar atau PDF
            'attachment'  => 'nullable|file|mimes:jpg,jpeg,png,pdf|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'type.in'          => 'Tipe transaksi harus pemasukan atau pengeluaran.',
            'amount.min'       => 'Jumlah minimal Rp 1.',
            'amount.max'       => 'Jumlah melebihi batas maksimal.',
            'date.date_format' => 'Format tanggal harus YYYY-MM-DD.',
            'attachment.mimes' => 'File hanya boleh JPG, PNG, atau PDF.',
            'attachment.max'   => 'Ukuran file maksimal 2MB.',
        ];
    }
}
