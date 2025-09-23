<?php

namespace App\Http\Controllers\Admin;

use App\Actions\Admin\AdminActions;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\AdminCreateTaskRequest;
use App\Http\Requests\Admin\AdminUpdateTaskRequest;
use App\Http\Resources\Admin\AdminTaskResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AdminController extends Controller
{
    public function index(AdminActions $adminActions)
    {
        $data = $adminActions->getAllTasks();

        return AdminTaskResource::collection($data);
    }

    public function show(Request $request, AdminActions $adminActions)
    {
        $id = $request->task;
        $data = $adminActions->getTaskById($id);

        return new AdminTaskResource($data);
    }

    public function store(AdminCreateTaskRequest $adminCreateTaskRequest, AdminActions $adminActions)
    {
        $validated = $adminCreateTaskRequest->validated();
        $validated['user_id'] = Auth::id();
        $data = $adminActions->createTask($validated);
        if ($data) {
            return response()->json(['result' => 'success', 'message' => 'Task created successfully'], 200);
        } else {
            return response()->json(['result' => 'error', 'message' => 'Failed to create task'], 500);
        }
    }

    public function destroy(Request $request, AdminActions $adminActions)
    {
        $id = $request->task;
        $data = $adminActions->deleteTask($id);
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

    public function update(Request $request, AdminUpdateTaskRequest $adminUpdateTaskRequest, AdminActions $adminActions)
    {
        $validated = $adminUpdateTaskRequest->validated();
        $id = $validated['id'];
        $response = $adminActions->updateTask($id, $validated);
        if (! $response) {
            return response()->json([
                'message' => 'invalid operation',
            ], 400);
        }

        return response()->json([
            'result' => 'success',
        ], 200);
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
