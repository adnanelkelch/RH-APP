<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use Illuminate\Http\Request;
use Carbon\Carbon;

class AttendanceController extends Controller
{
    public function index(Request $request)
    {
        $query = Attendance::with('employee');

        if ($request->has('employee_id')) {
            $query->where('employee_id', $request->employee_id);
        }

        if ($request->has('date')) {
            $query->whereDate('date', $request->date);
        }

        if ($request->has('month')) {
            $query->whereMonth('date', $request->month);
        }

        return response()->json($query->latest('date')->paginate(15));
    }

    public function clockIn(Request $request)
    {
        $request->validate([
            'employee_id' => 'required|exists:employees,id',
        ]);

        $today = Carbon::today();
        $existing = Attendance::where('employee_id', $request->employee_id)
            ->whereDate('date', $today)
            ->first();

        if ($existing) {
            return response()->json(['message' => 'Already clocked in today'], 422);
        }

        $attendance = Attendance::create([
            'employee_id' => $request->employee_id,
            'date' => $today,
            'clock_in' => Carbon::now(),
            'status' => 'present',
        ]);

        return response()->json($attendance, 201);
    }

    public function clockOut(Request $request)
    {
        $request->validate([
            'employee_id' => 'required|exists:employees,id',
        ]);

        $attendance = Attendance::where('employee_id', $request->employee_id)
            ->whereDate('date', Carbon::today())
            ->whereNull('clock_out')
            ->first();

        if (!$attendance) {
            return response()->json(['message' => 'No active clock-in found'], 422);
        }

        $clockOut = Carbon::now();
        $hoursWorked = $clockOut->diffInMinutes($attendance->clock_in) / 60;
        $overtimeHours = max(0, $hoursWorked - 8);

        $attendance->update([
            'clock_out' => $clockOut,
            'hours_worked' => round($hoursWorked, 2),
            'overtime_hours' => round($overtimeHours, 2),
        ]);

        return response()->json($attendance);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'date' => 'required|date',
            'clock_in' => 'nullable|date',
            'clock_out' => 'nullable|date',
            'status' => 'required|in:present,absent,late,half-day',
            'hours_worked' => 'nullable|numeric',
            'overtime_hours' => 'nullable|numeric',
            'notes' => 'nullable|string',
        ]);

        $attendance = Attendance::create($validated);

        return response()->json($attendance, 201);
    }
}
