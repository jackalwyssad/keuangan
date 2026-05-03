<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SavingTargetResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'                 => $this->id,
            'name'               => $this->name,
            'target_amount'      => (float) $this->target_amount,
            'saved_amount'       => (float) $this->saved_amount,
            'remaining_amount'   => $this->remaining_amount, // Accessor
            'progress_percentage'=> $this->progress_percentage, // Accessor
            'deadline'           => $this->deadline?->format('Y-m-d'),
            'icon'               => $this->icon,
            'color'              => $this->color,
            'notes'              => $this->notes,
            'status'             => $this->status,
            'created_at'         => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
