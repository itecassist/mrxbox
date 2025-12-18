import { useState } from 'react';
import { type Media } from '@/types';
import { X, Trash2, Copy, Check } from 'lucide-react';
import { router } from '@inertiajs/react';

interface MediaDetailsProps {
    media: Media;
    onClose: () => void;
    onDelete: (media: Media) => void;
    onUpdate: (media: Media) => void;
}

export default function MediaDetails({ media, onClose, onDelete, onUpdate }: MediaDetailsProps) {
    const [altText, setAltText] = useState(media.alt_text || '');
    const [caption, setCaption] = useState(media.caption || '');
    const [collection, setCollection] = useState(media.collection || '');
    const [saving, setSaving] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleSave = () => {
        setSaving(true);
        router.put(`/admin/media/${media.id}`, {
            alt_text: altText,
            caption: caption,
            collection: collection,
        }, {
            preserveScroll: true,
            onSuccess: () => {
                onUpdate({ ...media, alt_text: altText, caption: caption, collection: collection });
            },
            onFinish: () => {
                setSaving(false);
            },
        });
    };

    const copyUrl = () => {
        navigator.clipboard.writeText(media.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto border-l border-neutral-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-neutral-900">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                    Media Details
                </h2>
                <button
                    onClick={onClose}
                    className="rounded-lg p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                    <X className="h-5 w-5" />
                </button>
            </div>

            {/* Body */}
            <div className="space-y-6 p-4">
                {/* Preview */}
                <div className="aspect-video overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800">
                    {media.mime_type?.startsWith('image/') ? (
                        <img
                            src={media.url}
                            alt={media.alt_text || media.original_filename}
                            className="h-full w-full object-contain"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center bg-neutral-100 dark:bg-neutral-800">
                            <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                {media.mime_type?.split('/')[1]?.toUpperCase()}
                            </p>
                        </div>
                    )}
                </div>

                {/* File Info */}
                <div className="space-y-3">
                    <div>
                        <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                            Filename
                        </label>
                        <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">
                            {media.original_filename}
                        </p>
                    </div>

                    <div>
                        <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                            File Type
                        </label>
                        <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">
                            {media.mime_type}
                        </p>
                    </div>

                    <div>
                        <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                            Size
                        </label>
                        <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">
                            {media.formatted_size}
                        </p>
                    </div>

                    {media.width && media.height && (
                        <div>
                            <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                                Dimensions
                            </label>
                            <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">
                                {media.width} × {media.height}
                            </p>
                        </div>
                    )}

                    <div>
                        <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                            Uploaded
                        </label>
                        <p className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">
                            {formatDate(media.created_at)}
                        </p>
                    </div>
                </div>

                {/* URL */}
                <div>
                    <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                        URL
                    </label>
                    <div className="mt-1 flex items-center gap-2">
                        <input
                            type="text"
                            value={media.url}
                            readOnly
                            className="flex-1 rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                        />
                        <button
                            onClick={copyUrl}
                            className="rounded-lg border border-neutral-300 p-2 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
                        >
                            {copied ? (
                                <Check className="h-4 w-4 text-green-600" />
                            ) : (
                                <Copy className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Editable Fields */}
                <div className="space-y-4 border-t border-neutral-200 pt-6 dark:border-neutral-800">
                    <div>
                        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                            Alt Text
                        </label>
                        <input
                            type="text"
                            value={altText}
                            onChange={(e) => setAltText(e.target.value)}
                            placeholder="Describe this image..."
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                            Caption
                        </label>
                        <textarea
                            value={caption}
                            onChange={(e) => setCaption(e.target.value)}
                            placeholder="Add a caption..."
                            rows={3}
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                            Collection
                        </label>
                        <select
                            value={collection}
                            onChange={(e) => setCollection(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
                        >
                            <option value="">No Collection</option>
                            <option value="blog">Blog</option>
                            <option value="trainer">Trainer</option>
                            <option value="program">Program</option>
                            <option value="general">General</option>
                        </select>
                    </div>

                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
                    >
                        {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                </div>

                {/* Delete Button */}
                <div className="border-t border-neutral-200 pt-6 dark:border-neutral-800">
                    <button
                        onClick={() => onDelete(media)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-950/30"
                    >
                        <Trash2 className="h-4 w-4" />
                        Delete File
                    </button>
                </div>
            </div>
        </div>
    );
}
