<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'                 => $this->id,
            'name'               => $this->name,
            'email'              => $this->email,
            'avatar_url'         => $this->avatar_url, // Memanggil accessor
            'phone'              => $this->phone,
            'birth_date'         => $this->birth_date?->format('Y-m-d'),
            'currency'           => $this->currency,
            'timezone'           => $this->timezone,
            'email_notification' => $this->email_notification,
            'joined_at'          => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
