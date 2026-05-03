<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    protected $fillable = [
        'name',
        'type',
        'icon',
        'color',
        'bg_color',
        'is_default',
    ];

    protected $casts = [
        'is_default' => 'boolean',
    ];

    // ─── Relasi ────────────────────────────────────────────────

    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class);
    }

    public function schedules(): HasMany
    {
        return $this->hasMany(Schedule::class);
    }

    // ─── Scope ─────────────────────────────────────────────────

    public function scopeIncome($query)
    {
        return $query->where('type', 'pemasukan');
    }

    public function scopeExpense($query)
    {
        return $query->where('type', 'pengeluaran');
    }
}
