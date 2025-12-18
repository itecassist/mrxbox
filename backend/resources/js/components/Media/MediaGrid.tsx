import { type Media } from '@/types';
import { FileIcon, ImageIcon } from 'lucide-react';

interface MediaGridProps {
    media: Media[];
    onSelect: (media: Media) => void;
    selectedMedia: Media | null;
}

export default function MediaGrid({ media, onSelect, selectedMedia }: MediaGridProps) {
    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {media.map((item) => (
                <div
                    key={item.id}
                    onClick={() => onSelect(item)}
                    className={`group relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 transition-all ${
                        selectedMedia?.id === item.id
                            ? 'border-red-600 ring-2 ring-red-600 ring-offset-2 dark:ring-offset-neutral-900'
                            : 'border-neutral-200 hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-500'
                    }`}
                >
                    {item.mime_type?.startsWith('image/') ? (
                        <img
                            src={item.url}
                            alt={item.alt_text || item.original_filename}
                            className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-100 dark:bg-neutral-800">
                            <FileIcon className="h-12 w-12 text-neutral-400" />
                            <span className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
                                {item.mime_type?.split('/')[1]?.toUpperCase()}
                            </span>
                        </div>
                    )}

                    {/* Overlay with filename */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <p className="truncate text-xs text-white">
                            {item.original_filename}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}
