<?php

namespace App\Http\Controllers;

use App\Http\Requests\ScheduleRequest;
use App\Http\Resources\ScheduleResource;
use App\Models\Schedule;
use Illuminate\Http\Request;

class ScheduleController extends Controller
{
    public function index(Request $request)
    {
        $query = Schedule::with('category')
            ->where('user_id', $request->user()->id)
            ->orderBy('date', 'asc');

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        $schedules = $query->get();

        return $this->successResponse(
            ScheduleResource::collection($schedules),
            'Data jadwal keuangan berhasil diambil.'
        );
    }

    public function store(ScheduleRequest $request)
    {
        $schedule = Schedule::create(array_merge(
            $request->validated(),
            ['user_id' => $request->user()->id]
        ));

        $schedule->load('category');

        return $this->successResponse(
            new ScheduleResource($schedule),
            'Jadwal keuangan berhasil ditambahkan.',
            201
        );
    }

    public function update(ScheduleRequest $request, Schedule $schedule)
    {
        if ($schedule->user_id !== $request->user()->id) {
            return $this->errorResponse('Tidak diizinkan.', 403);
        }

        $schedule->update($request->validated());
        $schedule->load('category');

        return $this->successResponse(
            new ScheduleResource($schedule),
            'Jadwal keuangan berhasil diperbarui.'
        );
    }

    public function destroy(Request $request, Schedule $schedule)
    {
        if ($schedule->user_id !== $request->user()->id) {
            return $this->errorResponse('Tidak diizinkan.', 403);
        }

        $schedule->delete();

        return $this->successResponse(null, 'Jadwal keuangan berhasil dihapus.');
    }
}
