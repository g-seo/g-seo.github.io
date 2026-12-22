export type Lang = 'ko' | 'en';
export type Post = { slug: string; lang: Lang; title: string; description: string; date: string; category: string; tags: string[]; draft?: boolean; Content: any };
const modules = import.meta.glob('../posts/*/*.md', { eager: true }) as Record<string, any>;
export const posts: Post[] = Object.entries(modules).map(([path, module]) => {
  const [, lang, slug] = path.match(/\/posts\/(ko|en)\/(.+)\.md$/) || [];
  return { ...module.frontmatter, lang, slug, Content: module.Content } as Post;
}).filter(p => p.slug && !p.draft).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
export const otherLang = (lang: Lang): Lang => lang === 'ko' ? 'en' : 'ko';
export const postUrl = (post: Post) => `/${post.lang}/posts/${post.slug}/`;
export const formatDate = (date: string, lang: Lang) => new Intl.DateTimeFormat(lang === 'ko' ? 'ko-KR' : 'en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date));
