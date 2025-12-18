'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import FitmaxLayout from '@/components/FitmaxLayout';
import { getPosts, Post } from '@/lib/services/posts';

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await getPosts();
        setPosts(data.data);
      } catch (error) {
        console.error('Failed to load posts:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return { day: '', month: '' };
    const date = new Date(dateString);
    return {
      day: date.getDate().toString(),
      month: date.toLocaleString('en-US', { month: 'long' }),
    };
  };

  return (
    <FitmaxLayout>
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
            {loading ? (
              <div className="col-12 text-center">
                <p>Loading...</p>
              </div>
            ) : posts.length === 0 ? (
              <div className="col-12 text-center">
                <p>No posts available at the moment.</p>
              </div>
            ) : (
              posts.map((post) => {
                const date = formatDate(post.published_at);
                return (
                  <div key={post.id} className="col-md-6">
                    <div className="news-item">
                      <a href="#" className="news-img-cover">
                        <img
                          src={post.featured_image_url || '/assets/img/placeholder-all.png'}
                          alt={post.title}
                        />
                      </a>
                      <div className="news-item-inner">
                        <div className="news-date">
                          <span>{date.day}</span>
                          {date.month}
                        </div>
                        <div className="news-info">
                          <h3>
                            <a href="#">{post.title}</a>
                          </h3>
                          <p>{post.excerpt || 'No excerpt available'}</p>
                          <a href="#" className="btn">
                            Read more
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </FitmaxLayout>
  );
}
