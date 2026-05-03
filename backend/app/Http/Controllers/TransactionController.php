<?php

namespace App\Http\Controllers;

use App\Http\Requests\TransactionRequest;
use App\Http\Resources\TransactionResource;
use App\Models\Transaction;
use App\Services\TransactionService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class TransactionController extends Controller
{
    public function __construct(protected TransactionService $transactionService) {}

    public function index(Request $request)
    {
        try {
            $transactions = $this->transactionService->getList($request->user()->id, $request->all());

            return $this->successResponse([
                'items' => TransactionResource::collection($transactions),
                'meta'  => [
                    'current_page' => $transactions->currentPage(),
                    'last_page'    => $transactions->lastPage(),
                    'per_page'     => $transactions->perPage(),
                    'total'        => $transactions->total(),
                ]
            ], 'Data transaksi berhasil diambil.');
        } catch (\Exception $e) {
            Log::error('Fetch transactions error: ' . $e->getMessage());
            return $this->errorResponse('Gagal mengambil data transaksi.', 500);
        }
    }

    public function store(TransactionRequest $request)
    {
        try {
            $transaction = $this->transactionService->create($request->user()->id, $request->validated());
            $transaction->load('category');

            return $this->successResponse(
                new TransactionResource($transaction), 
                'Transaksi berhasil disimpan.', 
                201
            );
        } catch (\Exception $e) {
            Log::error('Create transaction error: ' . $e->getMessage());
            return $this->errorResponse('Gagal menyimpan transaksi.', 500);
        }
    }

    public function show(Request $request, Transaction $transaction)
    {
        if ($transaction->user_id !== $request->user()->id) {
            return $this->errorResponse('Tidak diizinkan.', 403);
        }

        $transaction->load('category');
        return $this->successResponse(new TransactionResource($transaction), 'Detail transaksi.');
    }

    public function update(TransactionRequest $request, Transaction $transaction)
    {
        if ($transaction->user_id !== $request->user()->id) {
            return $this->errorResponse('Tidak diizinkan.', 403);
        }

        try {
            $updated = $this->transactionService->update($transaction, $request->validated());
            return $this->successResponse(new TransactionResource($updated), 'Transaksi berhasil diperbarui.');
        } catch (\Exception $e) {
            Log::error('Update transaction error: ' . $e->getMessage());
            return $this->errorResponse('Gagal memperbarui transaksi.', 500);
        }
    }

    public function destroy(Request $request, Transaction $transaction)
    {
        if ($transaction->user_id !== $request->user()->id) {
            return $this->errorResponse('Tidak diizinkan.', 403);
        }

        try {
            $this->transactionService->delete($transaction);
            return $this->successResponse(null, 'Transaksi berhasil dihapus.');
        } catch (\Exception $e) {
            Log::error('Delete transaction error: ' . $e->getMessage());
            return $this->errorResponse('Gagal menghapus transaksi.', 500);
        }
    }

    /**
     * Endpoint untuk Summary / Dashboard
     */
    public function summary(Request $request)
    {
        try {
            $summary = $this->transactionService->getSummary(
                $request->user()->id, 
                $request->month, 
                $request->year
            );
            return $this->successResponse($summary, 'Ringkasan keuangan.');
        } catch (\Exception $e) {
            return $this->errorResponse('Gagal mengambil ringkasan.', 500);
        }
    }

    /**
     * Endpoint untuk Chart Analisis
     */
    public function analysis(Request $request)
    {
        $request->validate(['type' => 'required|in:pemasukan,pengeluaran']);

        try {
            $data = $this->transactionService->getCategoryBreakdown(
                $request->user()->id,
                $request->type,
                $request->month,
                $request->year
            );
            return $this->successResponse($data, 'Data analisis kategori.');
        } catch (\Exception $e) {
            return $this->errorResponse('Gagal mengambil data analisis.', 500);
        }
    }
}
