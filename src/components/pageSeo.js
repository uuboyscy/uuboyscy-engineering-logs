import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import { useAlternatePageUtils } from '@docusaurus/theme-common/internal';

// Docusaurus content metadata can omit the trailing slash even when routes
// include it. Normalize links used in both the blog index and individual posts.
export function useBlogPostSeo() {
  const { i18n: { currentLocale, defaultLocale, localeConfigs } } = useDocusaurusContext();
  const { untranslated } = usePluginData('content-languages');
  const baseUrl = localeConfigs[currentLocale].baseUrl;
  return post => {
    const path = new URL(post.url).pathname.replace(/\/?$/, '/');
    const language = untranslated.includes(path) ? defaultLocale : currentLocale;
    const locale = localeConfigs[language];
    const root = locale.url + locale.baseUrl;
    const url = new URL(path.slice(baseUrl.length), root).href;
    const blogPath = post.isPartOf && new URL(post.isPartOf['@id']).pathname;
    return {
      ...post,
      '@id': url,
      url,
      mainEntityOfPage: url,
      inLanguage: language,
      isPartOf: blogPath ? {
        '@type': 'Blog',
        '@id': new URL(blogPath.slice(baseUrl.length).replace(/\/?$/, '/'), root).href,
      } : undefined,
    };
  };
}

export function usePageSeo() {
  const { i18n: { currentLocale, defaultLocale, locales } } = useDocusaurusContext();
  const { createUrl } = useAlternatePageUtils();
  const { untranslated } = usePluginData('content-languages');
  const urls = Object.fromEntries(locales.map(locale => [
    locale, new URL(createUrl({ locale, fullyQualified: true })),
  ]));
  const hasTranslation = !untranslated.includes(urls[currentLocale].pathname);
  const language = hasTranslation ? currentLocale : defaultLocale;
  return { canonical: urls[language].href, language, hasTranslation, urls };
}

export function JsonLd({ data }) {
  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify(data).replace(/</g, '\\u003c')}
      </script>
    </Head>
  );
}
