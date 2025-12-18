# Blog/News Backend System

A complete blog and news management system for the MRXbox fitness website.

## Features

✅ **Full CRUD Operations** - Create, Read, Update, Delete blog posts
✅ **Media Integration** - Select featured images from media library
✅ **Draft/Publish System** - Save as draft or publish immediately
✅ **Auto Slug Generation** - SEO-friendly URLs generated from titles
✅ **Featured Images** - MediaSelector integration for easy image selection
✅ **Rich Content** - Large textarea for blog content (ready for rich text editor)
✅ **Publishing Schedule** - Set custom publish dates
✅ **Responsive Design** - Works on all devices with dark mode support

## Pages

### Posts Index (`/admin/posts`)
- View all blog posts in a table
- See post status (Published/Draft)
- Quick edit and delete actions
- Pagination support
- Visual featured image thumbnails

### Create Post (`/admin/posts/create`)
- Create new blog posts
- Select featured image from media library
- Auto-generate slug from title
- Set publish status and date
- Add excerpt for post previews

### Edit Post (`/admin/posts/{id}/edit`)
- Update existing posts
- Change featured images
- Modify slug and content
- Update publish status

## Post Fields

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Post title (required) |
| `slug` | string | URL-friendly identifier (auto-generated) |
| `excerpt` | text | Short description for previews |
| `content` | longtext | Full post content |
| `image` | string | Featured image URL from media library |
| `is_published` | boolean | Published or draft status |
| `published_at` | timestamp | When the post was/will be published |

## Usage

### Creating a Post

1. Navigate to `/admin/posts`
2. Click "New Post"
3. Fill in the title (slug auto-generates)
4. Click "Featured Image" to select from media library
5. Add excerpt and content
6. Toggle "Publish immediately" if ready
7. Click "Create Post"

### Selecting Featured Images

The integrated MediaSelector allows you to:
- Browse existing images from media library
- Upload new images directly
- Filter by collection (automatically uses "blog" collection)
- Preview selected image

### Publishing Options

**Publish Immediately**
- Check the "Publish immediately" option
- Post is live right away
- `published_at` set to current time

**Schedule for Later**
- Check "Publish immediately"
- Set a future "Publish Date"
- Post will show as published but with future date

**Save as Draft**
- Uncheck "Publish immediately"
- Post saved but not visible on frontend
- Can be published later

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/admin/posts` | List all posts |
| `GET` | `/admin/posts/create` | Show create form |
| `POST` | `/admin/posts` | Store new post |
| `GET` | `/admin/posts/{id}/edit` | Show edit form |
| `PUT` | `/admin/posts/{id}` | Update post |
| `DELETE` | `/admin/posts/{id}` | Delete post |

## Frontend Integration

The Blog page (`/blog`) displays published posts:

```tsx
<Blog posts={posts} />
```

Posts are filtered by:
- `is_published = true`
- `published_at <= now()`

Ordered by `published_at` descending.

## Future Enhancements

Consider adding:
- ✨ Rich text editor (TinyMCE, Quill, or Tiptap)
- 📝 Categories and tags
- 💬 Comments system
- 🔍 Advanced search and filtering
- 📊 Post analytics (views, engagement)
- 👥 Author management (multiple authors)
- 🌐 SEO metadata (meta description, keywords)
- 📱 Social media preview cards

## Rich Text Editor Integration

To add a rich text editor, replace the content textarea in `PostForm.tsx`:

### Option 1: Tiptap
```bash
npm install @tiptap/react @tiptap/starter-kit
```

### Option 2: Quill
```bash
npm install react-quill quill
```

### Option 3: TinyMCE
```bash
npm install @tinymce/tinymce-react
```

## Examples

### Example Post Data
```json
{
  "title": "5 Best CrossFit Exercises for Beginners",
  "slug": "5-best-crossfit-exercises-for-beginners",
  "excerpt": "Start your CrossFit journey with these essential exercises...",
  "content": "CrossFit can be intimidating for beginners...",
  "image": "/storage/media/crossfit-training.jpg",
  "is_published": true,
  "published_at": "2025-12-18 10:30:00"
}
```

### Example Query
```php
// Get latest published posts
$posts = Post::published()
    ->latest('published_at')
    ->paginate(10);

// Get post by slug
$post = Post::where('slug', $slug)->firstOrFail();
```

## Permissions

All routes are protected by `auth` and `verified` middleware.
Consider adding role-based permissions for production:

```php
Route::middleware(['auth', 'verified', 'can:manage-posts'])->group(function () {
    Route::resource('posts', PostController::class);
});
```
