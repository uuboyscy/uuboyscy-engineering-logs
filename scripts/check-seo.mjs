import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from 'cheerio';

const origin = 'https://docs.uuboyscy.dev';
const read = path => fs.readFileSync('build/' + path, 'utf8');
const robots = read('robots.txt');
const listed = new Set();
const pages = new Map();

for (const file of ['404.html', 'zh-Hant/404.html']) {
  const $ = load(read(file));
  assert.match($('meta[name="robots"]').attr('content') ?? '', /noindex/, file);
  assert.equal($('link[rel="canonical"], link[hreflang], [data-language-fallback]').length, 0, file);
}

for (const file of ['sitemap.xml', 'zh-Hant/sitemap.xml']) {
  assert.ok(robots.includes('Sitemap: ' + origin + '/' + file), file);
  const xml = load(read(file), { xml: true });
  assert.ok(xml('url > loc').length, file);
  for (const loc of xml('url > loc')) {
    const url = xml(loc).text();
    assert.ok(!listed.has(url), 'Duplicate sitemap URL ' + url);
    listed.add(url);
  }
}

const titles = new Map();
let fallbacks = 0;
for (const file of fs.readdirSync('build', { recursive: true })) {
  if (!file.endsWith('index.html')) continue;
  const url = new URL(file.slice(0, -'index.html'.length), origin).href;
  const $ = load(read(file));
  const canonical = $('link[rel="canonical"]').attr('href');
  const language = $('html').attr('lang');
  const noindex = $('meta[name="robots"]').attr('content')?.includes('noindex');
  const alternates = Object.fromEntries($('link[hreflang]').toArray().map(link =>
    [$(link).attr('hreflang'), $(link).attr('href')]));
  const schema = $('script[type="application/ld+json"]').toArray().map(script =>
    JSON.parse($(script).text()));
  const description = $('meta[name="description"]').attr('content');
  const title = $('title').text();
  // Tag and author archives can share excerpts even when the page is translated.
  const body = $('html.docs-doc-page article .markdown, html.blog-post-page article .markdown').text().trim();
  pages.set(url, { canonical, language, alternates, body });

  assert.equal($('link[rel="canonical"]').length, 1, file);
  assert.equal($('meta[property="og:url"]').attr('content'), canonical, file);
  assert.equal(listed.has(url), !noindex && canonical === url, file);

  const isArticle = $('html.docs-doc-page article .theme-doc-markdown, html.blog-post-page article .markdown').length > 0;
  const expectsNotice = isArticle && url !== canonical && file.startsWith('zh-Hant/') && language === 'en';
  const notice = $('[data-language-fallback]');
  assert.equal(notice.length, expectsNotice ? 1 : 0, file);
  if (expectsNotice) {
    assert.equal(notice.closest('article').length, 1, file);
    assert.equal(notice.attr('lang'), 'zh-Hant', file);
    assert.match(notice.text(), /本文目前為英文/, file);
    assert.equal(notice.find('a[hreflang="en"]').attr('href'), canonical, file);
  }
  if (noindex) continue;

  assert.equal($('h1').length, 1, file);
  if (file.startsWith('zh-Hant/docs/category/')) {
    assert.match(description, /\p{Script=Han}/u, file);
  }
  assert.ok(description && !/^(---|Untitled|https?:)|tag description$/i.test(description), file);
  assert.equal($('meta[property="og:description"]').attr('content'), description, file);
  if (canonical !== url) {
    fallbacks++;
    assert.equal(canonical, url.replace('/zh-Hant/', '/'), file);
    assert.ok(listed.has(canonical), file);
    assert.equal(language, 'en', file);
    assert.deepEqual(alternates, {}, file);
  } else {
    const key = language + '/' + title;
    assert.ok(title && !titles.has(key), 'Duplicate title on ' + file + ' and ' + titles.get(key));
    titles.set(key, file);
  }

  if ($('html.docs-doc-page').length) {
    const crumbs = schema.find(item => item['@type'] === 'BreadcrumbList')?.itemListElement;
    assert.ok(crumbs?.length >= 2, file);
    assert.equal(crumbs.at(-1).item, canonical, file);
  }
  const isGuide = $('html.docs-doc-page').length && !/\/docs\/(category|Docusaurus)\//.test(url);
  const isPost = $('html.blog-post-page').length;
  if (isGuide || isPost) {
    const articles = schema.filter(item => ['BlogPosting', 'TechArticle'].includes(item['@type']));
    assert.equal(articles.length, 1, file);
    const [article] = articles;
    assert.equal(article['@type'], isPost ? 'BlogPosting' : 'TechArticle', file);
    assert.equal(article.url, canonical, file);
    assert.equal(article.mainEntityOfPage, canonical, file);
    assert.equal(article.inLanguage, language, file);
    assert.equal(article.description, description, file);
    assert.ok(article.headline && article.author, file);
  }
  for (const blog of schema.filter(item => item['@type'] === 'Blog')) {
    assert.equal(blog['@id'], canonical, file);
    for (const post of blog.blogPost) assert.ok(listed.has(post.url), post.url);
  }
}

for (const url of listed) {
  const page = pages.get(url);
  assert.equal(page?.canonical, url, url);
  const en = url.replace('/zh-Hant/', '/');
  const zh = en.replace(origin + '/', origin + '/zh-Hant/');
  const expected = listed.has(zh) ? { en, 'zh-Hant': zh, 'x-default': en } : {};
  if (url === zh && page.body) assert.notEqual(page.body, pages.get(en)?.body, url);
  assert.deepEqual(page.alternates, expected, url);
  assert.equal(page.language, url === zh ? 'zh-Hant' : 'en', url);
}

assert.ok(listed.has(origin + '/zh-Hant/docs/intro/'));
assert.ok(listed.has(origin + '/zh-Hant/docs/Data%20Pipeline/What%20is%20ETL/'));
console.log(`Verified ${pages.size} pages, ${listed.size} sitemap URLs and ${fallbacks} untranslated copies.`);
