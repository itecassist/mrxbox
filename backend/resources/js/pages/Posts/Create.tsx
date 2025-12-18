import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import PostForm from './PostForm';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin',
        href: '/admin',
    },
    {
        title: 'Posts',
        href: '/admin/posts',
    },
    {
        title: 'Create',
        href: '/admin/posts/create',
    },
];

export default function CreatePost() {
    const handleSubmit = (data: any) => {
        router.post('/admin/posts', data, {
            preserveScroll: true,
            onSuccess: () => {
                // Redirected by controller
            },
            onError: (errors) => {
                console.error('Validation errors:', errors);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Post" />
            
            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div>
                    <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                        Create New Post
                    </h1>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Add a new blog post or news article
                    </p>
                </div>

                <div className="flex-1 overflow-auto rounded-xl border border-sidebar-border/70 bg-white p-6 dark:border-sidebar-border dark:bg-neutral-900">
                    <PostForm onSubmit={handleSubmit} submitLabel="Create Post" />
                </div>
            </div>
        </AppLayout>
    );
}
