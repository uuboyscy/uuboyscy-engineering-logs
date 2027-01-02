import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePageSeo } from '@site/src/components/pageSeo';

export default function LanguageFallbackNotice() {
  const { i18n: { currentLocale } } = useDocusaurusContext();
  const { canonical, language } = usePageSeo();

  if (currentLocale !== 'zh-Hant' || language !== 'en') return null;

  return (
    <aside className="alert alert--info margin-bottom--md" lang="zh-Hant" data-language-fallback>
      本文目前為英文。<a href={canonical} hrefLang="en">前往英文原文</a>
    </aside>
  );
}
