import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';

export default function HomepageLayout({ title, description, children }) {
  // The homepage starts with the site name, so skip Layout's automatic suffix.
  return (
    <Layout description={description}>
      <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Head>
      {children}
    </Layout>
  );
}
