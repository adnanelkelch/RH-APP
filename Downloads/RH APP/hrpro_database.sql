-- HRPro Manager Database
-- MySQL dump for phpMyAdmin import
-- Generated on 2026-02-25 12:41:46

SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
SET time_zone = '+00:00';
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS `hrpro` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `hrpro`;

-- --------------------------------------------------------
-- Table: users
-- --------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `email_verified_at` TIMESTAMP NULL DEFAULT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(255) NOT NULL DEFAULT 'employee',
  `avatar` VARCHAR(255) NULL DEFAULT NULL,
  `remember_token` VARCHAR(100) NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: password_reset_tokens
-- --------------------------------------------------------
DROP TABLE IF EXISTS `password_reset_tokens`;
CREATE TABLE `password_reset_tokens` (
  `email` VARCHAR(255) NOT NULL,
  `token` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: sessions
-- --------------------------------------------------------
DROP TABLE IF EXISTS `sessions`;
CREATE TABLE `sessions` (
  `id` VARCHAR(255) NOT NULL,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `ip_address` VARCHAR(45) NULL DEFAULT NULL,
  `user_agent` TEXT NULL DEFAULT NULL,
  `payload` LONGTEXT NOT NULL,
  `last_activity` INT NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: cache
-- --------------------------------------------------------
DROP TABLE IF EXISTS `cache`;
CREATE TABLE `cache` (
  `key` VARCHAR(255) NOT NULL,
  `value` MEDIUMTEXT NOT NULL,
  `expiration` INT NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: cache_locks
-- --------------------------------------------------------
DROP TABLE IF EXISTS `cache_locks`;
CREATE TABLE `cache_locks` (
  `key` VARCHAR(255) NOT NULL,
  `owner` VARCHAR(255) NOT NULL,
  `expiration` INT NOT NULL,
  PRIMARY KEY (`key`),
  KEY `cache_locks_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: jobs
-- --------------------------------------------------------
DROP TABLE IF EXISTS `jobs`;
CREATE TABLE `jobs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `queue` VARCHAR(255) NOT NULL,
  `payload` LONGTEXT NOT NULL,
  `attempts` TINYINT UNSIGNED NOT NULL,
  `reserved_at` INT UNSIGNED NULL DEFAULT NULL,
  `available_at` INT UNSIGNED NOT NULL,
  `created_at` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`id`),
  KEY `jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: job_batches
-- --------------------------------------------------------
DROP TABLE IF EXISTS `job_batches`;
CREATE TABLE `job_batches` (
  `id` VARCHAR(255) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `total_jobs` INT NOT NULL,
  `pending_jobs` INT NOT NULL,
  `failed_jobs` INT NOT NULL,
  `failed_job_ids` LONGTEXT NOT NULL,
  `options` MEDIUMTEXT NULL DEFAULT NULL,
  `cancelled_at` INT NULL DEFAULT NULL,
  `created_at` INT NOT NULL,
  `finished_at` INT NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: failed_jobs
-- --------------------------------------------------------
DROP TABLE IF EXISTS `failed_jobs`;
CREATE TABLE `failed_jobs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `uuid` VARCHAR(255) NOT NULL,
  `connection` TEXT NOT NULL,
  `queue` TEXT NOT NULL,
  `payload` LONGTEXT NOT NULL,
  `exception` LONGTEXT NOT NULL,
  `failed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: departments
-- --------------------------------------------------------
DROP TABLE IF EXISTS `departments`;
CREATE TABLE `departments` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `description` TEXT NULL DEFAULT NULL,
  `manager_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: employees
-- --------------------------------------------------------
DROP TABLE IF EXISTS `employees`;
CREATE TABLE `employees` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `employee_id` VARCHAR(255) NOT NULL,
  `first_name` VARCHAR(255) NOT NULL,
  `last_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(255) NULL DEFAULT NULL,
  `date_of_birth` DATE NULL DEFAULT NULL,
  `gender` VARCHAR(255) NULL DEFAULT NULL,
  `address` TEXT NULL DEFAULT NULL,
  `city` VARCHAR(255) NULL DEFAULT NULL,
  `state` VARCHAR(255) NULL DEFAULT NULL,
  `zip_code` VARCHAR(255) NULL DEFAULT NULL,
  `country` VARCHAR(255) NOT NULL DEFAULT 'Morocco',
  `department_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `position` VARCHAR(255) NOT NULL,
  `hire_date` DATE NOT NULL,
  `salary` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `employment_type` VARCHAR(255) NOT NULL DEFAULT 'full-time',
  `status` VARCHAR(255) NOT NULL DEFAULT 'active',
  `emergency_contact_name` VARCHAR(255) NULL DEFAULT NULL,
  `emergency_contact_phone` VARCHAR(255) NULL DEFAULT NULL,
  `avatar` VARCHAR(255) NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `employees_employee_id_unique` (`employee_id`),
  UNIQUE KEY `employees_email_unique` (`email`),
  KEY `employees_user_id_foreign` (`user_id`),
  KEY `employees_department_id_foreign` (`department_id`),
  CONSTRAINT `employees_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  CONSTRAINT `employees_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: attendances
-- --------------------------------------------------------
DROP TABLE IF EXISTS `attendances`;
CREATE TABLE `attendances` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `employee_id` BIGINT UNSIGNED NOT NULL,
  `date` DATE NOT NULL,
  `clock_in` DATETIME NULL DEFAULT NULL,
  `clock_out` DATETIME NULL DEFAULT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'present',
  `hours_worked` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `overtime_hours` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `notes` TEXT NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `attendances_employee_id_foreign` (`employee_id`),
  CONSTRAINT `attendances_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: leave_requests
-- --------------------------------------------------------
DROP TABLE IF EXISTS `leave_requests`;
CREATE TABLE `leave_requests` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `employee_id` BIGINT UNSIGNED NOT NULL,
  `type` VARCHAR(255) NOT NULL,
  `start_date` DATE NOT NULL,
  `end_date` DATE NOT NULL,
  `reason` TEXT NULL DEFAULT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'pending',
  `approved_by` BIGINT UNSIGNED NULL DEFAULT NULL,
  `approved_at` DATETIME NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `leave_requests_employee_id_foreign` (`employee_id`),
  KEY `leave_requests_approved_by_foreign` (`approved_by`),
  CONSTRAINT `leave_requests_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE,
  CONSTRAINT `leave_requests_approved_by_foreign` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: payrolls
-- --------------------------------------------------------
DROP TABLE IF EXISTS `payrolls`;
CREATE TABLE `payrolls` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `employee_id` BIGINT UNSIGNED NOT NULL,
  `pay_period_start` DATE NOT NULL,
  `pay_period_end` DATE NOT NULL,
  `basic_salary` DECIMAL(12,2) NOT NULL,
  `overtime_pay` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `bonus` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `deductions` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `tax` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `net_salary` DECIMAL(12,2) NOT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'pending',
  `paid_at` DATETIME NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `payrolls_employee_id_foreign` (`employee_id`),
  CONSTRAINT `payrolls_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: performance_reviews
-- --------------------------------------------------------
DROP TABLE IF EXISTS `performance_reviews`;
CREATE TABLE `performance_reviews` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `employee_id` BIGINT UNSIGNED NOT NULL,
  `reviewer_id` BIGINT UNSIGNED NOT NULL,
  `review_period` VARCHAR(255) NOT NULL,
  `rating` DECIMAL(3,1) NOT NULL DEFAULT 0.0,
  `goals` JSON NULL DEFAULT NULL,
  `achievements` JSON NULL DEFAULT NULL,
  `areas_of_improvement` JSON NULL DEFAULT NULL,
  `comments` TEXT NULL DEFAULT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'draft',
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `performance_reviews_employee_id_foreign` (`employee_id`),
  KEY `performance_reviews_reviewer_id_foreign` (`reviewer_id`),
  CONSTRAINT `performance_reviews_employee_id_foreign` FOREIGN KEY (`employee_id`) REFERENCES `employees` (`id`) ON DELETE CASCADE,
  CONSTRAINT `performance_reviews_reviewer_id_foreign` FOREIGN KEY (`reviewer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: job_postings
-- --------------------------------------------------------
DROP TABLE IF EXISTS `job_postings`;
CREATE TABLE `job_postings` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `department_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `description` TEXT NOT NULL,
  `requirements` JSON NULL DEFAULT NULL,
  `location` VARCHAR(255) NULL DEFAULT NULL,
  `employment_type` VARCHAR(255) NOT NULL DEFAULT 'full-time',
  `salary_min` DECIMAL(12,2) NULL DEFAULT NULL,
  `salary_max` DECIMAL(12,2) NULL DEFAULT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'open',
  `posted_by` BIGINT UNSIGNED NOT NULL,
  `closing_date` DATE NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `job_postings_department_id_foreign` (`department_id`),
  KEY `job_postings_posted_by_foreign` (`posted_by`),
  CONSTRAINT `job_postings_department_id_foreign` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`) ON DELETE SET NULL,
  CONSTRAINT `job_postings_posted_by_foreign` FOREIGN KEY (`posted_by`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: job_applications
-- --------------------------------------------------------
DROP TABLE IF EXISTS `job_applications`;
CREATE TABLE `job_applications` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `job_posting_id` BIGINT UNSIGNED NOT NULL,
  `applicant_name` VARCHAR(255) NOT NULL,
  `applicant_email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(255) NULL DEFAULT NULL,
  `resume_path` VARCHAR(255) NULL DEFAULT NULL,
  `cover_letter` TEXT NULL DEFAULT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'received',
  `interview_date` DATETIME NULL DEFAULT NULL,
  `notes` TEXT NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `job_applications_job_posting_id_foreign` (`job_posting_id`),
  CONSTRAINT `job_applications_job_posting_id_foreign` FOREIGN KEY (`job_posting_id`) REFERENCES `job_postings` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: personal_access_tokens
-- --------------------------------------------------------
DROP TABLE IF EXISTS `personal_access_tokens`;
CREATE TABLE `personal_access_tokens` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `tokenable_type` VARCHAR(255) NOT NULL,
  `tokenable_id` BIGINT UNSIGNED NOT NULL,
  `name` TEXT NOT NULL,
  `token` VARCHAR(64) NOT NULL,
  `abilities` TEXT NULL DEFAULT NULL,
  `last_used_at` TIMESTAMP NULL DEFAULT NULL,
  `expires_at` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`, `tokenable_id`),
  KEY `personal_access_tokens_expires_at_index` (`expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table: migrations (Laravel internal)
-- --------------------------------------------------------
DROP TABLE IF EXISTS `migrations`;
CREATE TABLE `migrations` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `migration` VARCHAR(255) NOT NULL,
  `batch` INT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `migrations` (`migration`, `batch`) VALUES
('0001_01_01_000000_create_users_table', 1),
('0001_01_01_000001_create_cache_table', 1),
('0001_01_01_000002_create_jobs_table', 1),
('2024_01_01_000001_add_role_to_users_table', 1),
('2024_01_01_000002_create_departments_table', 1),
('2024_01_01_000003_create_employees_table', 1),
('2024_01_01_000004_create_attendances_table', 1),
('2024_01_01_000005_create_leave_requests_table', 1),
('2024_01_01_000006_create_payrolls_table', 1),
('2024_01_01_000007_create_performance_reviews_table', 1),
('2024_01_01_000008_create_job_postings_table', 1),
('2024_01_01_000009_create_job_applications_table', 1),
('2026_02_25_120911_create_personal_access_tokens_table', 1);


-- --------------------------------------------------------
-- Data for table: users
-- --------------------------------------------------------
INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `role`, `avatar`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Admin User', 'admin@hrpro.com', NULL, '$2y$12$va7y9CKiBlAfUYuIc3tduOyIepYbktwwktoJn1bFDf9WZd5LQPdQG', 'admin', NULL, NULL, '2026-02-25 12:37:32', '2026-02-25 12:37:32'),
(2, 'HR Manager', 'hr@hrpro.com', NULL, '$2y$12$D6lEgNsCx.byARChmFJm1eNhjpmL9QFeBKj37P0TpHocm725EIBV.', 'hr', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, 'John Manager', 'manager@hrpro.com', NULL, '$2y$12$YvYUnHfYos96AizSL1TnEuq1iuG7onCWSajkgbE/sj5f2baIcztzG', 'manager', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- --------------------------------------------------------
-- Data for table: departments
-- --------------------------------------------------------
INSERT INTO `departments` (`id`, `name`, `description`, `manager_id`, `created_at`, `updated_at`) VALUES
(1, 'Engineering', 'Software Development & IT', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(2, 'Human Resources', 'People & Culture', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, 'Marketing', 'Brand & Growth', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(4, 'Finance', 'Accounting & Financial Planning', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(5, 'Sales', 'Revenue & Client Relations', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(6, 'Operations', 'Business Operations & Logistics', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- --------------------------------------------------------
-- Data for table: employees
-- --------------------------------------------------------
INSERT INTO `employees` (`id`, `user_id`, `employee_id`, `first_name`, `last_name`, `email`, `phone`, `date_of_birth`, `gender`, `address`, `city`, `state`, `zip_code`, `country`, `department_id`, `position`, `hire_date`, `salary`, `employment_type`, `status`, `emergency_contact_name`, `emergency_contact_phone`, `avatar`, `created_at`, `updated_at`) VALUES
(1, NULL, 'EMP-00001', 'Ahmed', 'Benali', 'ahmed@hrpro.com', '+212 687550237', NULL, 'male', NULL, 'Fez', NULL, NULL, 'Morocco', 1, 'Senior Developer', '2023-11-25 00:00:00', 85000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(2, 2, 'EMP-00002', 'Fatima', 'Zahra', 'fatima@hrpro.com', '+212 662293075', NULL, 'female', NULL, 'Fez', NULL, NULL, 'Morocco', 2, 'HR Specialist', '2025-05-25 00:00:00', 55000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, NULL, 'EMP-00003', 'Youssef', 'Amrani', 'youssef@hrpro.com', '+212 691098651', NULL, 'male', NULL, 'Marrakech', NULL, NULL, 'Morocco', 3, 'Marketing Manager', '2025-02-25 00:00:00', 72000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(4, NULL, 'EMP-00004', 'Khadija', 'Moussaoui', 'khadija@hrpro.com', '+212 676199501', NULL, 'female', NULL, 'Marrakech', NULL, NULL, 'Morocco', 4, 'Financial Analyst', '2025-02-25 00:00:00', 65000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(5, NULL, 'EMP-00005', 'Omar', 'Tazi', 'omar@hrpro.com', '+212 621120025', NULL, 'male', NULL, 'Tangier', NULL, NULL, 'Morocco', 5, 'Sales Lead', '2024-10-25 00:00:00', 68000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(6, NULL, 'EMP-00006', 'Sara', 'Elhami', 'sara@hrpro.com', '+212 610339344', NULL, 'female', NULL, 'Fez', NULL, NULL, 'Morocco', 1, 'DevOps Engineer', '2024-10-25 00:00:00', 78000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(7, 3, 'EMP-00007', 'Mohamed', 'Rachidi', 'mohamed@hrpro.com', '+212 666198825', NULL, 'male', NULL, 'Marrakech', NULL, NULL, 'Morocco', 6, 'Project Manager', '2025-01-25 00:00:00', 75000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(8, NULL, 'EMP-00008', 'Amina', 'Fassi', 'amina@hrpro.com', '+212 680448736', NULL, 'female', NULL, 'Rabat', NULL, NULL, 'Morocco', 1, 'UX Designer', '2023-05-25 00:00:00', 62000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(9, NULL, 'EMP-00009', 'Hassan', 'Benjelloun', 'hassan@hrpro.com', '+212 692331599', NULL, 'male', NULL, 'Marrakech', NULL, NULL, 'Morocco', 4, 'Data Analyst', '2024-06-25 00:00:00', 58000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(10, NULL, 'EMP-00010', 'Layla', 'Cherkaoui', 'layla@hrpro.com', '+212 669692998', NULL, 'female', NULL, 'Marrakech', NULL, NULL, 'Morocco', 3, 'Content Strategist', '2023-07-25 00:00:00', 52000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(11, NULL, 'EMP-00011', 'Rachid', 'Alaoui', 'rachid@hrpro.com', '+212 685872537', NULL, 'male', NULL, 'Tangier', NULL, NULL, 'Morocco', 1, 'Backend Developer', '2025-02-25 00:00:00', 70000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(12, NULL, 'EMP-00012', 'Nadia', 'Berrada', 'nadia@hrpro.com', '+212 614538079', NULL, 'female', NULL, 'Casablanca', NULL, NULL, 'Morocco', 6, 'Operations Coordinator', '2026-01-25 00:00:00', 48000, 'full-time', 'active', NULL, NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- --------------------------------------------------------
-- Data for table: attendances
-- --------------------------------------------------------
INSERT INTO `attendances` (`id`, `employee_id`, `date`, `clock_in`, `clock_out`, `status`, `hours_worked`, `overtime_hours`, `notes`, `created_at`, `updated_at`) VALUES
(1, '1', '2026-02-19 00:00:00', '2026-02-19 09:29:00', '2026-02-19 18:29:00', 'late', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(2, '1', '2026-02-20 00:00:00', '2026-02-20 09:50:00', '2026-02-20 18:50:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, '1', '2026-02-23 00:00:00', '2026-02-23 08:14:00', '2026-02-23 15:14:00', 'late', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(4, '1', '2026-02-24 00:00:00', '2026-02-24 09:33:00', '2026-02-24 19:33:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(5, '1', '2026-02-25 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(6, '2', '2026-02-19 00:00:00', '2026-02-19 09:32:00', '2026-02-19 18:32:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(7, '2', '2026-02-20 00:00:00', '2026-02-20 09:39:00', '2026-02-20 19:39:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(8, '2', '2026-02-23 00:00:00', '2026-02-23 09:15:00', '2026-02-23 16:15:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(9, '2', '2026-02-24 00:00:00', '2026-02-24 08:48:00', '2026-02-24 15:48:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(10, '2', '2026-02-25 00:00:00', '2026-02-25 08:58:00', '2026-02-25 16:58:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(11, '3', '2026-02-19 00:00:00', '2026-02-19 08:04:00', '2026-02-19 18:04:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(12, '3', '2026-02-20 00:00:00', '2026-02-20 08:13:00', '2026-02-20 15:13:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(13, '3', '2026-02-23 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(14, '3', '2026-02-24 00:00:00', '2026-02-24 08:37:00', '2026-02-24 18:37:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(15, '3', '2026-02-25 00:00:00', '2026-02-25 09:25:00', '2026-02-25 19:25:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(16, '4', '2026-02-19 00:00:00', '2026-02-19 08:04:00', '2026-02-19 16:04:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(17, '4', '2026-02-20 00:00:00', '2026-02-20 09:19:00', '2026-02-20 19:19:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(18, '4', '2026-02-23 00:00:00', '2026-02-23 08:43:00', '2026-02-23 17:43:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(19, '4', '2026-02-24 00:00:00', '2026-02-24 08:31:00', '2026-02-24 16:31:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(20, '4', '2026-02-25 00:00:00', '2026-02-25 09:30:00', '2026-02-25 19:30:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(21, '5', '2026-02-19 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(22, '5', '2026-02-20 00:00:00', '2026-02-20 09:25:00', '2026-02-20 16:25:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(23, '5', '2026-02-23 00:00:00', '2026-02-23 09:34:00', '2026-02-23 16:34:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(24, '5', '2026-02-24 00:00:00', '2026-02-24 09:28:00', '2026-02-24 16:28:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(25, '5', '2026-02-25 00:00:00', '2026-02-25 08:48:00', '2026-02-25 16:48:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(26, '6', '2026-02-19 00:00:00', '2026-02-19 09:29:00', '2026-02-19 16:29:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(27, '6', '2026-02-20 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(28, '6', '2026-02-23 00:00:00', '2026-02-23 08:12:00', '2026-02-23 17:12:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(29, '6', '2026-02-24 00:00:00', '2026-02-24 09:59:00', '2026-02-24 18:59:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(30, '6', '2026-02-25 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(31, '7', '2026-02-19 00:00:00', '2026-02-19 09:10:00', '2026-02-19 17:10:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(32, '7', '2026-02-20 00:00:00', '2026-02-20 09:52:00', '2026-02-20 16:52:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(33, '7', '2026-02-23 00:00:00', '2026-02-23 09:03:00', '2026-02-23 17:03:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(34, '7', '2026-02-24 00:00:00', '2026-02-24 08:05:00', '2026-02-24 16:05:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(35, '7', '2026-02-25 00:00:00', '2026-02-25 08:36:00', '2026-02-25 18:36:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(36, '8', '2026-02-19 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(37, '8', '2026-02-20 00:00:00', '2026-02-20 08:04:00', '2026-02-20 18:04:00', 'late', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(38, '8', '2026-02-23 00:00:00', '2026-02-23 09:13:00', '2026-02-23 16:13:00', 'late', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(39, '8', '2026-02-24 00:00:00', '2026-02-24 09:02:00', '2026-02-24 17:02:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(40, '8', '2026-02-25 00:00:00', '2026-02-25 09:05:00', '2026-02-25 18:05:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(41, '9', '2026-02-19 00:00:00', '2026-02-19 08:07:00', '2026-02-19 17:07:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(42, '9', '2026-02-20 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(43, '9', '2026-02-23 00:00:00', '2026-02-23 09:29:00', '2026-02-23 19:29:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(44, '9', '2026-02-24 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(45, '9', '2026-02-25 00:00:00', '2026-02-25 08:54:00', '2026-02-25 16:54:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(46, '10', '2026-02-19 00:00:00', '2026-02-19 09:47:00', '2026-02-19 18:47:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(47, '10', '2026-02-20 00:00:00', '2026-02-20 08:25:00', '2026-02-20 16:25:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(48, '10', '2026-02-23 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(49, '10', '2026-02-24 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(50, '10', '2026-02-25 00:00:00', '2026-02-25 08:56:00', '2026-02-25 17:56:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(51, '11', '2026-02-19 00:00:00', '2026-02-19 08:36:00', '2026-02-19 16:36:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(52, '11', '2026-02-20 00:00:00', '2026-02-20 09:10:00', '2026-02-20 19:10:00', 'present', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(53, '11', '2026-02-23 00:00:00', '2026-02-23 08:22:00', '2026-02-23 16:22:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(54, '11', '2026-02-24 00:00:00', '2026-02-24 08:16:00', '2026-02-24 17:16:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(55, '11', '2026-02-25 00:00:00', '2026-02-25 08:08:00', '2026-02-25 17:08:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(56, '12', '2026-02-19 00:00:00', NULL, NULL, 'absent', 0, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(57, '12', '2026-02-20 00:00:00', '2026-02-20 08:14:00', '2026-02-20 15:14:00', 'present', -7, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(58, '12', '2026-02-23 00:00:00', '2026-02-23 08:04:00', '2026-02-23 16:04:00', 'present', -8, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(59, '12', '2026-02-24 00:00:00', '2026-02-24 08:17:00', '2026-02-24 18:17:00', 'late', -10, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(60, '12', '2026-02-25 00:00:00', '2026-02-25 08:11:00', '2026-02-25 17:11:00', 'present', -9, 0, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- --------------------------------------------------------
-- Data for table: leave_requests
-- --------------------------------------------------------
INSERT INTO `leave_requests` (`id`, `employee_id`, `type`, `start_date`, `end_date`, `reason`, `status`, `approved_by`, `approved_at`, `created_at`, `updated_at`) VALUES
(1, '1', 'annual', '2026-03-04 12:37:33', '2026-04-08 12:37:33', 'Personal reasons', 'rejected', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(2, '2', 'sick', '2026-03-02 12:37:33', '2026-03-30 12:37:33', 'Personal reasons', 'approved', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, '3', 'personal', '2026-03-23 12:37:33', '2026-03-31 12:37:33', 'Personal reasons', 'pending', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(4, '4', 'personal', '2026-03-05 12:37:33', '2026-04-01 12:37:33', 'Personal reasons', 'approved', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(5, '5', 'personal', '2026-03-11 12:37:33', '2026-04-11 12:37:33', 'Personal reasons', 'approved', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(6, '6', 'sick', '2026-03-25 12:37:33', '2026-04-03 12:37:33', 'Personal reasons', 'rejected', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- --------------------------------------------------------
-- Data for table: payrolls
-- --------------------------------------------------------
INSERT INTO `payrolls` (`id`, `employee_id`, `pay_period_start`, `pay_period_end`, `basic_salary`, `overtime_pay`, `bonus`, `deductions`, `tax`, `net_salary`, `status`, `paid_at`, `created_at`, `updated_at`) VALUES
(1, '1', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 7083.3333333333, 129, 365, 188, 708.33333333333, 6671, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(2, '1', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 7083.3333333333, 440, 493, 107, 708.33333333333, 6387, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, '1', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 7083.3333333333, 157, 954, 195, 708.33333333333, 6524, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(4, '2', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 4583.3333333333, 486, 854, 133, 458.33333333333, 4555, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(5, '2', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 4583.3333333333, 126, 131, 115, 458.33333333333, 3948, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(6, '2', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 4583.3333333333, 296, 678, 71, 458.33333333333, 3949, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(7, '3', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 6000, 201, 234, 128, 600, 5661, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(8, '3', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 6000, 96, 574, 62, 600, 5818, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(9, '3', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 6000, 220, 490, 125, 600, 5432, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(10, '4', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 5416.6666666667, 281, 95, 121, 541.66666666667, 5066, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(11, '4', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 5416.6666666667, 82, 132, 79, 541.66666666667, 5242, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(12, '4', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 5416.6666666667, 118, 595, 60, 541.66666666667, 5090, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(13, '5', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 5666.6666666667, 441, 306, 91, 566.66666666667, 5119, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(14, '5', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 5666.6666666667, 233, 798, 56, 566.66666666667, 5284, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(15, '5', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 5666.6666666667, 128, 674, 77, 566.66666666667, 5414, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(16, '6', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 6500, 62, 754, 114, 650, 6110, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(17, '6', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 6500, 69, 967, 96, 650, 5916, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(18, '6', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 6500, 159, 23, 5, 650, 6178, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(19, '7', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 6250, 360, 171, 7, 625, 5738, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(20, '7', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 6250, 215, 113, 61, 625, 5545, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(21, '7', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 6250, 292, 653, 91, 625, 5767, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(22, '8', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 5166.6666666667, 96, 254, 41, 516.66666666667, 4727, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(23, '8', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 5166.6666666667, 373, 767, 60, 516.66666666667, 4707, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(24, '8', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 5166.6666666667, 457, 44, 162, 516.66666666667, 4668, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(25, '9', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 4833.3333333333, 234, 240, 176, 483.33333333333, 4558, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(26, '9', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 4833.3333333333, 349, 385, 157, 483.33333333333, 4513, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(27, '9', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 4833.3333333333, 221, 916, 148, 483.33333333333, 4383, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(28, '10', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 4333.3333333333, 86, 830, 179, 433.33333333333, 4018, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(29, '10', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 4333.3333333333, 333, 142, 30, 433.33333333333, 3837, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(30, '10', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 4333.3333333333, 80, 825, 143, 433.33333333333, 3914, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(31, '11', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 5833.3333333333, 459, 59, 15, 583.33333333333, 5262, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(32, '11', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 5833.3333333333, 142, 923, 174, 583.33333333333, 5180, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(33, '11', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 5833.3333333333, 406, 372, 41, 583.33333333333, 5336, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(34, '12', '2025-12-01 00:00:00', '2025-12-31 23:59:59', 4000, 186, 306, 140, 400, 3797, 'paid', '2025-12-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(35, '12', '2026-01-01 00:00:00', '2026-01-31 23:59:59', 4000, 266, 323, 127, 400, 3938, 'paid', '2026-01-31 23:59:59', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(36, '12', '2026-02-01 00:00:00', '2026-02-28 23:59:59', 4000, 366, 265, 11, 400, 3595, 'pending', NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- --------------------------------------------------------
-- Data for table: performance_reviews
-- --------------------------------------------------------
INSERT INTO `performance_reviews` (`id`, `employee_id`, `reviewer_id`, `review_period`, `rating`, `goals`, `achievements`, `areas_of_improvement`, `comments`, `status`, `created_at`, `updated_at`) VALUES
(1, '1', 1, 'Q4 2025', 5, '[\"Improve technical skills\",\"Lead a team project\",\"Complete certifications\"]', '[\"Delivered project on time\",\"Mentored junior developers\"]', '[\"Communication skills\",\"Time management\"]', 'Good overall performance with room for growth.', 'reviewed', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(2, '2', 1, 'Q3 2025', 3.7, '[\"Improve technical skills\",\"Lead a team project\",\"Complete certifications\"]', '[\"Delivered project on time\",\"Mentored junior developers\"]', '[\"Communication skills\",\"Time management\"]', 'Good overall performance with room for growth.', 'reviewed', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, '3', 1, 'Q2 2025', 3.2, '[\"Improve technical skills\",\"Lead a team project\",\"Complete certifications\"]', '[\"Delivered project on time\",\"Mentored junior developers\"]', '[\"Communication skills\",\"Time management\"]', 'Good overall performance with room for growth.', 'reviewed', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(4, '4', 1, 'Q2 2025', 2.5, '[\"Improve technical skills\",\"Lead a team project\",\"Complete certifications\"]', '[\"Delivered project on time\",\"Mentored junior developers\"]', '[\"Communication skills\",\"Time management\"]', 'Good overall performance with room for growth.', 'reviewed', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(5, '5', 1, 'Q3 2025', 4.6, '[\"Improve technical skills\",\"Lead a team project\",\"Complete certifications\"]', '[\"Delivered project on time\",\"Mentored junior developers\"]', '[\"Communication skills\",\"Time management\"]', 'Good overall performance with room for growth.', 'reviewed', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(6, '6', 1, 'Q4 2025', 4.4, '[\"Improve technical skills\",\"Lead a team project\",\"Complete certifications\"]', '[\"Delivered project on time\",\"Mentored junior developers\"]', '[\"Communication skills\",\"Time management\"]', 'Good overall performance with room for growth.', 'reviewed', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(7, '7', 1, 'Q4 2025', 4.3, '[\"Improve technical skills\",\"Lead a team project\",\"Complete certifications\"]', '[\"Delivered project on time\",\"Mentored junior developers\"]', '[\"Communication skills\",\"Time management\"]', 'Good overall performance with room for growth.', 'reviewed', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(8, '8', 1, 'Q2 2025', 3, '[\"Improve technical skills\",\"Lead a team project\",\"Complete certifications\"]', '[\"Delivered project on time\",\"Mentored junior developers\"]', '[\"Communication skills\",\"Time management\"]', 'Good overall performance with room for growth.', 'reviewed', '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- --------------------------------------------------------
-- Data for table: job_postings
-- --------------------------------------------------------
INSERT INTO `job_postings` (`id`, `title`, `department_id`, `description`, `requirements`, `location`, `employment_type`, `salary_min`, `salary_max`, `status`, `posted_by`, `closing_date`, `created_at`, `updated_at`) VALUES
(1, 'Full Stack Developer', 1, 'We are looking for an experienced Full Stack Developer.', '[\"React\",\"Node.js\",\"PostgreSQL\",\"3+ years experience\"]', 'Casablanca', 'full-time', 60000, 90000, 'open', 2, '2026-03-27 12:37:33', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(2, 'Marketing Specialist', 3, 'Join our marketing team to drive brand awareness.', '[\"Digital Marketing\",\"SEO\",\"Content Strategy\"]', 'Rabat', 'full-time', 40000, 60000, 'open', 2, '2026-04-11 12:37:33', '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, 'Junior Data Analyst', 4, 'Entry-level data analyst position.', '[\"SQL\",\"Excel\",\"Python basics\"]', 'Casablanca', 'full-time', 35000, 50000, 'open', 2, '2026-03-17 12:37:33', '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- --------------------------------------------------------
-- Data for table: job_applications
-- --------------------------------------------------------
INSERT INTO `job_applications` (`id`, `job_posting_id`, `applicant_name`, `applicant_email`, `phone`, `resume_path`, `cover_letter`, `status`, `interview_date`, `notes`, `created_at`, `updated_at`) VALUES
(1, 1, 'Isaac Considine', 'madaline.grimes@gmail.com', '+1.539.972.8867', NULL, 'Reiciendis voluptates ut aut. Id nulla illum sed natus.', 'screening', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(2, 1, 'Manuela Kris', 'samara53@gmail.com', '+1-352-946-9036', NULL, 'Qui sed quos enim illo quibusdam vitae et. Autem ipsum quo aspernatur eveniet quis error doloribus. Atque expedita nesciunt vel fugit est sit. Minima recusandae nisi id fugiat esse dolor placeat deserunt.', 'screening', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(3, 1, 'Carlotta Daugherty', 'tkuphal@williamson.info', '(612) 284-7528', NULL, 'Dolores recusandae temporibus ullam ex odit. Est dolores sunt laboriosam ipsam quam delectus.', 'offered', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(4, 2, 'Dr. Rosalia Bogan Jr.', 'sandra.hane@yahoo.com', '(339) 998-6000', NULL, 'Inventore fugit unde est nihil vel voluptatem et. Minima amet quas eligendi qui delectus sapiente.', 'screening', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(5, 2, 'Syble Cruickshank', 'nolan.eugene@wisozk.net', '+1 (718) 778-7562', NULL, 'Officiis qui omnis ea hic. Doloribus dolor sed tenetur quo eaque est veritatis necessitatibus. Enim fuga ut voluptatum sit exercitationem nulla. Delectus necessitatibus cumque provident sed ut consequatur omnis. Dolores nam tenetur nesciunt laudantium et id ut.', 'screening', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(6, 2, 'Ethyl Gottlieb DDS', 'lynch.jade@lynch.net', '+13039090130', NULL, 'Velit rerum fuga voluptatem quaerat iusto praesentium. Accusantium neque tempora minima rerum consequatur incidunt est facilis. Et accusantium dolores ut at minus ipsam.', 'interview', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(7, 2, 'Werner Dickens', 'stan.walsh@marvin.com', '+1.662.555.0785', NULL, 'Et totam vitae veritatis. Est qui aperiam tempora et. Molestiae sit facilis sit debitis debitis. Sed consequatur odit aut porro.', 'received', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(8, 3, 'Prof. Eriberto Vandervort', 'conrad.considine@gmail.com', '(743) 505-1314', NULL, 'Architecto dolor et vero blanditiis ex vel illum. Consequatur qui temporibus eum dolore voluptatem laboriosam ullam. Provident voluptatem velit laborum eius dolores. Nemo laudantium voluptatem dolorem nemo architecto.', 'offered', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(9, 3, 'Alfonzo Bruen', 'crona.roosevelt@gmail.com', '(410) 641-1128', NULL, 'Minima est ea nam sint qui qui est. Culpa vitae a laborum enim qui sed asperiores.', 'received', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(10, 3, 'Dr. Josianne Emard DVM', 'walter.kobe@gmail.com', '(681) 570-0056', NULL, 'Vero harum itaque ad mollitia rerum quod. Inventore nesciunt qui odio doloribus aut sit. Modi nihil officiis at similique culpa non fugit.', 'screening', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33'),
(11, 3, 'Jamir Koelpin', 'paucek.dustin@terry.com', '334-928-2648', NULL, 'Aperiam odit unde explicabo incidunt atque reiciendis quae et. Qui molestiae minima sunt asperiores. Sed voluptatem aspernatur dignissimos sint. Ut neque accusantium omnis consequuntur doloremque. Voluptatem ipsum voluptas dicta delectus et.', 'interview', NULL, NULL, '2026-02-25 12:37:33', '2026-02-25 12:37:33');

-- Add foreign key for departments.manager_id after employees exist
ALTER TABLE `departments` ADD CONSTRAINT `departments_manager_id_foreign` FOREIGN KEY (`manager_id`) REFERENCES `employees` (`id`) ON DELETE SET NULL;

SET FOREIGN_KEY_CHECKS = 1;
