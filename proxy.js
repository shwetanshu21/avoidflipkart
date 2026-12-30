import { next, rewrite } from '@vercel/functions';

export default function proxy(request) {
  const url = new URL(request.url);
  const host = request.headers.get('host') || url.hostname;
  if (host.split(':')[0].toLowerCase() === 'www.avoidflipkart.com') {
    url.hostname = 'avoidflipkart.com';
    return Response.redirect(url.toString(), 308);
  }
  if (url.pathname === '/' && /text\/markdown/i.test(request.headers.get('accept') || '')) {
    return rewrite(new URL('/index.md', request.url));
  }
  return next();
}
