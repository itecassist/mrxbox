<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\Program;
use App\Models\Trainer;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class FitnessDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Seed Programs
        $programs = [
            [
                'title' => 'Personal Trainer',
                'slug' => 'personal-trainer',
                'description' => 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
                'image' => '/assets/img/programs-1.jpg',
                'image_back' => '/assets/img/programs-1.jpg',
                'order' => 1,
            ],
            [
                'title' => 'Free Workout',
                'slug' => 'free-workout',
                'description' => 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
                'image' => '/assets/img/programs-2.jpg',
                'image_back' => '/assets/img/programs-2.jpg',
                'order' => 2,
            ],
            [
                'title' => 'CrossFit',
                'slug' => 'crossfit',
                'description' => 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
                'image' => '/assets/img/programs-3.jpg',
                'image_back' => '/assets/img/programs-3.jpg',
                'order' => 3,
            ],
            [
                'title' => 'Martial Arts',
                'slug' => 'martial-arts',
                'description' => 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
                'image' => '/assets/img/programs-4.jpg',
                'image_back' => '/assets/img/programs-4.jpg',
                'order' => 4,
            ],
        ];

        foreach ($programs as $program) {
            Program::create($program);
        }

        // Seed Trainers
        $trainers = [
            [
                'name' => 'Sam Piters',
                'slug' => 'sam-piters',
                'specialty' => 'Weightlifting',
                'bio' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.',
                'image' => '/assets/img/trainer-1.jpg',
                'facebook_url' => 'https://www.facebook.com',
                'twitter_url' => 'https://twitter.com',
                'youtube_url' => 'https://www.youtube.com',
                'instagram_url' => 'https://www.instagram.com',
                'order' => 1,
            ],
            [
                'name' => 'Kim Piters',
                'slug' => 'kim-piters',
                'specialty' => 'Weightlifting',
                'bio' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.',
                'image' => '/assets/img/trainer-2.jpg',
                'facebook_url' => 'https://www.facebook.com',
                'twitter_url' => 'https://twitter.com',
                'youtube_url' => 'https://www.youtube.com',
                'instagram_url' => 'https://www.instagram.com',
                'order' => 2,
            ],
            [
                'name' => 'Samanta Piters',
                'slug' => 'samanta-piters',
                'specialty' => 'Weightlifting',
                'bio' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.',
                'image' => '/assets/img/trainer-3.jpg',
                'facebook_url' => 'https://www.facebook.com',
                'twitter_url' => 'https://twitter.com',
                'youtube_url' => 'https://www.youtube.com',
                'instagram_url' => 'https://www.instagram.com',
                'order' => 3,
            ],
            [
                'name' => 'Artur Piters',
                'slug' => 'artur-piters',
                'specialty' => 'Weightlifting',
                'bio' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.',
                'image' => '/assets/img/trainer-4.jpg',
                'facebook_url' => 'https://www.facebook.com',
                'twitter_url' => 'https://twitter.com',
                'youtube_url' => 'https://www.youtube.com',
                'instagram_url' => 'https://www.instagram.com',
                'order' => 4,
            ],
        ];

        foreach ($trainers as $trainer) {
            Trainer::create($trainer);
        }

        // Seed Posts (Blog/News)
        $posts = [
            [
                'title' => 'Maecenas consequat ex id lobortis',
                'slug' => 'maecenas-consequat-ex-id-lobortis',
                'excerpt' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor...',
                'content' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus mi. Nunc venenatis sollicitudin nisl vel auctor.',
                'image' => '/assets/img/blog-1.jpg',
                'is_published' => true,
                'published_at' => now()->subDays(5),
            ],
            [
                'title' => 'Morbi dolor dolor auctor tincidunt',
                'slug' => 'morbi-dolor-dolor-auctor-tincidunt',
                'excerpt' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor...',
                'content' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus mi. Nunc venenatis sollicitudin nisl vel auctor.',
                'image' => '/assets/img/blog-2.jpg',
                'is_published' => true,
                'published_at' => now()->subDays(7),
            ],
            [
                'title' => 'Venenatis dapibus miq lorem',
                'slug' => 'venenatis-dapibus-miq-lorem',
                'excerpt' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor...',
                'content' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus mi. Nunc venenatis sollicitudin nisl vel auctor.',
                'image' => '/assets/img/blog-3.jpg',
                'is_published' => true,
                'published_at' => now()->subDays(10),
            ],
            [
                'title' => 'Mauris id erat enim dolor',
                'slug' => 'mauris-id-erat-enim-dolor',
                'excerpt' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor...',
                'content' => 'Maecenas consequat ex id lobortis venenatis. Mauris id erat enim. Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus mi. Nunc venenatis sollicitudin nisl vel auctor.',
                'image' => '/assets/img/blog-4.jpg',
                'is_published' => true,
                'published_at' => now()->subDays(12),
            ],
        ];

        foreach ($posts as $post) {
            Post::create($post);
        }
    }
}
