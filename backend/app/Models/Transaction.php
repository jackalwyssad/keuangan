<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Transaction extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'category_id',
        'type',
        'amount',
        'date',
        'description',
        'notes',
        'attachment',
    ];

    protected $casts = [
        'amount'   => 'decimal:2',
        'date'     => 'date',
        'deleted_at' => 'datetime',
    ];

    // ─── Relasi ────────────────────────────────────────────────

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    // ─── Scope ─────────────────────────────────────────────────

    /** Filter hanya transaksi milik user tertentu */
    public function scopeForUser($query, int $userId)
    {
        return $query->where('user_id', $userId);
    }

    /** Filter berdasarkan tipe */
    public function scopeOfType($query, string $type)
    {
        return $query->where('type', $type);
    }

    /** Filter rentang tanggal */
    public function scopeDateRange($query, ?string $from, ?string $to)
    {
        if ($from) {
            $query->whereDate('date', '>=', $from);
        }
        if ($to) {
            $query->whereDate('date', '<=', $to);
        }

        return $query;
    }

    // ─── Accessor ─────────────────────────────────────────────

    /** URL lengkap attachment */
    public function getAttachmentUrlAttribute(): ?string
    {
        return $this->attachment
            ? asset('storage/' . $this->attachment)
            : null;
    }
}
