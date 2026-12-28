import React from 'react';
import { useBlogListPageStructuredData } from '@docusaurus/plugin-content-blog/client';
import { JsonLd, useBlogPostSeo, usePageSeo } from '@site/src/components/pageSeo';

export default function BlogStructuredData(props) {
  const blog = useBlogListPageStructuredData(props);
  const withSeo = useBlogPostSeo();
  const { canonical, language } = usePageSeo();
  return <JsonLd data={{
    ...blog,
    '@id': canonical,
    mainEntityOfPage: canonical,
    inLanguage: language,
    blogPost: blog.blogPost.map(withSeo),
  }} />;
}
