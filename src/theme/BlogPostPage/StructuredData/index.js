import React from 'react';
import { useBlogPostStructuredData } from '@docusaurus/plugin-content-blog/client';
import { JsonLd, useBlogPostSeo } from '@site/src/components/pageSeo';

export default function BlogPostStructuredData() {
  const post = useBlogPostStructuredData();
  const withSeo = useBlogPostSeo();
  return <JsonLd data={withSeo(post)} />;
}
