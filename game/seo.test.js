import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('the playable game has one indexable URL and an honest rich preview', () => {
  const html = read('./index.html');
  const canonical = 'https://avoidflipkart.com/game/';
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.equal(title, 'CLOSED. | Unofficial Flipkart Support Simulator');
  assert.ok(title.length <= 60);
  assert.match(description, /^A free browser game about failing upwards in customer support\./);
  assert.ok(description.length <= 160);
  assert.equal(html.match(/property="og:title" content="([^"]+)"/)?.[1], html.match(/name="twitter:title" content="([^"]+)"/)?.[1]);
  assert.equal(html.match(/property="og:description" content="([^"]+)"/)?.[1], html.match(/name="twitter:description" content="([^"]+)"/)?.[1]);
  assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], canonical);
  assert.equal(html.match(/<meta property="og:url" content="([^"]+)"/)?.[1], canonical);
  assert.match(html, /<meta name="twitter:image" content="https:\/\/avoidflipkart\.com\/game\/social\.png/);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const game = graph.find(entity => entity['@type'] === 'VideoGame');
  assert.equal(game.url, canonical);
  assert.equal(game.isAccessibleForFree, true);
  assert.equal(game.aggregateRating, undefined);
  assert.match(html, /<main id="main"[^>]*>[\s\S]*?840 fictional cases[\s\S]*?documented Flipkart delivery casebook[\s\S]*?<\/main>/);
  assert.ok(read('../sitemap.xml').includes(`<loc>${canonical}</loc>`));
  assert.match(read('../robots.txt'), /Sitemap: https:\/\/avoidflipkart\.com\/sitemap\.xml/);
  assert.ok(JSON.parse(read('../vercel.json')).redirects.some(
    item => item.source === '/game/index.html' && item.destination === '/game/' && item.permanent,
  ));
});
