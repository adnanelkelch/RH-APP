<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JobPosting;
use App\Models\JobApplication;
use Illuminate\Http\Request;

class RecruitmentController extends Controller
{
    public function indexJobs(Request $request)
    {
        $query = JobPosting::with(['department', 'postedBy'])->withCount('applications');

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        return response()->json($query->latest()->paginate(15));
    }

    public function storeJob(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'department_id' => 'nullable|exists:departments,id',
            'description' => 'required|string',
            'requirements' => 'nullable|array',
            'location' => 'nullable|string',
            'employment_type' => 'required|in:full-time,part-time,contract,intern',
            'salary_min' => 'nullable|numeric|min:0',
            'salary_max' => 'nullable|numeric|min:0',
            'closing_date' => 'nullable|date',
        ]);

        $validated['posted_by'] = $request->user()->id;

        $job = JobPosting::create($validated);

        return response()->json($job->load('department'), 201);
    }

    public function showJob(JobPosting $jobPosting)
    {
        return response()->json($jobPosting->load(['department', 'applications', 'postedBy']));
    }

    public function updateJob(Request $request, JobPosting $jobPosting)
    {
        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'department_id' => 'nullable|exists:departments,id',
            'description' => 'sometimes|string',
            'requirements' => 'nullable|array',
            'location' => 'nullable|string',
            'employment_type' => 'sometimes|in:full-time,part-time,contract,intern',
            'salary_min' => 'nullable|numeric|min:0',
            'salary_max' => 'nullable|numeric|min:0',
            'status' => 'sometimes|in:open,closed,filled',
            'closing_date' => 'nullable|date',
        ]);

        $jobPosting->update($validated);

        return response()->json($jobPosting);
    }

    public function indexApplications(Request $request, JobPosting $jobPosting)
    {
        return response()->json($jobPosting->applications()->paginate(15));
    }

    public function storeApplication(Request $request, JobPosting $jobPosting)
    {
        $validated = $request->validate([
            'applicant_name' => 'required|string|max:255',
            'applicant_email' => 'required|email',
            'phone' => 'nullable|string',
            'cover_letter' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        $validated['job_posting_id'] = $jobPosting->id;

        $application = JobApplication::create($validated);

        return response()->json($application, 201);
    }

    public function updateApplication(Request $request, JobApplication $application)
    {
        $validated = $request->validate([
            'status' => 'required|in:received,screening,interview,offered,hired,rejected',
            'interview_date' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);

        $application->update($validated);

        return response()->json($application);
    }
}
