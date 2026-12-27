import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useLocation } from '@docusaurus/router';
import BlogLayout from '@theme-original/BlogLayout';

export default function Layout({ children, ...props }) {
  const { pathname } = useLocation();
  const index = useBaseUrl('/blog/');
  const { i18n: { currentLocale } } = useDocusaurusContext();
  return (
    <BlogLayout {...props}>
      {pathname === index && (
        <h1>{currentLocale === 'zh-Hant' ? '資料工程部落格' : 'Data Engineering Blog'}</h1>
      )}
      {children}
    </BlogLayout>
  );
}
