<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PerformanceReview;
use Illuminate\Http\Request;

class PerformanceReviewController extends Controller
{
    public function index(Request $request)
    {
        $query = PerformanceReview::with(['employee', 'reviewer']);

        if ($request->has('employee_id')) {
            $query->where('employee_id', $request->employee_id);
        }

        return response()->json($query->latest()->paginate(15));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'review_period' => 'required|string',
            'rating' => 'required|numeric|min:0|max:5',
            'goals' => 'nullable|array',
            'smart_goals' => 'nullable|array',
            'kpis' => 'nullable|array',
            'peer_reviews' => 'nullable|array',
            'achievements' => 'nullable|array',
            'areas_of_improvement' => 'nullable|array',
            'comments' => 'nullable|string',
        ]);

        $validated['reviewer_id'] = $request->user()->id;

        $review = PerformanceReview::create($validated);

        return response()->json($review->load(['employee', 'reviewer']), 201);
    }

    public function show(PerformanceReview $performanceReview)
    {
        return response()->json($performanceReview->load(['employee', 'reviewer']));
    }

    public function update(Request $request, PerformanceReview $performanceReview)
    {
        $validated = $request->validate([
            'rating' => 'sometimes|numeric|min:0|max:5',
            'goals' => 'nullable|array',
            'smart_goals' => 'nullable|array',
            'kpis' => 'nullable|array',
            'peer_reviews' => 'nullable|array',
            'achievements' => 'nullable|array',
            'areas_of_improvement' => 'nullable|array',
            'comments' => 'nullable|string',
            'status' => 'sometimes|in:draft,submitted,reviewed',
        ]);

        $performanceReview->update($validated);

        return response()->json($performanceReview->load(['employee', 'reviewer']));
    }
}
