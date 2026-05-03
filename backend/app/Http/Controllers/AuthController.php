<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\UpdateProfileRequest;
use App\Http\Resources\UserResource;
use App\Services\AuthService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    public function __construct(protected AuthService $authService) {}

    public function register(RegisterRequest $request)
    {
        try {
            $result = $this->authService->register($request->validated());
            
            return $this->successResponse([
                'user'  => new UserResource($result['user']),
                'token' => $result['token'],
            ], 'Registrasi berhasil.', 201);
        } catch (\Exception $e) {
            Log::error('Register error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat registrasi.', 500);
        }
    }

    public function login(LoginRequest $request)
    {
        try {
            $result = $this->authService->login($request->validated());

            if (isset($result['error'])) {
                return $this->errorResponse($result['error'], 401);
            }

            return $this->successResponse([
                'user'  => new UserResource($result['user']),
                'token' => $result['token'],
            ], 'Login berhasil.');
        } catch (\Exception $e) {
            Log::error('Login error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat login.', 500);
        }
    }

    public function logout(Request $request)
    {
        try {
            $this->authService->logout($request->user());
            return $this->successResponse(null, 'Logout berhasil.');
        } catch (\Exception $e) {
            Log::error('Logout error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat logout.', 500);
        }
    }

    public function profile(Request $request)
    {
        return $this->successResponse(new UserResource($request->user()), 'Data profil berhasil diambil.');
    }

    public function updateProfile(UpdateProfileRequest $request)
    {
        try {
            $user = $this->authService->updateProfile($request->user(), $request->validated());
            return $this->successResponse(new UserResource($user), 'Profil berhasil diperbarui.');
        } catch (\Exception $e) {
            Log::error('Update profile error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat memperbarui profil.', 500);
        }
    }
}
