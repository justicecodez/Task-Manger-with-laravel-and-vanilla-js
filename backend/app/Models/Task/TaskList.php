<?php

namespace App\Models\Task;

use App\Models\User\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TaskList extends Model
{
    public $table = 'tasklists';

    use HasFactory;

    protected $fillable = [
        'title',
        'priority',
        'status',
        'due_date',
        'description',
        'task_id',
        'user_id',
    ];

    public function tasklists()
    {
        return $this->hasMany(TaskList::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function task()
    {
        return $this->belongsTo(Task::class);
    }
}
