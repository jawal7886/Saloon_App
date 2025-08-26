<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    /**
     * Register a new user
     */
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            // Generate a random password since signup is email-only
            'password' => Hash::make(Str::random(32)),
        ]);

        // Log the user in after registration
        Auth::login($user);

        return response()->json([
            'message' => 'User registered successfully',
            'user' => $user,
            'authenticated' => true
        ], 201);
    }

    /**
     * Login user
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|string|email',
        ]);

        // Email-only login: find the user by email and log them in
        $user = User::where('email', $request->email)->first();
        if (!$user) {
            throw ValidationException::withMessages([
                'email' => ['No account found for this email. Please sign up.'],
            ]);
        }

        Auth::login($user);
        return response()->json([
            'message' => 'Login successful',
            'user' => $user,
            'authenticated' => true
        ]);
    }

    /**
     * Logout user
     */
    public function logout(Request $request)
    {
        Auth::logout();
        
        return response()->json([
            'message' => 'Logged out successfully',
            'authenticated' => false
        ]);
    }

    /**
     * Get current user
     */
    public function user(Request $request)
    {
        return response()->json([
            'user' => Auth::user(),
            'authenticated' => Auth::check()
        ]);
    }
}
