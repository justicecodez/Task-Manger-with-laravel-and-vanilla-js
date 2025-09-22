<?php

namespace App\Models\Task;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Task extends Model
{
    use HasFactory;
    protected $fillable = ['title', 'description', 'user_id'];

    public function tasklists()
    {
        return $this->hasMany(TaskList::class);
    }

    public function tasks() {
        return $this->hasMany(Task::class);
    }
}
