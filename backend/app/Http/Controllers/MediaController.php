<?php

namespace App\Http\Controllers;

use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class MediaController extends Controller
{
    public function index(Request $request)
    {
        $query = Media::with('user')->latest();

        if ($request->has('collection') && $request->collection) {
            $query->where('collection', $request->collection);
        }

        if ($request->has('search') && $request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('original_filename', 'like', '%' . $request->search . '%')
                    ->orWhere('alt_text', 'like', '%' . $request->search . '%')
                    ->orWhere('caption', 'like', '%' . $request->search . '%');
            });
        }

        $media = $query->paginate(24);

        return Inertia::render('Media/Index', [
            'media' => $media,
            'filters' => $request->only(['collection', 'search']),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'file' => 'required|file|max:10240', // 10MB max
            'collection' => 'nullable|string',
            'alt_text' => 'nullable|string',
            'caption' => 'nullable|string',
        ]);

        $file = $request->file('file');
        $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
        $path = $file->storeAs('media', $filename, 'public');

        $media = Media::create([
            'filename' => $filename,
            'original_filename' => $file->getClientOriginalName(),
            'mime_type' => $file->getMimeType(),
            'size' => $file->getSize(),
            'path' => $path,
            'disk' => 'public',
            'collection' => $request->collection,
            'alt_text' => $request->alt_text,
            'caption' => $request->caption,
            'width' => $this->getImageWidth($file),
            'height' => $this->getImageHeight($file),
            'user_id' => auth()->id(),
        ]);

        return response()->json([
            'media' => $media,
            'message' => 'File uploaded successfully',
        ], 201);
    }

    public function update(Request $request, Media $media)
    {
        $request->validate([
            'alt_text' => 'nullable|string',
            'caption' => 'nullable|string',
            'collection' => 'nullable|string',
        ]);

        $media->update($request->only(['alt_text', 'caption', 'collection']));

        return response()->json([
            'media' => $media,
            'message' => 'Media updated successfully',
        ]);
    }

    public function destroy(Media $media)
    {
        // Delete the file from storage
        Storage::disk($media->disk)->delete($media->path);

        // Delete the database record
        $media->delete();

        return response()->json([
            'message' => 'Media deleted successfully',
        ]);
    }

    public function bulkUpload(Request $request)
    {
        $request->validate([
            'files' => 'required|array',
            'files.*' => 'file|max:10240',
            'collection' => 'nullable|string',
        ]);

        $uploadedMedia = [];

        foreach ($request->file('files') as $file) {
            $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
            $path = $file->storeAs('media', $filename, 'public');

            $media = Media::create([
                'filename' => $filename,
                'original_filename' => $file->getClientOriginalName(),
                'mime_type' => $file->getMimeType(),
                'size' => $file->getSize(),
                'path' => $path,
                'disk' => 'public',
                'collection' => $request->collection,
                'width' => $this->getImageWidth($file),
                'height' => $this->getImageHeight($file),
                'user_id' => auth()->id(),
            ]);

            $uploadedMedia[] = $media;
        }

        return response()->json([
            'media' => $uploadedMedia,
            'message' => count($uploadedMedia) . ' file(s) uploaded successfully',
        ], 201);
    }

    private function getImageWidth($file)
    {
        if (str_starts_with($file->getMimeType(), 'image/')) {
            $imageInfo = getimagesize($file->getRealPath());
            return $imageInfo[0] ?? null;
        }
        return null;
    }

    private function getImageHeight($file)
    {
        if (str_starts_with($file->getMimeType(), 'image/')) {
            $imageInfo = getimagesize($file->getRealPath());
            return $imageInfo[1] ?? null;
        }
        return null;
    }
}
