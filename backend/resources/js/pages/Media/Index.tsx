import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type Media } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Upload, Search, Trash2, Edit2, X, ImageIcon, FileIcon } from 'lucide-react';
import MediaUploader from '@/components/Media/MediaUploader';
import MediaGrid from '@/components/Media/MediaGrid';
import MediaDetails from '@/components/Media/MediaDetails';

interface Props {
    media: {
        data: Media[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        collection?: string;
        search?: string;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin',
        href: '/admin',
    },
    {
        title: 'Media Library',
        href: '/admin/media',
    },
];

export default function MediaIndex({ media, filters }: Props) {
    const [showUploader, setShowUploader] = useState(false);
    const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);
    const [searchQuery, setSearchQuery] = useState(filters.search || '');
    const [selectedCollection, setSelectedCollection] = useState(filters.collection || 'all');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/admin/media', {
            search: searchQuery,
            collection: selectedCollection !== 'all' ? selectedCollection : undefined,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleDelete = (mediaItem: Media) => {
        if (confirm('Are you sure you want to delete this media file?')) {
            router.delete(`/admin/media/${mediaItem.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setSelectedMedia(null);
                },
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Media Library" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                            Media Library
                        </h1>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400">
                            {media.total} files
                        </p>
                    </div>
                    <button
                        onClick={() => setShowUploader(true)}
                        className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                        <Upload className="h-4 w-4" />
                        Upload Files
                    </button>
                </div>

                {/* Search and Filter Bar */}
                <div className="flex flex-col gap-4 rounded-xl border border-sidebar-border/70 bg-white p-4 dark:border-sidebar-border dark:bg-neutral-900">
                    <form onSubmit={handleSearch} className="flex flex-col gap-4 sm:flex-row">
                        <div className="flex flex-1 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-800">
                            <Search className="h-4 w-4 text-neutral-500" />
                            <input
                                type="text"
                                placeholder="Search files..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="flex-1 bg-transparent text-sm outline-none dark:text-neutral-100"
                            />
                        </div>
                        <select
                            value={selectedCollection}
                            onChange={(e) => setSelectedCollection(e.target.value)}
                            className="rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                        >
                            <option value="all">All Collections</option>
                            <option value="blog">Blog</option>
                            <option value="trainer">Trainer</option>
                            <option value="program">Program</option>
                            <option value="general">General</option>
                        </select>
                        <button
                            type="submit"
                            className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
                        >
                            Search
                        </button>
                    </form>
                </div>

                {/* Media Grid */}
                <div className="flex-1 overflow-auto rounded-xl border border-sidebar-border/70 bg-white p-4 dark:border-sidebar-border dark:bg-neutral-900">
                    {media.data.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                            <ImageIcon className="h-16 w-16 text-neutral-400" />
                            <div>
                                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                                    No media files
                                </h3>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                    Upload your first file to get started
                                </p>
                            </div>
                            <button
                                onClick={() => setShowUploader(true)}
                                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                            >
                                <Upload className="h-4 w-4" />
                                Upload Files
                            </button>
                        </div>
                    ) : (
                        <MediaGrid
                            media={media.data}
                            onSelect={setSelectedMedia}
                            selectedMedia={selectedMedia}
                        />
                    )}
                </div>

                {/* Pagination */}
                {media.last_page > 1 && (
                    <div className="flex items-center justify-center gap-2">
                        {Array.from({ length: media.last_page }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => router.get(`/admin/media?page=${page}`)}
                                className={`rounded px-3 py-1 text-sm ${
                                    page === media.current_page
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

            {/* Upload Modal */}
            {showUploader && (
                <MediaUploader
                    onClose={() => setShowUploader(false)}
                    onSuccess={() => {
                        setShowUploader(false);
                        router.reload({ preserveScroll: true });
                    }}
                />
            )}

            {/* Details Sidebar */}
            {selectedMedia && (
                <MediaDetails
                    media={selectedMedia}
                    onClose={() => setSelectedMedia(null)}
                    onDelete={handleDelete}
                    onUpdate={(updated) => {
                        setSelectedMedia(updated);
                        router.reload({ preserveScroll: true });
                    }}
                />
            )}
        </AppLayout>
    );
}
