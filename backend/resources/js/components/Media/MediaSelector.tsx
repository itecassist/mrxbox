import { useState } from 'react';
import { type Media } from '@/types';
import { Image, X } from 'lucide-react';
import MediaUploader from './MediaUploader';
import { router } from '@inertiajs/react';
import axios from 'axios';

interface MediaSelectorProps {
    value?: string | null;
    onChange: (url: string | null, media: Media | null) => void;
    collection?: string;
    label?: string;
}

export default function MediaSelector({ value, onChange, collection, label = 'Featured Image' }: MediaSelectorProps) {
    const [showPicker, setShowPicker] = useState(false);
    const [showUploader, setShowUploader] = useState(false);
    const [media, setMedia] = useState<Media[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);

    const loadMedia = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/admin/media', {
                params: {
                    collection: collection || undefined,
                    per_page: 50,
                },
            });
            setMedia(response.data.media.data);
        } catch (error) {
            console.error('Failed to load media:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenPicker = () => {
        setShowPicker(true);
        loadMedia();
    };

    const handleSelectMedia = (mediaItem: Media) => {
        setSelectedMedia(mediaItem);
        onChange(mediaItem.url, mediaItem);
        setShowPicker(false);
    };

    const handleRemove = () => {
        setSelectedMedia(null);
        onChange(null, null);
    };

    const handleUploadSuccess = () => {
        setShowUploader(false);
        loadMedia();
    };

    return (
        <div>
            <label className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {label}
            </label>

            <div className="mt-2">
                {value || selectedMedia ? (
                    <div className="relative inline-block">
                        <img
                            src={value || selectedMedia?.url}
                            alt="Selected"
                            className="h-40 w-auto rounded-lg border border-neutral-300 dark:border-neutral-700"
                        />
                        <button
                            type="button"
                            onClick={handleRemove}
                            className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1 text-white hover:bg-red-700"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={handleOpenPicker}
                        className="flex h-40 w-full items-center justify-center rounded-lg border-2 border-dashed border-neutral-300 hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-600"
                    >
                        <div className="text-center">
                            <Image className="mx-auto h-8 w-8 text-neutral-400" />
                            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                                Click to select image
                            </p>
                        </div>
                    </button>
                )}
            </div>

            {/* Media Picker Modal */}
            {showPicker && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="relative w-full max-w-4xl rounded-xl bg-white shadow-xl dark:bg-neutral-900">
                        <div className="flex items-center justify-between border-b border-neutral-200 p-4 dark:border-neutral-800">
                            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                                Select Media
                            </h3>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setShowUploader(true)}
                                    className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700"
                                >
                                    Upload New
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowPicker(false)}
                                    className="rounded-lg p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        <div className="max-h-96 overflow-y-auto p-4">
                            {loading ? (
                                <div className="flex items-center justify-center py-12">
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Loading...</p>
                                </div>
                            ) : media.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <Image className="h-12 w-12 text-neutral-400" />
                                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                                        No media files found
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setShowUploader(true)}
                                        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                                    >
                                        Upload First Image
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-4 gap-4 sm:grid-cols-5 md:grid-cols-6">
                                    {media.map((item) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => handleSelectMedia(item)}
                                            className="aspect-square overflow-hidden rounded-lg border-2 border-neutral-200 hover:border-red-600 dark:border-neutral-700"
                                        >
                                            {item.mime_type?.startsWith('image/') ? (
                                                <img
                                                    src={item.url}
                                                    alt={item.alt_text || item.original_filename}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center bg-neutral-100 dark:bg-neutral-800">
                                                    <span className="text-xs text-neutral-600">
                                                        {item.mime_type?.split('/')[1]?.toUpperCase()}
                                                    </span>
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Upload Modal */}
            {showUploader && (
                <MediaUploader
                    onClose={() => setShowUploader(false)}
                    onSuccess={handleUploadSuccess}
                    collection={collection}
                />
            )}
        </div>
    );
}
