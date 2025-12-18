<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <title inertia>{{ config('app.name', 'Laravel') }}</title>

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />

        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        {{-- Preloader --}}
        <div class="preloader-cover" id="preloader">
            <div id="cube-loader">
                <div class="cube-loader">
                    <div class="cube loader-1"></div>
                    <div class="cube loader-2"></div>
                    <div class="cube loader-4"></div>
                    <div class="cube loader-3"></div>
                </div>
            </div>
        </div>

        @inertia

        {{-- Preloader control script --}}
        <script>
            // Prevent template's scripts.js from interfering
            (function() {
                const preloader = document.getElementById('preloader');

                // Override jQuery window.load handler (runs before scripts.js loads)
                if (typeof $ !== 'undefined') {
                    $(window).off('load');
                }

                // Hide preloader on initial load - show the animation for at least 800ms
                window.addEventListener('load', function() {
                    setTimeout(function() {
                        if (preloader) {
                            preloader.classList.add('hide');
                            document.body.classList.add('page-loaded');
                        }
                    }, 800);
                });

                // Show/hide preloader on Inertia navigation
                document.addEventListener('inertia:start', function() {
                    if (preloader) {
                        preloader.style.display = 'block';
                        preloader.classList.remove('hide');
                        document.body.classList.remove('page-loaded');
                    }
                });

                document.addEventListener('inertia:finish', function() {
                    if (preloader) {
                        // Show for at least 500ms so the animation is visible
                        setTimeout(function() {
                            preloader.classList.add('hide');
                            document.body.classList.add('page-loaded');
                        }, 500);
                    }
                });
            })();
        </script>
    </body>
</html>
@inertia
