import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function googleVerification(): Plugin {
  return {
    name: 'google-site-verification',
    transformIndexHtml(html) {
      const token = (process.env.GOOGLE_SITE_VERIFICATION || '').trim();
      if (!token) return html;
      const safe = token.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      return html.replace('</head>', `      <meta name="google-site-verification" content="${safe}" />\n   </head>`);
    },
  };
}

export default defineConfig({
  plugins: [react(), googleVerification()],
  esbuild: {
    drop: ['console', 'debugger'],
  },
  build: {
    target: 'esnext',
    cssCodeSplit: true,
  },
});
