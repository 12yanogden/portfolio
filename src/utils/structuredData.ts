import { AUTHOR, authorSameAs } from '~/data/author';
import { getCanonical, getHomePermalink } from '~/utils/permalinks';

const homeUrl = () => String(getCanonical(getHomePermalink()));

export const personId = () => `${homeUrl()}#person`;

export const getPersonSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId(),
  name: AUTHOR.name,
  jobTitle: AUTHOR.jobTitle,
  description: AUTHOR.summary,
  url: homeUrl(),
  sameAs: authorSameAs(),
  alumniOf: { '@type': 'CollegeOrUniversity', name: AUTHOR.alumniOf },
  knowsAbout: AUTHOR.knowsAbout,
});

interface BlogPostingInput {
  url: string;
  title: string;
  description?: string;
  publishDate: Date;
  updateDate?: Date;
  image?: string;
  tags?: string[];
  authorName?: string;
}

export const getBlogPostingSchema = (post: BlogPostingInput) => {
  const isSiteAuthor = !post.authorName || post.authorName === AUTHOR.name;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': post.url },
    url: post.url,
    headline: post.title,
    ...(post.description ? { description: post.description } : {}),
    datePublished: post.publishDate.toISOString(),
    dateModified: (post.updateDate || post.publishDate).toISOString(),
    ...(post.image ? { image: post.image } : {}),
    ...(post.tags?.length ? { keywords: post.tags.join(', ') } : {}),
    author: isSiteAuthor
      ? { '@type': 'Person', '@id': personId(), name: AUTHOR.name, url: homeUrl() }
      : { '@type': 'Person', name: post.authorName },
  };
};
