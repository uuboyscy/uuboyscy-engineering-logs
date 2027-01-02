import React from 'react';
import { useBreadcrumbsStructuredData } from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { JsonLd, usePageSeo } from '@site/src/components/pageSeo';

export default function Breadcrumbs({ breadcrumbs }) {
  const data = useBreadcrumbsStructuredData({ breadcrumbs });
  const { siteConfig: { title, url, baseUrl } } = useDocusaurusContext();
  const { canonical } = usePageSeo();
  const home = { '@type': 'ListItem', name: title, item: url + baseUrl };
  const items = [home, ...data.itemListElement].map((entry, index) => ({
    ...entry,
    position: index + 1,
    item: index === data.itemListElement.length ? canonical : new URL(entry.item).href.replace(/\/?$/, '/'),
  }));
  return <JsonLd data={{ ...data, itemListElement: items }} />;
}
