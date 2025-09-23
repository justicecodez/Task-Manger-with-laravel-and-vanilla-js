<?php

namespace App\Http\Controllers\Guest;

use App\Actions\Guest\LoginRegisterAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Guest\LoginRequest;
use App\Http\Requests\Guest\RegisterRequest;
use App\Services\Guest\RoleService;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function login(Request $request, LoginRequest $loginRequest, LoginRegisterAction $loginRegisterAction, RoleService $roleService)
    {
        $credentials = $loginRequest->validated();
        $isAuthenticated = $loginRegisterAction->login($credentials);
        $request->session()->regenerate();

        return $roleService->handle($isAuthenticated);
    }

    public function register(RegisterRequest $registerRequest, LoginRegisterAction $loginRegisterAction)
    {
        $data = $registerRequest->validated();
        $isRegistered = $loginRegisterAction->register($data);
        if (! $isRegistered) {
            return response()->json([
                'result' => 'error',
                'message' => 'User registration failed',
            ], 500);
        }

        return response()->json([
            'result' => 'success',
            'message' => 'User registered successfully',
        ], 201);

    }
}
