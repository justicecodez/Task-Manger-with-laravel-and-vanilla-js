<?php

namespace App\Actions\User;

use App\Models\Task\Task;
use App\Models\Task\TaskList;

class UserActions
{
    /**
     * Create a new class instance.
     */
    protected $task;
    protected $taskList;

    public function __construct(Task $task, TaskList $taskList)
    {
        $this->task=$task;
        $this->taskList=$taskList;
    }

    public function getTask(){
        return $this->task->all();
    }

    public function getTaskListbyTaskId(string $id, string $user_id){
        return $this->taskList->select('tasklists.*', 'tasks.title as task_title')
                                ->join('tasks', 'tasks.id', '=', 'tasklists.task_id')
                                ->where('tasklists.user_id', $user_id)
                                ->where('tasklists.task_id', $id)
                                ->get();

    }

    public function createTaskList(array $data){
        return $this->taskList->create($data);
    }

    public function allUserTaskList(string $id) {
        return $this->taskList->where('user_id', $id)->get();
    }

    public function delete(string $id){
        $data = $this->taskList->find($id);
        if ($data) {
            $data->delete();
            return true;
        }
        return false;
    }

    public function getTaskListByid($id){
        return $this->taskList->find($id);
    }

    public function updateTable(string $id, array $data){
        $getData = $this->taskList->find($id);
        if ($getData) {
            $getData->update($data);
            return $getData;
        }
        return null;
    }
}
