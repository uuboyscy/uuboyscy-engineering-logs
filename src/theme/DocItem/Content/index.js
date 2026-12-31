import React from 'react';
import DocItemContent from '@theme-original/DocItem/Content';
import LanguageFallbackNotice from '@site/src/components/LanguageFallbackNotice';

export default function Content(props) {
  return (
    <>
      <LanguageFallbackNotice />
      <DocItemContent {...props} />
    </>
  );
}
