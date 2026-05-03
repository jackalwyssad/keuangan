<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ScheduleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'         => $this->id,
            'title'      => $this->title,
            'type'       => $this->type,
            'amount'     => (float) $this->amount,
            'date'       => $this->date->format('Y-m-d'),
            'time'       => $this->time,
            'repeat'     => $this->repeat,
            'status'     => $this->status,
            'notes'      => $this->notes,
            'category'   => new CategoryResource($this->whenLoaded('category')),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
        ];
    }
}
