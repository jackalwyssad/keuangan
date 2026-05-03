<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class SavingTarget extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'name',
        'target_amount',
        'saved_amount',
        'deadline',
        'icon',
        'color',
        'notes',
        'status',
    ];

    protected $casts = [
        'target_amount' => 'decimal:2',
        'saved_amount'  => 'decimal:2',
        'deadline'      => 'date',
    ];

    // ─── Relasi ────────────────────────────────────────────────

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    // ─── Accessor ─────────────────────────────────────────────

    /** Persentase pencapaian */
    public function getProgressPercentageAttribute(): float
    {
        if ($this->target_amount <= 0) return 0;

        return min(100, round(($this->saved_amount / $this->target_amount) * 100, 2));
    }

    /** Sisa yang harus ditabung */
    public function getRemainingAmountAttribute(): float
    {
        return max(0, $this->target_amount - $this->saved_amount);
    }
}
