import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { useCatalogStore } from '@/stores/catalog';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { SafeImage } from '@/components/ui/Feedback';
import { formatReadableDate } from '@/utils/storage';

export const BlogIndex: React.FC = () => {
  const blogs = useCatalogStore((s) => s.blogs).filter((b) => b.status === 'published');
  const featured = blogs.find((b) => b.featured) || blogs[0];
  const rest = blogs.filter((b) => b.id !== featured?.id);

  return (
    <div className="bg-obsidian pb-20 pt-28 text-ivory">
      <SEO title="Travel Journal & Guides (Blog)" path="/blog" />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="border-b border-ivory/10 pb-8">
          <p className="font-tech text-[11px] text-gold">SAES EDITORIAL JOURNAL (SAMPLE)</p>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase text-ivory sm:text-6xl">
            Stories, Guides &amp; Field Notes
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-mist">
            Connected directly to the local Admin Content demonstration dataset—create or edit posts in Admin Content to see updates live here.
          </p>
        </div>

        {/* Featured Article */}
        {featured && (
          <Link
            to={`/blog/${featured.slug}`}
            className="group mt-10 grid grid-cols-1 overflow-hidden rounded-3xl border border-ivory/12 bg-cinema-card shadow-cinema lg:grid-cols-12 hover:border-gold/50 transition"
          >
            <div className="min-h-[280px] lg:col-span-6 overflow-hidden">
              <SafeImage
                src={featured.coverImage}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-8 lg:col-span-6">
              <Badge variant="gold" className="w-fit">
                Featured • {featured.category}
              </Badge>
              <h2 className="mt-4 font-display text-3xl uppercase leading-tight text-ivory group-hover:text-gold sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-mist">{featured.excerpt}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-muted-grey">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-gold" /> {formatReadableDate(featured.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-gold" /> {featured.readTime}
                </span>
                <span className="ml-auto inline-flex items-center gap-1 font-medium text-gold">
                  Read Story <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Article Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-ivory/10 bg-cinema-card shadow-cinema hover:border-gold/45 transition"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={post.coverImage}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <Badge variant="slate">{post.category}</Badge>
                  <h3 className="mt-3 font-display text-2xl uppercase leading-snug text-ivory group-hover:text-gold">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-mist">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-ivory/10 pt-3 text-xs text-muted-grey">
                  <span>{formatReadableDate(post.publishedAt)}</span>
                  <span className="text-gold">{post.readTime} →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
