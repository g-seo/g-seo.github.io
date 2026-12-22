import {posts,postUrl} from '../lib/posts';
export function GET() {
  const base='https://g-seo.github.io';
  const urls=['/ko/','/en/',...posts.map(postUrl)];
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(path=>'<url><loc>'+base+path+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
}
