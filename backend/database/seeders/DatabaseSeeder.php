<?php

namespace Database\Seeders;

use App\Models\Task\Task;
use App\Models\Task\TaskList;
use App\Models\User\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create 1 Admin
        $admin = User::factory()->admin()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => bcrypt('admin123'),
        ]);

        // Create 1 Regular User
        $user = User::factory()->create([
            'name' => 'Regular User',
            'email' => 'user@example.com',
            'password' => bcrypt('user123'),
        ]);

        // Admin creates 3 Tasks
        $tasks = Task::factory(3)->create([
            'user_id' => $admin->id,
        ]);

        // Regular user creates 2 TaskLists for each task
        foreach ($tasks as $task) {
            TaskList::factory(2)->create([
                'user_id' => $user->id, // only users create tasklists
                'task_id' => $task->id,
            ]);
        }

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);
    }
}
