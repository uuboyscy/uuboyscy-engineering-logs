// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import { contentLanguages, createSitemapItems } from './plugins/contentLanguages.js';

const siteTitle = 'UCode';
const siteByline = `${siteTitle} by UUBOYSCY`;
const socialImage = 'img/icons/icon-512.png';

const config = {
  title: siteTitle,
  tagline: 'You code.',
  favicon: 'img/favicon.ico',

  // The URL where your site will be deployed
  // url: 'https://uuboyscy.github.io', // GitHub Pages URL
  // baseUrl: '/uuboyscy-engineering-logs/', // Include trailing slash and your repository name
  url: 'https://docs.uuboyscy.dev',
  baseUrl: '/',
  // GitHub Pages serves directory indexes and redirects slashless URLs.
  trailingSlash: true,

  // GitHub pages deployment config
  organizationName: 'uuboyscy', // Your GitHub username
  projectName: 'uuboyscy-engineering-logs', // Your repository name

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-Hant'],
    localeConfigs: {
      en: { label: 'English', direction: 'ltr' },
      'zh-Hant': { label: '中文', direction: 'ltr' },
    },
  },

  plugins: [contentLanguages],
  presets: [
    [
      'classic',
      {
        sitemap: {
          createSitemapItems,
          changefreq: null,
          priority: null,
        },
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          exclude: ['**/10_Scrapy Guide.md', '**/11_Scrapy Pipeline.md'],
        },
        blog: {
          blogDescription: 'Read UCode articles on data engineering, cloud architecture, and building reliable data pipelines.',
          feedOptions: { title: siteTitle },
          showReadingTime: true,
          blogSidebarTitle: 'All Posts',
          blogSidebarCount: 'ALL', // Show all posts in the sidebar
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        gtag: {
          trackingID: 'G-JF6RDBGGTJ',
          anonymizeIP: true,
        },
      },
    ],
  ],

  themeConfig: {
    image: socialImage,
    colorMode: {
      defaultMode: 'dark', // Set the default mode to dark
      disableSwitch: false, // Allow users to switch between light and dark mode
      respectPrefersColorScheme: false, // Respect the user's OS-level preference
    },
    navbar: {
      title: siteTitle,
      logo: {
        alt: `${siteTitle} logo`,
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        { to: '/blog', label: 'Blog', position: 'left' },
        {
          type: 'localeDropdown', // Enables the language switcher
          position: 'right', // Position in the navbar
        },
        {
          href: 'https://github.com/uuboyscy/uuboyscy-engineering-logs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Information',
          items: [
            {
              label: 'About Me',
              to: '/',
            },
            {
              label: 'About This Page',
              to: '/about_this_page'
            },
            {
              label: 'TibaMe Page',
              href: 'https://www.tibame.com/teacher/uuboyscy'
            }
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/docusaurus',
            },
            {
              label: 'Discord',
              href: 'https://discordapp.com/invite/docusaurus',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/uuboyscy/uuboyscy-engineering-logs',
            },
          ],
        },
      ],
      copyright: `${siteByline} · Copyright © ${new Date().getFullYear()} uuboyscy. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    metadata: [
      { property: 'og:site_name', content: siteTitle },
      { property: 'og:image:alt', content: `${siteTitle} logo` },
      { name: 'twitter:image:alt', content: `${siteTitle} logo` },
      { name: 'author', content: 'UUBOY (uuboyscy / 施丞優)' },
    ],
  },
  headTags: [
    ...[16, 32, 48, 192, 512].map((size) => ({
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/png',
        sizes: `${size}x${size}`,
        href: `/img/icons/favicon-${size}x${size}.png`,
      },
    })),
    {
      tagName: 'link',
      attributes: {
        rel: 'icon',
        type: 'image/svg+xml',
        sizes: 'any',
        href: '/img/favicon.svg',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'manifest',
        href: '/site.webmanifest',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        sizes: '192x192',
        href: '/img/icons/apple-touch-icon.png',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#172235',
      },
    },
    // Declare a <link> preconnect tag
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://docs.uuboyscy.dev',
      },
    },
    // Declare some json-ld structured data
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org/',
        '@graph': [
          {
            '@type': 'Person',
            '@id': 'https://docs.uuboyscy.dev/#person',
            name: 'UUBOY',
            alternateName: ['uuboy', 'uuboyscy', 'Allen Shi', '施丞優'],
            url: 'https://docs.uuboyscy.dev/',
            jobTitle: 'Data Engineering Expert',
            sameAs: [
              'https://github.com/uuboyscy',
              'https://www.linkedin.com/in/chengyou-shi/',
              'https://www.tibame.com/teacher/uuboyscy',
            ],
            description: 'Data engineer specializing in scalable pipelines, cloud data architecture, and data governance.',
          },
          {
            '@type': 'WebSite',
            '@id': 'https://docs.uuboyscy.dev/#website',
            url: 'https://docs.uuboyscy.dev/',
            name: siteTitle,
            alternateName: [siteByline],
            image: `https://docs.uuboyscy.dev/${socialImage}`,
            publisher: { '@id': 'https://docs.uuboyscy.dev/#person' },
          },
        ],
      }),
    },
  ],
  markdown: {
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'warn' },
  },
  themes: ['@docusaurus/theme-mermaid'],
};

export default config;
