import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Dev server: render the requested page on every request, the same way the build prerenders it.
// "/" -> index, "/tours" and "/tours.html" -> tours. Everything else (assets/, css/, src/) is served by Vite.
const devPages = () => ({
  name: 'dev-pages',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const { pathname } = new URL(req.url, 'http://localhost');
      const name = pathname === '/' ? 'index' : pathname.slice(1).replace(/\.html$/, '');
      try {
        const { renderPage, pageNames } = await server.ssrLoadModule('/src/document.jsx');
        if (!pageNames.includes(name)) return next();
        const html = renderPage(name, '<script type="module" src="/src/main.jsx"></script>');
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(await server.transformIndexHtml(req.url, html));
      } catch (error) {
        server.ssrFixStacktrace(error);
        next(error);
      }
    });
  },
});

// Keys read from .env (see .env.example); without them the forms and map routes would silently break.
const REQUIRED_ENV = ['VITE_WEB3FORMS_ACCESS_KEY', 'VITE_ORS_API_KEY'];

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const missing = REQUIRED_ENV.filter((key) => !env[key]);
  if (missing.length) {
    throw new Error(`Missing in .env: ${missing.join(', ')} (copy .env.example to .env and fill it in)`);
  }
  return {
    appType: 'custom',
    plugins: [react(), devPages()],
    build: {
      outDir: 'dist',
      assetsDir: 'js',
      manifest: true,
      rollupOptions: { input: 'src/main.jsx' },
    },
  };
});
