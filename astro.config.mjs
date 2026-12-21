import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';
import { SITE_LAST_UPDATED } from './src/config/constants';
import { blogPosts } from './src/data/blog';

const blogLastModified = new Map(
  blogPosts.map((post) => [
    `/blog/${post.slug}`,
    post.modifiedDate ?? post.publishedDate,
  ]),
);
const latestBlogDate = blogPosts.reduce(
  (latest, post) =>
    (post.modifiedDate ?? post.publishedDate) > latest
      ? (post.modifiedDate ?? post.publishedDate)
      : latest,
  '',
);

function toSitemapDate(date) {
  return new Date(`${date}T00:00:00.000Z`).toISOString();
}

export default defineConfig({
  site: 'https://glowsalonwestclay.com/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      serialize(item) {
        const url = new URL(item.url);
        const path = url.pathname.replace(/\/$/, '');
        const lastModified =
          blogLastModified.get(path) ??
          (path === '/blog' ? latestBlogDate : SITE_LAST_UPDATED);

        item.lastmod = toSitemapDate(lastModified);

        return item;
      },
    }),
    partytown({
      config: {
        forward: ['dataLayer.push', 'gtag'],
      },
    }),
  ],
});
