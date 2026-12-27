import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { PageMetadata, useThemeConfig } from '@docusaurus/theme-common';
import { DEFAULT_SEARCH_TAG } from '@docusaurus/theme-common/internal';
import SearchMetadata from '@theme/SearchMetadata';
import { usePageSeo } from '@site/src/components/pageSeo';

// These Docusaurus archive pages only supply a title.
const archiveDescriptions = {
  '/blog/tags/': {
    en: 'Browse UCode articles by topic, including Apache Spark, workflow orchestration, dbt and data governance.',
    'zh-Hant': '依主題瀏覽 UCode 文章，從 Apache Spark、流程排程到 dbt 與資料治理。',
  },
  '/blog/authors/': {
    en: 'Meet the authors of the UCode engineering blog and browse their published articles.',
    'zh-Hant': '認識 UCode 技術部落格的作者，依作者瀏覽發表的工程實務文章。',
  },
  '/blog/authors/uuboyscy/': {
    en: 'Read articles by UUBOY (Allen Shi) on data pipelines, distributed processing and the role of AI in data engineering.',
    'zh-Hant': '閱讀 UUBOY（施丞優）撰寫的資料管線、分散式運算與 AI 時代資料工程實務文章。',
  },
};

// The default theme advertises every locale, including untranslated copies.
// Generate the same head for static HTML and client-side navigation.
export default function SiteMetadata() {
  const { i18n: { defaultLocale, locales, localeConfigs } } = useDocusaurusContext();
  const { metadata, image } = useThemeConfig();
  const { canonical, language, hasTranslation, urls } = usePageSeo();
  const htmlLang = localeConfigs[language].htmlLang;
  const description = archiveDescriptions[urls[defaultLocale].pathname]?.[language];

  // The static error document is a file, not a directory or a language pair.
  if (/^\/404\.html\/?$/.test(urls[defaultLocale].pathname)) {
    return <Head><meta name="robots" content="noindex" /></Head>;
  }

  return (
    <>
      <Head>
        <html lang={htmlLang} />
        <body />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="og:url" content={canonical} />
        <meta property="og:locale" content={htmlLang.replace('-', '_')} />
        <link rel="canonical" href={canonical} />
        {hasTranslation && locales.map(locale => (
          <link key={locale} rel="alternate" hrefLang={localeConfigs[locale].htmlLang} href={urls[locale].href} />
        ))}
        {hasTranslation && <link rel="alternate" hrefLang="x-default" href={urls[defaultLocale].href} />}
        {hasTranslation && locales.filter(locale => locale !== language).map(locale => (
          <meta key={locale} property="og:locale:alternate" content={localeConfigs[locale].htmlLang.replace('-', '_')} />
        ))}
      </Head>
      <PageMetadata image={image} description={description} />
      <SearchMetadata tag={DEFAULT_SEARCH_TAG} locale={language} />
      <Head>
        {metadata.map((item, index) => <meta key={index} {...item} />)}
      </Head>
    </>
  );
}
