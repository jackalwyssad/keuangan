<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProfileRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name'               => 'sometimes|string|min:2|max:100',
            'phone'              => 'nullable|string|max:20',
            'birth_date'         => 'nullable|date|date_format:Y-m-d',
            'currency'           => 'nullable|string|size:3',
            'timezone'           => 'nullable|string|max:50',
            'email_notification' => 'nullable|boolean',
            'password'           => 'nullable|string|min:8|confirmed',
            'avatar'             => 'nullable|image|mimes:jpg,jpeg,png,webp|max:1024', // maks 1MB
        ];
    }

    public function messages(): array
    {
        return [
            'avatar.image' => 'Avatar harus berupa gambar.',
            'avatar.max'   => 'Ukuran avatar maksimal 1MB.',
            'avatar.mimes' => 'Format avatar: JPG, PNG, atau WebP.',
        ];
    }
}
