# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

### Installation

```
$ npm install
```

### Local Development

```
$ npx docusaurus start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ npx docusaurus build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Check search metadata

Run `npm run build && npm run check:seo` to check both languages. The check reads the generated HTML and sitemaps, including canonical URLs, language links, titles, descriptions, article data and breadcrumbs.

When adding a tutorial, start with a descriptive H1 and a short explanation of what the reader can do. Use a `description` in the front matter if the first line is a heading, an image or a code sample. Link to related guides with relative Markdown file paths so Docusaurus can check them during the build.

Keep the same source path and slug for each translation. The site compares the English and Traditional Chinese Markdown bodies without front matter. A missing or identical translation remains accessible through the language switcher, but points to the English canonical URL and stays out of the Traditional Chinese sitemap. A translated body restores both language links on the next full build.

### Deployment

Using SSH:

```
$ USE_SSH=true npx docusaurus deploy
```

Not using SSH:

```
$ GIT_USER=<Your GitHub username> npx docusaurus deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
