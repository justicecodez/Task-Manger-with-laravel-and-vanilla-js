<?php

namespace App\Services\Guest;

use Illuminate\Support\Facades\Auth;

class RoleService
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function handle($isAuthenticated)
    {
        $redirectTo = [
            'admin' => env('SPA').'/pages/admin/dashboard.html',
            'user' => env('SPA').'/pages/user/dashboard.html',
        ];
        if (! $isAuthenticated) {
            return response()->json([
                'message' => 'The provided credentials do not match our records.',
            ], 401);
        }

        $user = Auth::user();
        $role = $user->role;
        if (array_key_exists($role, $redirectTo)) {
            return response()->json([
                'result' => 'success',
                'message' => 'Login successful',
                'route' => $redirectTo[$role],
            ], 200);
        }
    }
}
