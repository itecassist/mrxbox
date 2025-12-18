<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Trainer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TrainerController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Trainer::query();

        // Filter by active status if requested
        if ($request->has('active')) {
            $query->active();
        }

        $trainers = $query->get();

        return response()->json([
            'data' => $trainers->map(fn($trainer) => [
                'id' => $trainer->id,
                'name' => $trainer->name,
                'slug' => $trainer->slug,
                'bio' => $trainer->bio,
                'image_url' => $trainer->image ? asset($trainer->image) : null,
                'specialization' => $trainer->specialty,
                'is_active' => $trainer->is_active,
                'order' => $trainer->order,
                'created_at' => $trainer->created_at->toISOString(),
                'updated_at' => $trainer->updated_at->toISOString(),
            ])
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $trainer = Trainer::where('slug', $slug)->firstOrFail();

        return response()->json([
            'data' => [
                'id' => $trainer->id,
                'name' => $trainer->name,
                'slug' => $trainer->slug,
                'bio' => $trainer->bio,
                'image_url' => $trainer->image ? asset($trainer->image) : null,
                'specialization' => $trainer->specialty,
                'is_active' => $trainer->is_active,
                'order' => $trainer->order,
                'created_at' => $trainer->created_at->toISOString(),
                'updated_at' => $trainer->updated_at->toISOString(),
            ]
        ]);
    }
}
