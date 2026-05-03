<?php

namespace App\Services;

use App\Models\Transaction;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class TransactionService
{
    /**
     * Ambil list transaksi dengan search, filter, dan pagination.
     */
    public function getList(int $userId, array $filters): LengthAwarePaginator
    {
        $query = Transaction::with('category')
            ->forUser($userId)
            ->orderBy('date', 'desc')
            ->orderBy('created_at', 'desc');

        // ─── Filter tipe ─────────────────────────────────────
        if (!empty($filters['type'])) {
            $query->ofType($filters['type']);
        }

        // ─── Filter kategori ──────────────────────────────────
        if (!empty($filters['category_id'])) {
            $query->where('category_id', $filters['category_id']);
        }

        // ─── Filter rentang tanggal ───────────────────────────
        if (!empty($filters['date_from']) || !empty($filters['date_to'])) {
            $query->dateRange($filters['date_from'] ?? null, $filters['date_to'] ?? null);
        }

        // ─── Filter bulan dan tahun ───────────────────────────
        if (!empty($filters['month']) && !empty($filters['year'])) {
            $query->whereMonth('date', $filters['month'])
                  ->whereYear('date', $filters['year']);
        }

        // ─── Search keyword ───────────────────────────────────
        if (!empty($filters['search'])) {
            $keyword = $filters['search'];
            $query->where(function ($q) use ($keyword) {
                $q->where('description', 'ilike', "%{$keyword}%")
                  ->orWhere('notes', 'ilike', "%{$keyword}%")
                  ->orWhereHas('category', fn ($cq) =>
                      $cq->where('name', 'ilike', "%{$keyword}%")
                  );
            });
        }

        return $query->paginate($filters['per_page'] ?? 10);
    }

    /**
     * Buat transaksi baru.
     */
    public function create(int $userId, array $data): Transaction
    {
        // Upload attachment jika ada
        if (!empty($data['attachment'])) {
            $data['attachment'] = $data['attachment']->store('attachments', 'public');
        }

        return Transaction::create(array_merge($data, ['user_id' => $userId]));
    }

    /**
     * Update transaksi.
     */
    public function update(Transaction $transaction, array $data): Transaction
    {
        // Ganti file attachment lama jika ada file baru
        if (!empty($data['attachment'])) {
            if ($transaction->attachment) {
                Storage::disk('public')->delete($transaction->attachment);
            }
            $data['attachment'] = $data['attachment']->store('attachments', 'public');
        }

        $transaction->update($data);

        return $transaction->fresh('category');
    }

    /**
     * Hapus transaksi (soft delete).
     */
    public function delete(Transaction $transaction): bool
    {
        return (bool) $transaction->delete();
    }

    /**
     * Hitung ringkasan keuangan user (saldo, pemasukan, pengeluaran).
     */
    public function getSummary(int $userId, ?int $month = null, ?int $year = null): array
    {
        $query = Transaction::forUser($userId);

        if ($month && $year) {
            $query->whereMonth('date', $month)->whereYear('date', $year);
        }

        $data = $query->select(
                'type',
                DB::raw('SUM(amount) as total'),
                DB::raw('COUNT(*) as count')
            )
            ->groupBy('type')
            ->get()
            ->keyBy('type');

        $income  = (float) ($data['pemasukan']->total  ?? 0);
        $expense = (float) ($data['pengeluaran']->total ?? 0);

        return [
            'total_income'       => $income,
            'total_expense'      => $expense,
            'balance'            => $income - $expense,
            'income_count'       => (int) ($data['pemasukan']->count  ?? 0),
            'expense_count'      => (int) ($data['pengeluaran']->count ?? 0),
        ];
    }

    /**
     * Ringkasan per kategori untuk analisis.
     */
    public function getCategoryBreakdown(int $userId, string $type, ?int $month, ?int $year): array
    {
        $query = Transaction::with('category')
            ->forUser($userId)
            ->ofType($type);

        if ($month && $year) {
            $query->whereMonth('date', $month)->whereYear('date', $year);
        }

        return $query->select('category_id', DB::raw('SUM(amount) as total'), DB::raw('COUNT(*) as count'))
            ->groupBy('category_id')
            ->with('category')
            ->get()
            ->map(fn ($item) => [
                'category'   => $item->category?->name ?? 'Lainnya',
                'color'      => $item->category?->color ?? '#888888',
                'total'      => (float) $item->total,
                'count'      => (int) $item->count,
                'percentage' => 0, // dihitung di bawah
            ])
            ->pipe(function ($collection) {
                $grandTotal = $collection->sum('total');
                return $collection->map(function ($item) use ($grandTotal) {
                    $item['percentage'] = $grandTotal > 0
                        ? round(($item['total'] / $grandTotal) * 100, 2)
                        : 0;
                    return $item;
                })->values()->toArray();
            });
    }
}
