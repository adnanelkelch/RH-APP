<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PerformanceReview extends Model
{
    use HasFactory;

    protected $fillable = [
        'employee_id', 'reviewer_id', 'review_period', 'rating',
        'goals', 'smart_goals', 'kpis', 'peer_reviews', 'achievements',
        'areas_of_improvement', 'comments', 'status',
    ];

    protected function casts(): array
    {
        return [
            'rating' => 'decimal:1',
            'goals' => 'array',
            'smart_goals' => 'array',
            'kpis' => 'array',
            'peer_reviews' => 'array',
            'achievements' => 'array',
            'areas_of_improvement' => 'array',
        ];
    }

    public function employee()
    {
        return $this->belongsTo(Employee::class);
    }

    public function reviewer()
    {
        return $this->belongsTo(User::class, 'reviewer_id');
    }
}
