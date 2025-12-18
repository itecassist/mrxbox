<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

class CopyAssetsToStorage extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'media:copy-assets {--source=public/assets/img : Source directory} {--collection=general : Collection name}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Copy asset images to storage for media management';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $sourcePath = public_path($this->option('source'));
        $collection = $this->option('collection');

        if (!File::exists($sourcePath)) {
            $this->error("Source directory does not exist: {$sourcePath}");
            return 1;
        }

        $files = File::allFiles($sourcePath);

        if (empty($files)) {
            $this->warn('No files found in source directory.');
            return 0;
        }

        $this->info("Found " . count($files) . " files. Copying to storage...");

        $copied = 0;
        $skipped = 0;

        $progressBar = $this->output->createProgressBar(count($files));
        $progressBar->start();

        foreach ($files as $file) {
            $filename = $file->getFilename();
            $destinationPath = "media/{$filename}";

            // Skip if already exists
            if (Storage::disk('public')->exists($destinationPath)) {
                $skipped++;
                $progressBar->advance();
                continue;
            }

            // Copy file to storage
            Storage::disk('public')->put(
                $destinationPath,
                File::get($file->getPathname())
            );

            $copied++;
            $progressBar->advance();
        }

        $progressBar->finish();
        $this->newLine(2);

        $this->info("Copy complete!");
        $this->table(
            ['Status', 'Count'],
            [
                ['Copied', $copied],
                ['Skipped (already exists)', $skipped],
            ]
        );

        $this->newLine();
        $this->info("Now run: php artisan media:import --collection={$collection}");

        return 0;
    }
}
