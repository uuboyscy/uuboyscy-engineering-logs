import React from 'react';
import { useBlogPost } from '@docusaurus/plugin-content-blog/client';
import BlogPostItemContent from '@theme-original/BlogPostItem/Content';
import LanguageFallbackNotice from '@site/src/components/LanguageFallbackNotice';

export default function Content(props) {
  const { isBlogPostPage } = useBlogPost();

  return (
    <>
      {isBlogPostPage && <LanguageFallbackNotice />}
      <BlogPostItemContent {...props} />
    </>
  );
}
