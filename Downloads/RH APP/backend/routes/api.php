<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Api\DepartmentController;
use App\Http\Controllers\Api\AttendanceController;
use App\Http\Controllers\Api\LeaveRequestController;
use App\Http\Controllers\Api\PayrollController;
use App\Http\Controllers\Api\PerformanceReviewController;
use App\Http\Controllers\Api\RecruitmentController;
use App\Http\Controllers\Api\DashboardController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    Route::apiResource('employees', EmployeeController::class);
    Route::apiResource('departments', DepartmentController::class);

    Route::get('/attendances', [AttendanceController::class, 'index']);
    Route::post('/attendances', [AttendanceController::class, 'store']);
    Route::post('/attendances/clock-in', [AttendanceController::class, 'clockIn']);
    Route::post('/attendances/clock-out', [AttendanceController::class, 'clockOut']);

    Route::get('/leave-requests', [LeaveRequestController::class, 'index']);
    Route::post('/leave-requests', [LeaveRequestController::class, 'store']);
    Route::post('/leave-requests/{leaveRequest}/approve', [LeaveRequestController::class, 'approve']);
    Route::post('/leave-requests/{leaveRequest}/reject', [LeaveRequestController::class, 'reject']);

    Route::get('/payrolls', [PayrollController::class, 'index']);
    Route::post('/payrolls', [PayrollController::class, 'store']);
    Route::get('/payrolls/{payroll}', [PayrollController::class, 'show']);
    Route::post('/payrolls/{payroll}/pay', [PayrollController::class, 'markAsPaid']);

    Route::apiResource('performance-reviews', PerformanceReviewController::class)->except(['destroy']);

    Route::get('/jobs', [RecruitmentController::class, 'indexJobs']);
    Route::post('/jobs', [RecruitmentController::class, 'storeJob']);
    Route::get('/jobs/{jobPosting}', [RecruitmentController::class, 'showJob']);
    Route::put('/jobs/{jobPosting}', [RecruitmentController::class, 'updateJob']);
    Route::get('/jobs/{jobPosting}/applications', [RecruitmentController::class, 'indexApplications']);
    Route::post('/jobs/{jobPosting}/applications', [RecruitmentController::class, 'storeApplication']);
    Route::put('/applications/{application}', [RecruitmentController::class, 'updateApplication']);

    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
    Route::get('/dashboard/attendance-overview', [DashboardController::class, 'attendanceOverview']);
    Route::get('/dashboard/department-distribution', [DashboardController::class, 'departmentDistribution']);
    Route::get('/dashboard/payroll-summary', [DashboardController::class, 'payrollSummary']);
    Route::get('/dashboard/recent-activities', [DashboardController::class, 'recentActivities']);
});
