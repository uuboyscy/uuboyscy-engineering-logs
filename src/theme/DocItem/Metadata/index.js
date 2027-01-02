import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import DocItemMetadata from '@theme-original/DocItem/Metadata';
import { JsonLd, usePageSeo } from '@site/src/components/pageSeo';

export default function Metadata() {
  const { siteConfig: { url } } = useDocusaurusContext();
  const { metadata } = useDoc();
  const { canonical, language } = usePageSeo();
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': canonical + '#article',
    url: canonical,
    mainEntityOfPage: canonical,
    headline: metadata.title,
    description: metadata.description,
    inLanguage: language,
    isPartOf: { '@id': url + '/#website' },
    author: { '@id': url + '/#person' },
  };
  return (
    <>
      <DocItemMetadata />
      {!metadata.id.startsWith('Docusaurus/') && <JsonLd data={article} />}
    </>
  );
}
