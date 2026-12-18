// Builds the full HTML of one page. Used by the dev server and by scripts/prerender.mjs.
import { renderToStaticMarkup, renderToString } from 'react-dom/server';

const pages = import.meta.glob('./pages/*.jsx', { eager: true });

export const pageNames = Object.keys(pages).map((path) => path.slice('./pages/'.length, -'.jsx'.length));

export function renderPage(name, entryTags) {
  const { Head, Scripts, default: Page } = pages[`./pages/${name}.jsx`];
  // React prepends <link rel="preload" as="image"> hints for the images it renders; the original pages have none.
  const body = renderToString(<Page />).replace(/^(<link rel="preload"[^>]*\/>)+/, '');
  return `<!DOCTYPE html>
<html lang="en">
<head>
${renderToStaticMarkup(<Head />)}
</head>
<body>
<div id="root" data-page="${name}" style="display:contents">${body}</div>
${Scripts ? renderToStaticMarkup(<Scripts />) : ''}
${entryTags}
</body>
</html>
`;
}
