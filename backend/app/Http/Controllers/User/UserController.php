<?php

namespace App\Http\Controllers\User;

use App\Actions\User\UserActions;
use App\Http\Controllers\Controller;
use App\Http\Requests\User\UserRequest;
use App\Http\Requests\User\UserUpdateRequest;
use App\Http\Resources\Admin\AdminTaskResource;
use App\Http\Resources\User\UserTaskListResource;
use App\Http\Resources\User\UserTaskListTaskResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class UserController extends Controller
{
    public function task(UserActions $userActions)
    {
        $data = $userActions->getTask();

        return AdminTaskResource::collection(($data));
    }

    public function getTaskListByTaskId(Request $request, UserActions $userActions)
    {
        $id = $request->id;
        $taskList = $userActions->getTaskListByTaskId($id, Auth::id());

        return UserTaskListTaskResource::collection($taskList);

    }

    public function store(UserRequest $userRequest, UserActions $userActions)
    {
        $credentials = $userRequest->validated();
        $credentials['user_id'] = Auth::id();
        $data = $userActions->createTaskList($credentials);
        if (! $data) {
            return response()->json([
                'result' => 'error',
                'message' => 'Invalid Operation',
            ]);
        }

        return response()->json([
            'result' => 'success',
            'message' => 'Task List Created Successfully...',
        ]);
    }

    public function index(UserActions $userActions)
    {
        return UserTaskListResource::collection($userActions->allUserTaskList(Auth::id()));
    }

    public function destroy(Request $request, UserActions $userActions)
    {
        $id = $request->tasklist;
        $data = $userActions->delete($id);

        if (! $data) {
            return response()->json([
                'result' => 'error',
                'message' => 'invalid operation',
            ]);
        }

        return response()->json([
            'result' => 'success',
            'message' => 'Task Deleted Successfully!',
        ]);

    }

    public function show(Request $request, UserActions $userActions)
    {
        $id = $request->tasklist;

        return new UserTaskListResource($userActions->getTaskListByid($id));
    }

    public function update(Request $request, UserUpdateRequest $userUpdateRequest, UserActions $userActions)
    {
        $id = $request->tasklist;
        $validated = $userUpdateRequest->validated();
        $data = $userActions->updateTable($id, $validated);
        if (! $data) {
            return response()->json([
                'result' => 'error',
                'message' => 'invalid operation',
            ]);
        }

        return response()->json([
            'result' => 'success',
            'message' => 'Task Updated Successfully!',
        ]);
    }

    public function logout(Request $request)
    {
        Auth::guard('web')->logout();
        session()->invalidate();
        session()->regenerateToken();

        return response()->json([
            'result' => 'success',
        ]);
    }
}
