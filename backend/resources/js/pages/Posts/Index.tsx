import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, Link } from '@inertiajs/react';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';

interface Post {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    image: string | null;
    is_published: boolean;
    published_at: string | null;
    created_at: string;
    updated_at: string;
}

interface Props {
    posts: {
        data: Post[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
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
];

export default function PostsIndex({ posts }: Props) {
    const handleDelete = (post: Post) => {
        if (confirm(`Are you sure you want to delete "${post.title}"?`)) {
            router.delete(`/admin/posts/${post.id}`, {
                preserveScroll: true,
            });
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Posts" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                            Blog Posts
                        </h1>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            {posts.total} total posts
                        </p>
                    </div>
                    <Link
                        href="/admin/posts/create"
                        className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                        <Plus className="h-4 w-4" />
                        New Post
                    </Link>
                </div>

                {/* Posts Table */}
                <div className="flex-1 overflow-auto rounded-xl border border-sidebar-border/70 bg-white dark:border-sidebar-border dark:bg-neutral-900">
                    <table className="w-full">
                        <thead className="border-b border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-800/50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                                    Post
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                                    Status
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                                    Published
                                </th>
                                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                            {posts.data.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="px-4 py-12 text-center">
                                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                            No posts yet. Create your first post!
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                posts.data.map((post) => (
                                    <tr key={post.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                {post.image && (
                                                    <img
                                                        src={post.image}
                                                        alt={post.title}
                                                        className="h-12 w-12 rounded object-cover"
                                                    />
                                                )}
                                                <div>
                                                    <div className="font-medium text-neutral-900 dark:text-neutral-100">
                                                        {post.title}
                                                    </div>
                                                    {post.excerpt && (
                                                        <div className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-1">
                                                            {post.excerpt}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                    post.is_published
                                                        ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                                                        : 'bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-400'
                                                }`}
                                            >
                                                {post.is_published ? (
                                                    <>
                                                        <Eye className="h-3 w-3" />
                                                        Published
                                                    </>
                                                ) : (
                                                    <>
                                                        <EyeOff className="h-3 w-3" />
                                                        Draft
                                                    </>
                                                )}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400">
                                            {post.published_at ? formatDate(post.published_at) : '-'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/admin/posts/${post.id}/edit`}
                                                    className="rounded p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                                >
                                                    <Edit2 className="h-4 w-4 text-neutral-600 dark:text-neutral-400" />
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(post)}
                                                    className="rounded p-1 hover:bg-red-50 dark:hover:bg-red-900/20"
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {posts.last_page > 1 && (
                    <div className="flex items-center justify-center gap-2">
                        {Array.from({ length: posts.last_page }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => router.get(`/admin/posts?page=${page}`)}
                                className={`rounded px-3 py-1 text-sm ${
                                    page === posts.current_page
                                        ? 'bg-red-600 text-white'
                                        : 'bg-neutral-200 text-neutral-900 hover:bg-neutral-300 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700'
                                }`}
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
