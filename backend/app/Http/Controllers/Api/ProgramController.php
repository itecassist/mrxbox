<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Program;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgramController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Program::query();

        // Filter by active status if requested
        if ($request->has('active')) {
            $query->active();
        }

        $programs = $query->get();

        return response()->json([
            'data' => $programs->map(fn($program) => [
                'id' => $program->id,
                'title' => $program->title,
                'slug' => $program->slug,
                'description' => $program->description,
                'image_url' => $program->image_url,
                'duration' => $program->duration,
                'level' => $program->level,
                'is_active' => $program->is_active,
                'created_at' => $program->created_at->toISOString(),
                'updated_at' => $program->updated_at->toISOString(),
            ])
        ]);
    }

    public function show(string $slug): JsonResponse
    {
        $program = Program::where('slug', $slug)->firstOrFail();

        return response()->json([
            'data' => [
                'id' => $program->id,
                'title' => $program->title,
                'slug' => $program->slug,
                'description' => $program->description,
                'image_url' => $program->image_url,
                'duration' => $program->duration,
                'level' => $program->level,
                'is_active' => $program->is_active,
                'created_at' => $program->created_at->toISOString(),
                'updated_at' => $program->updated_at->toISOString(),
            ]
        ]);
    }
}
