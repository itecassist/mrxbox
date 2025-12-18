import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowLeft, Eye } from 'lucide-react';

interface Program {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  image: string | null;
  image_back: string | null;
  is_active: boolean;
  order: number;
}

interface Props {
  program: Program;
}

export default function Edit({ program }: Props) {
  const { data, setData, put, processing, errors } = useForm({
    title: program.title,
    slug: program.slug,
    description: program.description || '',
    image: program.image || '',
    image_back: program.image_back || '',
    is_active: program.is_active,
    order: program.order,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(`/admin/programs/${program.id}`);
  };

  return (
    <AppLayout>
      <Head title={`Edit ${program.title}`} />

      <div className="space-y-6 ml-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/programs">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Edit Program</h1>
              <p className="text-muted-foreground">
                Update program information
              </p>
            </div>
          </div>
          <Link href={`/admin/programs/${program.id}`}>
            <Button variant="outline">
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
          </Link>
        </div>

        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Program Details</CardTitle>
              <CardDescription>
                Update the information about the program
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={data.title}
                  onChange={(e) => setData('title', e.target.value)}
                  placeholder="Enter program title"
                />
                {errors.title && (
                  <p className="text-sm text-destructive">{errors.title}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={data.slug}
                  onChange={(e) => setData('slug', e.target.value)}
                  placeholder="auto-generated-from-title"
                />
                <p className="text-sm text-muted-foreground">
                  Leave empty to auto-generate from title
                </p>
                {errors.slug && (
                  <p className="text-sm text-destructive">{errors.slug}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={data.description}
                  onChange={(e) => setData('description', e.target.value)}
                  placeholder="Enter program description"
                  rows={4}
                />
                {errors.description && (
                  <p className="text-sm text-destructive">{errors.description}</p>
                )}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="image">Front Image URL</Label>
                  <Input
                    id="image"
                    value={data.image}
                    onChange={(e) => setData('image', e.target.value)}
                    placeholder="/assets/img/programs-1.jpg"
                  />
                  {errors.image && (
                    <p className="text-sm text-destructive">{errors.image}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="image_back">Back Image URL</Label>
                  <Input
                    id="image_back"
                    value={data.image_back}
                    onChange={(e) => setData('image_back', e.target.value)}
                    placeholder="/assets/img/programs-1.jpg"
                  />
                  {errors.image_back && (
                    <p className="text-sm text-destructive">{errors.image_back}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="order">Display Order</Label>
                <Input
                  id="order"
                  type="number"
                  value={data.order}
                  onChange={(e) => setData('order', parseInt(e.target.value))}
                  placeholder="0"
                />
                {errors.order && (
                  <p className="text-sm text-destructive">{errors.order}</p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="is_active"
                  checked={data.is_active}
                  onCheckedChange={(checked) =>
                    setData('is_active', checked as boolean)
                  }
                />
                <Label htmlFor="is_active" className="cursor-pointer">
                  Active (visible on the website)
                </Label>
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={processing}>
                  {processing ? 'Updating...' : 'Update Program'}
                </Button>
                <Link href="/admin/programs">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </AppLayout>
  );
}
