<?php

namespace App\Http\Controllers;

use App\Http\Requests\SavingTargetRequest;
use App\Http\Resources\SavingTargetResource;
use App\Models\SavingTarget;
use Illuminate\Http\Request;

class SavingTargetController extends Controller
{
    public function index(Request $request)
    {
        $targets = SavingTarget::where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return $this->successResponse(
            SavingTargetResource::collection($targets),
            'Data target tabungan berhasil diambil.'
        );
    }

    public function store(SavingTargetRequest $request)
    {
        $target = SavingTarget::create(array_merge(
            $request->validated(),
            ['user_id' => $request->user()->id]
        ));

        return $this->successResponse(
            new SavingTargetResource($target),
            'Target tabungan berhasil ditambahkan.',
            201
        );
    }

    public function update(SavingTargetRequest $request, SavingTarget $savingTarget)
    {
        if ($savingTarget->user_id !== $request->user()->id) {
            return $this->errorResponse('Tidak diizinkan.', 403);
        }

        $savingTarget->update($request->validated());

        return $this->successResponse(
            new SavingTargetResource($savingTarget),
            'Target tabungan berhasil diperbarui.'
        );
    }

    public function destroy(Request $request, SavingTarget $savingTarget)
    {
        if ($savingTarget->user_id !== $request->user()->id) {
            return $this->errorResponse('Tidak diizinkan.', 403);
        }

        $savingTarget->delete();

        return $this->successResponse(null, 'Target tabungan berhasil dihapus.');
    }
}
