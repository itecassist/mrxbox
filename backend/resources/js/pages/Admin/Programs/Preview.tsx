import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Pencil, ExternalLink } from 'lucide-react';
import FitmaxLayout from '@/layouts/FitmaxLayout';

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

export default function Preview({ program }: Props) {
  return (
    <FitmaxLayout>
      <Head title={`Preview: ${program.title}`} />

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/programs">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Preview Program
              </h1>
              <p className="text-muted-foreground">
                See how this program will appear on the website
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link href={`/admin/programs/${program.id}/edit`}>
              <Button variant="outline">
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </Link>
            <Link href="/program" target="_blank">
              <Button>
                <ExternalLink className="mr-2 h-4 w-4" />
                View Live Page
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Details Card */}
          <Card>
            <CardHeader>
              <CardTitle>Program Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Title</Label>
                <p className="text-lg font-semibold">{program.title}</p>
              </div>

              <div>
                <Label>Slug</Label>
                <p className="text-muted-foreground font-mono text-sm">
                  {program.slug}
                </p>
              </div>

              <div>
                <Label>Description</Label>
                <p className="text-muted-foreground">
                  {program.description || 'No description provided'}
                </p>
              </div>

              <div>
                <Label>Display Order</Label>
                <p className="text-muted-foreground">{program.order}</p>
              </div>

              <div>
                <Label>Status</Label>
                <div>
                  {program.is_active ? (
                    <Badge variant="default">Active</Badge>
                  ) : (
                    <Badge variant="secondary">Inactive</Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Frontend Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Frontend Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="program-item" style={{ maxWidth: '300px' }}>
                <div
                  className="program-item-front"
                  style={{
                    backgroundImage: `url(${program.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '350px',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    padding: '20px',
                    color: 'white',
                    borderRadius: '8px',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      background: 'rgba(0,0,0,0.5)',
                      padding: '15px',
                      borderRadius: '4px',
                      width: '100%',
                      textAlign: 'center',
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: '24px' }}>
                      {program.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  This is how the program card will appear on the Programs page.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Images Section */}
        <Card>
          <CardHeader>
            <CardTitle>Images</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            <div>
              <Label>Front Image</Label>
              {program.image ? (
                <div className="mt-2 rounded-lg border overflow-hidden">
                  <img
                    src={program.image}
                    alt={`${program.title} - Front`}
                    className="w-full h-auto"
                  />
                </div>
              ) : (
                <div className="mt-2 rounded-lg border p-8 text-center text-muted-foreground">
                  No front image set
                </div>
              )}
            </div>

            <div>
              <Label>Back Image</Label>
              {program.image_back ? (
                <div className="mt-2 rounded-lg border overflow-hidden">
                  <img
                    src={program.image_back}
                    alt={`${program.title} - Back`}
                    className="w-full h-auto"
                  />
                </div>
              ) : (
                <div className="mt-2 rounded-lg border p-8 text-center text-muted-foreground">
                  No back image set
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </FitmaxLayout>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-sm font-medium text-muted-foreground">
      {children}
    </label>
  );
}
