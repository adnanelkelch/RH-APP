<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use App\Models\Attendance;
use App\Models\LeaveRequest;
use App\Models\Payroll;
use App\Models\Department;
use App\Models\JobPosting;
use App\Models\JobApplication;
use Carbon\Carbon;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function stats()
    {
        $totalEmployees = Employee::count();
        $activeEmployees = Employee::where('status', 'active')->count();
        $departments = Department::count();
        $pendingLeaves = LeaveRequest::where('status', 'pending')->count();
        $openPositions = JobPosting::where('status', 'open')->count();
        $todayPresent = Attendance::whereDate('date', Carbon::today())->where('status', 'present')->count();
        $totalPayroll = Payroll::where('status', 'paid')->whereMonth('paid_at', Carbon::now()->month)->sum('net_salary');
        $newHires = Employee::whereMonth('hire_date', Carbon::now()->month)->count();

        return response()->json([
            'total_employees' => $totalEmployees,
            'active_employees' => $activeEmployees,
            'departments' => $departments,
            'pending_leaves' => $pendingLeaves,
            'open_positions' => $openPositions,
            'today_present' => $todayPresent,
            'monthly_payroll' => $totalPayroll,
            'new_hires' => $newHires,
        ]);
    }

    public function attendanceOverview()
    {
        $last7Days = collect(range(6, 0))->map(function ($days) {
            $date = Carbon::today()->subDays($days);
            return [
                'date' => $date->format('M d'),
                'present' => Attendance::whereDate('date', $date)->where('status', 'present')->count(),
                'absent' => Attendance::whereDate('date', $date)->where('status', 'absent')->count(),
                'late' => Attendance::whereDate('date', $date)->where('status', 'late')->count(),
            ];
        });

        return response()->json($last7Days);
    }

    public function departmentDistribution()
    {
        $departments = Department::withCount('employees')->get()->map(function ($dept) {
            return [
                'name' => $dept->name,
                'employees' => $dept->employees_count,
            ];
        });

        return response()->json($departments);
    }

    public function payrollSummary()
    {
        $last6Months = collect(range(5, 0))->map(function ($months) {
            $date = Carbon::now()->subMonths($months);
            return [
                'month' => $date->format('M Y'),
                'total' => Payroll::whereMonth('pay_period_start', $date->month)
                    ->whereYear('pay_period_start', $date->year)
                    ->sum('net_salary'),
            ];
        });

        return response()->json($last6Months);
    }

    public function recentActivities()
    {
        $recentHires = Employee::latest()->take(5)->get()->map(fn($e) => [
            'type' => 'hire',
            'message' => "{$e->first_name} {$e->last_name} joined as {$e->position}",
            'date' => $e->created_at,
        ]);

        $recentLeaves = LeaveRequest::with('employee')->latest()->take(5)->get()->map(fn($l) => [
            'type' => 'leave',
            'message' => "{$l->employee->first_name} {$l->employee->last_name} requested {$l->type} leave",
            'date' => $l->created_at,
        ]);

        $activities = $recentHires->merge($recentLeaves)->sortByDesc('date')->take(10)->values();

        return response()->json($activities);
    }
}
