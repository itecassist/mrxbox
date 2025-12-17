import { Head, Link } from '@inertiajs/react';
import FitmaxLayout from '@/layouts/FitmaxLayout';

interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  image: string | null;
  is_published: boolean;
  published_at: string | null;
}

interface Props {
  posts: Post[];
}

export default function Blog({ posts }: Props) {
  const formatDate = (dateString: string | null) => {
    if (!dateString) return { day: '', month: '' };
    const date = new Date(dateString);
    return {
      day: date.getDate().toString(),
      month: date.toLocaleString('en-US', { month: 'long' }),
    };
  };
  return (
    <FitmaxLayout>
      <Head title="Blog - Fitmax" />

      {/* Header Title / Breadcrumb */}
      <section
        className="s-header-title"
        style={{ backgroundImage: 'url(/assets/img/bg-1-min.png)' }}
      >
        <div className="container">
          <h1 className="title">News</h1>
          <ul className="breadcrambs">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>News</li>
          </ul>
        </div>
      </section>

      {/* Blog Section */}
      <section className="s-news">
        <div className="container">
          <h2 className="title-decor">
            Latest <span>News</span>
          </h2>
          <p className="slogan">
            Maecenas consequat ex id lobortis venenatis. Mauris id erat enim.
            Morbi dolor dolor, auctor tincidunt lorem ut, venenatis dapibus miq.
          </p>
          <div className="row">
            {posts.map((post) => {
              const date = formatDate(post.published_at);
              return (
                <div key={post.id} className="col-md-6">
                  <div className="news-item">
                    <a href="#" className="news-img-cover">
                      <img src={post.image || '/assets/img/placeholder-all.png'} alt={post.title} />
                    </a>
                    <div className="news-item-inner">
                      <div className="news-date">
                        <span>{date.day}</span>{date.month}
                      </div>
                      <div className="news-info">
                        <h3>
                          <a href="#">{post.title}</a>
                        </h3>
                        <p>{post.excerpt}</p>
                        <a href="#" className="btn">
                          Read more
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
