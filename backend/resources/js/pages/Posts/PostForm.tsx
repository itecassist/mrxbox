import { useState, FormEvent } from 'react';
import { router } from '@inertiajs/react';
import MediaSelector from '@/components/Media/MediaSelector';

interface Post {
    id?: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    image: string | null;
    is_published: boolean;
    published_at: string | null;
}

interface PostFormProps {
    post?: Post;
    onSubmit: (data: Partial<Post>) => void;
    submitLabel?: string;
}

export default function PostForm({ post, onSubmit, submitLabel = 'Create Post' }: PostFormProps) {
    const [data, setData] = useState({
        title: post?.title || '',
        slug: post?.slug || '',
        excerpt: post?.excerpt || '',
        content: post?.content || '',
        image: post?.image || null,
        is_published: post?.is_published ?? true,
        published_at: post?.published_at || null,
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});

        onSubmit(data);
    };

    // Auto-generate slug from title
    const handleTitleChange = (title: string) => {
        setData({ ...data, title });
        if (!post?.id) {
            const slug = title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');
            setData((prev) => ({ ...prev, title, slug }));
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
                <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Title *
                </label>
                <input
                    type="text"
                    value={data.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    required
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                    placeholder="Enter post title..."
                />
                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
            </div>

            {/* Slug */}
            <div>
                <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Slug
                </label>
                <input
                    type="text"
                    value={data.slug}
                    onChange={(e) => setData({ ...data, slug: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                    placeholder="post-url-slug"
                />
                {errors.slug && <p className="mt-1 text-sm text-red-600">{errors.slug}</p>}
            </div>

            {/* Featured Image */}
            <MediaSelector
                value={data.image}
                onChange={(url) => setData({ ...data, image: url })}
                collection="blog"
                label="Featured Image"
            />

            {/* Excerpt */}
            <div>
                <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Excerpt
                </label>
                <textarea
                    value={data.excerpt}
                    onChange={(e) => setData({ ...data, excerpt: e.target.value })}
                    rows={3}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                    placeholder="Short description of the post..."
                />
                {errors.excerpt && <p className="mt-1 text-sm text-red-600">{errors.excerpt}</p>}
            </div>

            {/* Content */}
            <div>
                <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Content *
                </label>
                <textarea
                    value={data.content}
                    onChange={(e) => setData({ ...data, content: e.target.value })}
                    required
                    rows={15}
                    className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm font-mono dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                    placeholder="Write your post content here..."
                />
                {errors.content && <p className="mt-1 text-sm text-red-600">{errors.content}</p>}
            </div>

            {/* Publishing Options */}
            <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
                <h3 className="mb-4 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Publishing
                </h3>

                <div className="space-y-3">
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={data.is_published}
                            onChange={(e) => setData({ ...data, is_published: e.target.checked })}
                            className="rounded border-neutral-300 text-red-600 focus:ring-red-600 dark:border-neutral-700"
                        />
                        <span className="text-sm text-neutral-900 dark:text-neutral-100">
                            Publish immediately
                        </span>
                    </label>

                    {data.is_published && (
                        <div>
                            <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                                Publish Date
                            </label>
                            <input
                                type="datetime-local"
                                value={data.published_at || ''}
                                onChange={(e) => setData({ ...data, published_at: e.target.value })}
                                className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex items-center justify-end gap-3 border-t border-neutral-200 pt-6 dark:border-neutral-800">
                <button
                    type="button"
                    onClick={() => router.visit('/admin/posts')}
                    className="rounded-lg px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {saving ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
