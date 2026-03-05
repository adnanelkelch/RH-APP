<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JobPosting extends Model
{
    use HasFactory;

    protected $fillable = [
        'title', 'department_id', 'description', 'requirements',
        'location', 'employment_type', 'salary_min', 'salary_max',
        'status', 'posted_by', 'closing_date',
    ];

    protected function casts(): array
    {
        return [
            'requirements' => 'array',
            'salary_min' => 'decimal:2',
            'salary_max' => 'decimal:2',
            'closing_date' => 'date',
        ];
    }

    public function department()
    {
        return $this->belongsTo(Department::class);
    }

    public function applications()
    {
        return $this->hasMany(JobApplication::class);
    }

    public function postedBy()
    {
        return $this->belongsTo(User::class, 'posted_by');
    }
}
