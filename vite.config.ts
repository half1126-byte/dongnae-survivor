import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function copyDirRecursive(srcDir: string, destDir: string) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) copyDirRecursive(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [
    {
      name: 'apps-in-toss-dual-mode',
      transformIndexHtml: {
        order: "pre",
        handler(html: string) {
        return html.replace(
          '</head>',
          '  <script type="module" src="/src/ait-sdk-entry.ts"></script>\n</head>'
        );
        },
      },
      closeBundle() {
        const outDir = path.resolve(process.cwd(), 'dist');
        copyDirRecursive(path.resolve(process.cwd(), 'assets'), path.join(outDir, 'assets'));
        for (const file of ['manifest.json', 'icon-600.png', '.nojekyll']) {
          const srcFile = path.resolve(process.cwd(), file);
          if (fs.existsSync(srcFile)) {
            fs.copyFileSync(srcFile, path.join(outDir, file));
          }
        }
      },
    },
  ],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
