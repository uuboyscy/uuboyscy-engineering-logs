import fs from 'node:fs';
import path from 'node:path';
import { flattenRoutes } from '@docusaurus/utils';

const translations = {
  docs: 'i18n/zh-Hant/docusaurus-plugin-content-docs/current/',
  blog: 'i18n/zh-Hant/docusaurus-plugin-content-blog/',
};

function readBody(file) {
  return fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
    .replace(/^---\n[\s\S]*?\n---\n/, '').trim();
}

// Docusaurus serves the original when a translation is missing. Some existing
// translations are also exact copies, even where the front matter differs.
function isUntranslated(source) {
  if (!source) return false;
  const file = source.replace(/^@site\//, '');
  for (const [folder, localized] of Object.entries(translations)) {
    if (!file.startsWith(folder + '/') && !file.startsWith(localized)) continue;
    const prefix = file.startsWith(localized) ? localized : folder + '/';
    const relative = file.slice(prefix.length);
    const translation = path.resolve(__dirname, '..', localized, relative);
    const original = path.resolve(__dirname, '..', folder, relative);
    return !fs.existsSync(translation) ||
      (fs.existsSync(original) && readBody(translation) === readBody(original));
  }
  return false;
}

export function contentLanguages({ siteConfig }) {
  return {
    name: 'content-languages',
    allContentLoaded({ allContent, actions }) {
      const { loadedVersions } = allContent['docusaurus-plugin-content-docs'].default;
      const { blogPosts } = allContent['docusaurus-plugin-content-blog'].default;
      const pages = [
        ...loadedVersions.flatMap(version => version.docs),
        ...blogPosts.map(post => post.metadata),
      ];
      const untranslated = pages.filter(page => isUntranslated(page.source))
        .map(page => new URL(page.permalink, siteConfig.url).pathname.replace(/\/?$/, '/'));
      actions.setGlobalData({ untranslated });
    },
  };
}

export function createSitemapItems({ routes, siteConfig, defaultCreateSitemapItems }) {
  const pages = siteConfig.baseUrl === '/zh-Hant/'
    ? flattenRoutes(routes).filter(route => !isUntranslated(route.metadata?.sourceFilePath))
    : routes;
  return defaultCreateSitemapItems({ routes: pages, siteConfig });
}
