<?php

namespace App\Console\Commands;

use App\Models\Media;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

class ImportExistingMedia extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'media:import {--path=public : The storage disk to scan} {--collection= : Optional collection name}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Import existing media files from storage into the database';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $disk = $this->option('path');
        $collection = $this->option('collection');

        $this->info("Scanning storage disk: {$disk}");

        // Get the full path to the storage disk
        $basePath = Storage::disk($disk)->path('');

        if (!File::exists($basePath)) {
            $this->error("Storage path does not exist: {$basePath}");
            return 1;
        }

        // Scan for all files (excluding directories)
        $files = $this->getAllFiles($basePath);

        if (empty($files)) {
            $this->warn('No files found in storage.');
            return 0;
        }

        $this->info("Found " . count($files) . " files. Importing...");

        $imported = 0;
        $skipped = 0;
        $errors = 0;

        $progressBar = $this->output->createProgressBar(count($files));
        $progressBar->start();

        foreach ($files as $filePath) {
            try {
                // Get relative path from storage disk
                $relativePath = str_replace($basePath, '', $filePath);
                $relativePath = ltrim(str_replace('\\', '/', $relativePath), '/');

                // Check if already in database
                $exists = Media::where('path', $relativePath)->exists();

                if ($exists) {
                    $skipped++;
                    $progressBar->advance();
                    continue;
                }

                // Get file info
                $filename = basename($filePath);
                $mimeType = mime_content_type($filePath);
                $size = filesize($filePath);

                // Get image dimensions if it's an image
                $width = null;
                $height = null;
                if (str_starts_with($mimeType, 'image/')) {
                    $imageInfo = @getimagesize($filePath);
                    if ($imageInfo) {
                        $width = $imageInfo[0];
                        $height = $imageInfo[1];
                    }
                }

                // Create database record
                Media::create([
                    'filename' => $filename,
                    'original_filename' => $filename,
                    'mime_type' => $mimeType,
                    'size' => $size,
                    'path' => $relativePath,
                    'disk' => $disk,
                    'collection' => $collection,
                    'width' => $width,
                    'height' => $height,
                    'user_id' => 1, // Default to first user
                ]);

                $imported++;
            } catch (\Exception $e) {
                $errors++;
                $this->newLine();
                $this->error("Error importing {$filePath}: " . $e->getMessage());
            }

            $progressBar->advance();
        }

        $progressBar->finish();
        $this->newLine(2);

        $this->info("Import complete!");
        $this->table(
            ['Status', 'Count'],
            [
                ['Imported', $imported],
                ['Skipped (already exists)', $skipped],
                ['Errors', $errors],
            ]
        );

        return 0;
    }

    /**
     * Recursively get all files from a directory
     */
    private function getAllFiles($directory)
    {
        $files = [];

        foreach (File::allFiles($directory) as $file) {
            $files[] = $file->getPathname();
        }

        return $files;
    }
}
