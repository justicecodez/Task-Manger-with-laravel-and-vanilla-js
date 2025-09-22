<?php

namespace App\Actions\Guest;

use App\Models\User\User;
use Illuminate\Support\Facades\Auth;

class LoginRegisterAction
{
    /**
     * Create a new class instance.
     */
    protected $user;
    public function __construct(User $user)
    {
        $this->user = $user;
    }
    /**
     * Handle the login or registration logic.
     *
     * @param array $data
     * @return \Illuminate\Http\JsonResponse
     */
    public function login(array $data)
    {
        return Auth::attempt($data);
    }

    public function register(array $data)
    {
        $user = $this->user->create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => bcrypt($data['password']),
            'role'=> $data['role'] ?? 'user'
        ]);
        return $user ? true : false;
    }
}
