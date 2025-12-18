import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import PostForm from './PostForm';

interface Post {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    image: string | null;
    is_published: boolean;
    published_at: string | null;
}

interface Props {
    post: Post;
}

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
        title: 'Edit',
        href: '#',
    },
];

export default function EditPost({ post }: Props) {
    const handleSubmit = (data: any) => {
        router.put(`/admin/posts/${post.id}`, data, {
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
            <Head title={`Edit: ${post.title}`} />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                <div>
                    <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                        Edit Post
                    </h1>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Update your blog post or news article
                    </p>
                </div>

                <div className="flex-1 overflow-auto rounded-xl border border-sidebar-border/70 bg-white p-6 dark:border-sidebar-border dark:bg-neutral-900">
                    <PostForm post={post} onSubmit={handleSubmit} submitLabel="Update Post" />
                </div>
            </div>
        </AppLayout>
    );
}
