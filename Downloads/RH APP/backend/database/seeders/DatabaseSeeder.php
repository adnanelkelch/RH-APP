<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Employee;
use App\Models\Department;
use App\Models\Attendance;
use App\Models\LeaveRequest;
use App\Models\Payroll;
use App\Models\PerformanceReview;
use App\Models\JobPosting;
use App\Models\JobApplication;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@hrpro.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        $hr = User::create([
            'name' => 'RH User',
            'email' => 'rh@hrpro.com',
            'password' => Hash::make('123456'),
            'role' => 'hr',
        ]);

        $manager = User::create([
            'name' => 'John Manager',
            'email' => 'manager@hrpro.com',
            'password' => Hash::make('password'),
            'role' => 'manager',
        ]);

        $departments = [
            ['name' => 'Engineering', 'description' => 'Software Development & IT'],
            ['name' => 'Human Resources', 'description' => 'People & Culture'],
            ['name' => 'Marketing', 'description' => 'Brand & Growth'],
            ['name' => 'Finance', 'description' => 'Accounting & Financial Planning'],
            ['name' => 'Sales', 'description' => 'Revenue & Client Relations'],
            ['name' => 'Operations', 'description' => 'Business Operations & Logistics'],
        ];

        foreach ($departments as $dept) {
            Department::create($dept);
        }

        $employees = [
            ['first_name' => 'Ahmed', 'last_name' => 'Benali', 'email' => 'ahmed@hrpro.com', 'position' => 'Senior Developer', 'department_id' => 1, 'salary' => 85000, 'user_id' => null],
            ['first_name' => 'Fatima', 'last_name' => 'Zahra', 'email' => 'fatima@hrpro.com', 'position' => 'HR Specialist', 'department_id' => 2, 'salary' => 55000, 'user_id' => $hr->id],
            ['first_name' => 'Youssef', 'last_name' => 'Amrani', 'email' => 'youssef@hrpro.com', 'position' => 'Marketing Manager', 'department_id' => 3, 'salary' => 72000, 'user_id' => null],
            ['first_name' => 'Khadija', 'last_name' => 'Moussaoui', 'email' => 'khadija@hrpro.com', 'position' => 'Financial Analyst', 'department_id' => 4, 'salary' => 65000, 'user_id' => null],
            ['first_name' => 'Omar', 'last_name' => 'Tazi', 'email' => 'omar@hrpro.com', 'position' => 'Sales Lead', 'department_id' => 5, 'salary' => 68000, 'user_id' => null],
            ['first_name' => 'Sara', 'last_name' => 'Elhami', 'email' => 'sara@hrpro.com', 'position' => 'DevOps Engineer', 'department_id' => 1, 'salary' => 78000, 'user_id' => null],
            ['first_name' => 'Mohamed', 'last_name' => 'Rachidi', 'email' => 'mohamed@hrpro.com', 'position' => 'Project Manager', 'department_id' => 6, 'salary' => 75000, 'user_id' => $manager->id],
            ['first_name' => 'Amina', 'last_name' => 'Fassi', 'email' => 'amina@hrpro.com', 'position' => 'UX Designer', 'department_id' => 1, 'salary' => 62000, 'user_id' => null],
            ['first_name' => 'Hassan', 'last_name' => 'Benjelloun', 'email' => 'hassan@hrpro.com', 'position' => 'Data Analyst', 'department_id' => 4, 'salary' => 58000, 'user_id' => null],
            ['first_name' => 'Layla', 'last_name' => 'Cherkaoui', 'email' => 'layla@hrpro.com', 'position' => 'Content Strategist', 'department_id' => 3, 'salary' => 52000, 'user_id' => null],
            ['first_name' => 'Rachid', 'last_name' => 'Alaoui', 'email' => 'rachid@hrpro.com', 'position' => 'Backend Developer', 'department_id' => 1, 'salary' => 70000, 'user_id' => null],
            ['first_name' => 'Nadia', 'last_name' => 'Berrada', 'email' => 'nadia@hrpro.com', 'position' => 'Operations Coordinator', 'department_id' => 6, 'salary' => 48000, 'user_id' => null],
        ];

        foreach ($employees as $i => $emp) {
            $emp['employee_id'] = 'EMP-' . str_pad($i + 1, 5, '0', STR_PAD_LEFT);
            $emp['hire_date'] = Carbon::now()->subMonths(rand(1, 36))->format('Y-m-d');
            $emp['phone'] = '+212 6' . rand(10000000, 99999999);
            $emp['gender'] = in_array($emp['first_name'], ['Ahmed', 'Youssef', 'Omar', 'Mohamed', 'Hassan', 'Rachid']) ? 'male' : 'female';
            $emp['employment_type'] = 'full-time';
            $emp['status'] = 'active';
            $emp['country'] = 'Morocco';
            $emp['city'] = ['Casablanca', 'Rabat', 'Marrakech', 'Tangier', 'Fez'][rand(0, 4)];
            Employee::create($emp);
        }

        foreach (Employee::all() as $employee) {
            for ($d = 6; $d >= 0; $d--) {
                $date = Carbon::today()->subDays($d);
                if ($date->isWeekend()) continue;

                $status = rand(1, 10) > 2 ? 'present' : (rand(0, 1) ? 'late' : 'absent');
                $clockIn = $date->copy()->setHour(rand(8, 9))->setMinute(rand(0, 59));
                $clockOut = $clockIn->copy()->addHours(rand(7, 10));
                $hoursWorked = $clockOut->diffInMinutes($clockIn) / 60;

                Attendance::create([
                    'employee_id' => $employee->id,
                    'date' => $date,
                    'clock_in' => $status !== 'absent' ? $clockIn : null,
                    'clock_out' => $status !== 'absent' ? $clockOut : null,
                    'status' => $status,
                    'hours_worked' => $status !== 'absent' ? round($hoursWorked, 2) : 0,
                    'overtime_hours' => $status !== 'absent' ? max(0, round($hoursWorked - 8, 2)) : 0,
                ]);
            }
        }

        $leaveTypes = ['annual', 'sick', 'personal'];
        foreach (Employee::take(6)->get() as $employee) {
            LeaveRequest::create([
                'employee_id' => $employee->id,
                'type' => $leaveTypes[array_rand($leaveTypes)],
                'start_date' => Carbon::now()->addDays(rand(1, 30)),
                'end_date' => Carbon::now()->addDays(rand(31, 45)),
                'reason' => 'Personal reasons',
                'status' => ['pending', 'approved', 'rejected'][rand(0, 2)],
            ]);
        }

        foreach (Employee::all() as $employee) {
            for ($m = 2; $m >= 0; $m--) {
                $start = Carbon::now()->subMonths($m)->startOfMonth();
                $end = Carbon::now()->subMonths($m)->endOfMonth();
                $salary = $employee->salary / 12;
                $tax = $salary * 0.1;

                Payroll::create([
                    'employee_id' => $employee->id,
                    'pay_period_start' => $start,
                    'pay_period_end' => $end,
                    'basic_salary' => $salary,
                    'overtime_pay' => rand(0, 500),
                    'bonus' => rand(0, 1000),
                    'deductions' => rand(0, 200),
                    'tax' => $tax,
                    'net_salary' => $salary - $tax + rand(0, 500) - rand(0, 200),
                    'status' => $m > 0 ? 'paid' : 'pending',
                    'paid_at' => $m > 0 ? $end : null,
                ]);
            }
        }

        foreach (Employee::take(8)->get() as $employee) {
            PerformanceReview::create([
                'employee_id' => $employee->id,
                'reviewer_id' => $admin->id,
                'review_period' => 'Q' . rand(1, 4) . ' 2025',
                'rating' => rand(25, 50) / 10,
                'goals' => ['Improve technical skills', 'Lead a team project', 'Complete certifications'],
                'achievements' => ['Delivered project on time', 'Mentored junior developers'],
                'areas_of_improvement' => ['Communication skills', 'Time management'],
                'comments' => 'Good overall performance with room for growth.',
                'status' => 'reviewed',
            ]);
        }

        $jobPostings = [
            ['title' => 'Full Stack Developer', 'department_id' => 1, 'description' => 'We are looking for an experienced Full Stack Developer.', 'employment_type' => 'full-time', 'salary_min' => 60000, 'salary_max' => 90000, 'location' => 'Casablanca', 'posted_by' => $hr->id, 'requirements' => ['React', 'Node.js', 'PostgreSQL', '3+ years experience'], 'status' => 'open', 'closing_date' => Carbon::now()->addDays(30)],
            ['title' => 'Marketing Specialist', 'department_id' => 3, 'description' => 'Join our marketing team to drive brand awareness.', 'employment_type' => 'full-time', 'salary_min' => 40000, 'salary_max' => 60000, 'location' => 'Rabat', 'posted_by' => $hr->id, 'requirements' => ['Digital Marketing', 'SEO', 'Content Strategy'], 'status' => 'open', 'closing_date' => Carbon::now()->addDays(45)],
            ['title' => 'Junior Data Analyst', 'department_id' => 4, 'description' => 'Entry-level data analyst position.', 'employment_type' => 'full-time', 'salary_min' => 35000, 'salary_max' => 50000, 'location' => 'Casablanca', 'posted_by' => $hr->id, 'requirements' => ['SQL', 'Excel', 'Python basics'], 'status' => 'open', 'closing_date' => Carbon::now()->addDays(20)],
        ];

        foreach ($jobPostings as $job) {
            $jp = JobPosting::create($job);
            for ($a = 0; $a < rand(3, 8); $a++) {
                JobApplication::create([
                    'job_posting_id' => $jp->id,
                    'applicant_name' => fake()->name(),
                    'applicant_email' => fake()->email(),
                    'phone' => fake()->phoneNumber(),
                    'cover_letter' => fake()->paragraph(3),
                    'status' => ['received', 'screening', 'interview', 'offered'][rand(0, 3)],
                ]);
            }
        }
    }
}
