import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Calendar, Clock, Share2, User } from 'lucide-react';
import { useCatalogStore } from '@/stores/catalog';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState, SafeImage } from '@/components/ui/Feedback';
import { formatReadableDate } from '@/utils/storage';

export const BlogPost: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const blogs = useCatalogStore((s) => s.blogs);

  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    return (
      <div className="bg-obsidian px-4 pb-20 pt-32 text-ivory">
        <SEO title="Article Not Found" noIndex />
        <div className="mx-auto max-w-2xl">
          <EmptyState
            title="Article Not Found"
            description="The requested article could not be located in our local editorial dataset."
            actionLabel="Back to Blog"
            onAction={() => navigate('/blog')}
          />
        </div>
      </div>
    );
  }

  const related = blogs.filter((b) => b.id !== post.id && b.status === 'published').slice(0, 2);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard?.writeText(url);
      toast.success('Article link copied to clipboard.');
    } catch {
      toast.success('Article URL: ' + url);
    }
  };

  return (
    <div className="bg-obsidian pb-20 pt-24 text-ivory">
      <SEO title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} image={post.coverImage} />

      <article className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
        <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-medium text-gold hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Travel Journal
        </Link>

        <div className="mt-5">
          <Badge variant="gold">{post.category}</Badge>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase leading-tight text-ivory sm:text-5xl">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-y border-ivory/10 py-3 text-xs text-muted-grey">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-gold" /> {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-gold" /> {formatReadableDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" /> {post.readTime}
              </span>
            </div>
            <Button size="sm" variant="outline" icon={<Share2 className="h-3.5 w-3.5" />} onClick={handleShare}>
              Share
            </Button>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-ivory/10">
          <SafeImage src={post.coverImage} alt={post.title} className="max-h-[460px] w-full object-cover" />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-mist">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-t border-ivory/10 pt-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ivory/15 bg-cinema-card px-3 py-1 text-xs text-muted-grey"
            >
              #{tag}
            </span>
          ))}
        </div>

        {related.length > 0 && (
          <section className="mt-14 border-t border-ivory/10 pt-10">
            <h2 className="font-display text-2xl uppercase text-ivory">More Travel Stories</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/blog/${r.slug}`}
                  className="group overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card p-5 hover:border-gold/50 transition"
                >
                  <Badge variant="slate">{r.category}</Badge>
                  <h3 className="mt-2 font-display text-xl uppercase text-ivory group-hover:text-gold">
                    {r.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-muted-grey">{r.readTime}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
