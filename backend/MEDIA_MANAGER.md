# Media Manager

A complete media management system for the MRXbox fitness website, integrated with Laravel, Inertia.js, and React.

## Features

- ✅ Drag-and-drop file upload
- ✅ Bulk file upload
- ✅ Image preview and gallery view
- ✅ Search and filter by collection
- ✅ Edit media metadata (alt text, caption, collection)
- ✅ Media details sidebar
- ✅ Copy media URL to clipboard
- ✅ Delete media files
- ✅ MediaSelector component for forms
- ✅ Responsive design with dark mode support

## Usage

### Accessing the Media Library

Navigate to: `/admin/media`

The media library provides a visual interface to:
- View all uploaded media files
- Search files by name or metadata
- Filter by collection (blog, trainer, program, general)
- Upload new files
- Edit file details
- Delete files

### Using MediaSelector in Forms

To add a media selector to your forms:

```tsx
import MediaSelector from '@/components/Media/MediaSelector';

const [image, setImage] = useState<string | null>(null);

<MediaSelector
    value={image}
    onChange={(url) => setImage(url)}
    collection="blog"
    label="Featured Image"
/>
```

### API Endpoints

- `GET /admin/media` - List all media with pagination
- `POST /admin/media` - Upload single file
- `POST /admin/media/bulk-upload` - Upload multiple files
- `PUT /admin/media/{id}` - Update media metadata
- `DELETE /admin/media/{id}` - Delete media file

### Database Schema

The `media` table includes:
- `filename` - Unique filename on disk
- `original_filename` - Original uploaded filename
- `mime_type` - File MIME type
- `size` - File size in bytes
- `path` - Storage path
- `disk` - Storage disk (default: public)
- `collection` - Optional collection grouping
- `alt_text` - Alt text for images
- `caption` - Media caption
- `width` / `height` - Image dimensions
- `user_id` - Uploader reference

### Collections

Organize media by collection:
- `blog` - Blog post images
- `trainer` - Trainer photos
- `program` - Program images
- `general` - General use media

## Components

### MediaUploader
Modal component for uploading files with drag-and-drop support.

### MediaGrid
Grid view for displaying media thumbnails.

### MediaDetails
Sidebar panel for viewing and editing media details.

### MediaSelector
Form component for selecting media in create/edit forms.

## Storage

Media files are stored in `storage/app/public/media/` and accessible via `/storage/media/`.

Make sure to run:
```bash
php artisan storage:link
```

## Integration Example

Example blog post form with media selector:

```tsx
import MediaSelector from '@/components/Media/MediaSelector';

export default function CreatePost() {
    const [data, setData] = useState({
        title: '',
        content: '',
        image: null,
    });

    return (
        <form>
            <input
                value={data.title}
                onChange={(e) => setData({ ...data, title: e.target.value })}
            />
            
            <MediaSelector
                value={data.image}
                onChange={(url) => setData({ ...data, image: url })}
                collection="blog"
                label="Featured Image"
            />
            
            <button type="submit">Create Post</button>
        </form>
    );
}
```

## Built With

- Laravel 11
- Inertia.js
- React 18
- TypeScript
- Tailwind CSS
- Lucide React Icons
