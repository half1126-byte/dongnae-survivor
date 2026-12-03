// vite.config.ts
import { defineConfig } from "file:///sessions/rcw-012dbxlllwwdfrzgmzjekuiz/mnt/dongnae-survivor-auto-deploy/node_modules/vite/dist/node/index.js";
import fs from "node:fs";
import path from "node:path";
function copyDirRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) copyDirRecursive(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}
var vite_config_default = defineConfig({
  base: "./",
  publicDir: false,
  plugins: [
    {
      name: "apps-in-toss-dual-mode",
      transformIndexHtml(html) {
        return html.replace(
          "</head>",
          '  <script type="module" src="/src/ait-sdk-entry.ts"></script>\n</head>'
        );
      },
      closeBundle() {
        const outDir = path.resolve(process.cwd(), "dist");
        copyDirRecursive(path.resolve(process.cwd(), "assets"), path.join(outDir, "assets"));
        for (const file of ["manifest.json", "icon-600.png", ".nojekyll"]) {
          const srcFile = path.resolve(process.cwd(), file);
          if (fs.existsSync(srcFile)) {
            fs.copyFileSync(srcFile, path.join(outDir, file));
          }
        }
      }
    }
  ],
  build: {
    outDir: "dist",
    assetsInlineLimit: 0
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvc2Vzc2lvbnMvcmN3LTAxMmRieGxsbHd3ZGZyemdtempla3Vpei9tbnQvZG9uZ25hZS1zdXJ2aXZvci1hdXRvLWRlcGxveVwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL3Nlc3Npb25zL3Jjdy0wMTJkYnhsbGx3d2RmcnpnbXpqZWt1aXovbW50L2RvbmduYWUtc3Vydml2b3ItYXV0by1kZXBsb3kvdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL3Nlc3Npb25zL3Jjdy0wMTJkYnhsbGx3d2RmcnpnbXpqZWt1aXovbW50L2RvbmduYWUtc3Vydml2b3ItYXV0by1kZXBsb3kvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcbmltcG9ydCBmcyBmcm9tICdub2RlOmZzJztcbmltcG9ydCBwYXRoIGZyb20gJ25vZGU6cGF0aCc7XG5cbmZ1bmN0aW9uIGNvcHlEaXJSZWN1cnNpdmUoc3JjRGlyOiBzdHJpbmcsIGRlc3REaXI6IHN0cmluZykge1xuICBpZiAoIWZzLmV4aXN0c1N5bmMoc3JjRGlyKSkgcmV0dXJuO1xuICBmcy5ta2RpclN5bmMoZGVzdERpciwgeyByZWN1cnNpdmU6IHRydWUgfSk7XG4gIGZvciAoY29uc3QgZW50cnkgb2YgZnMucmVhZGRpclN5bmMoc3JjRGlyLCB7IHdpdGhGaWxlVHlwZXM6IHRydWUgfSkpIHtcbiAgICBjb25zdCBzcmNQYXRoID0gcGF0aC5qb2luKHNyY0RpciwgZW50cnkubmFtZSk7XG4gICAgY29uc3QgZGVzdFBhdGggPSBwYXRoLmpvaW4oZGVzdERpciwgZW50cnkubmFtZSk7XG4gICAgaWYgKGVudHJ5LmlzRGlyZWN0b3J5KCkpIGNvcHlEaXJSZWN1cnNpdmUoc3JjUGF0aCwgZGVzdFBhdGgpO1xuICAgIGVsc2UgZnMuY29weUZpbGVTeW5jKHNyY1BhdGgsIGRlc3RQYXRoKTtcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICBiYXNlOiAnLi8nLFxuICBwdWJsaWNEaXI6IGZhbHNlLFxuICBwbHVnaW5zOiBbXG4gICAge1xuICAgICAgbmFtZTogJ2FwcHMtaW4tdG9zcy1kdWFsLW1vZGUnLFxuICAgICAgdHJhbnNmb3JtSW5kZXhIdG1sKGh0bWwpIHtcbiAgICAgICAgcmV0dXJuIGh0bWwucmVwbGFjZShcbiAgICAgICAgICAnPC9oZWFkPicsXG4gICAgICAgICAgJyAgPHNjcmlwdCB0eXBlPVwibW9kdWxlXCIgc3JjPVwiL3NyYy9haXQtc2RrLWVudHJ5LnRzXCI+PC9zY3JpcHQ+XFxuPC9oZWFkPidcbiAgICAgICAgKTtcbiAgICAgIH0sXG4gICAgICBjbG9zZUJ1bmRsZSgpIHtcbiAgICAgICAgY29uc3Qgb3V0RGlyID0gcGF0aC5yZXNvbHZlKHByb2Nlc3MuY3dkKCksICdkaXN0Jyk7XG4gICAgICAgIGNvcHlEaXJSZWN1cnNpdmUocGF0aC5yZXNvbHZlKHByb2Nlc3MuY3dkKCksICdhc3NldHMnKSwgcGF0aC5qb2luKG91dERpciwgJ2Fzc2V0cycpKTtcbiAgICAgICAgZm9yIChjb25zdCBmaWxlIG9mIFsnbWFuaWZlc3QuanNvbicsICdpY29uLTYwMC5wbmcnLCAnLm5vamVreWxsJ10pIHtcbiAgICAgICAgICBjb25zdCBzcmNGaWxlID0gcGF0aC5yZXNvbHZlKHByb2Nlc3MuY3dkKCksIGZpbGUpO1xuICAgICAgICAgIGlmIChmcy5leGlzdHNTeW5jKHNyY0ZpbGUpKSB7XG4gICAgICAgICAgICBmcy5jb3B5RmlsZVN5bmMoc3JjRmlsZSwgcGF0aC5qb2luKG91dERpciwgZmlsZSkpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSxcbiAgICB9LFxuICBdLFxuICBidWlsZDoge1xuICAgIG91dERpcjogJ2Rpc3QnLFxuICAgIGFzc2V0c0lubGluZUxpbWl0OiAwLFxuICB9LFxufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQXVZLFNBQVMsb0JBQW9CO0FBQ3BhLE9BQU8sUUFBUTtBQUNmLE9BQU8sVUFBVTtBQUVqQixTQUFTLGlCQUFpQixRQUFnQixTQUFpQjtBQUN6RCxNQUFJLENBQUMsR0FBRyxXQUFXLE1BQU0sRUFBRztBQUM1QixLQUFHLFVBQVUsU0FBUyxFQUFFLFdBQVcsS0FBSyxDQUFDO0FBQ3pDLGFBQVcsU0FBUyxHQUFHLFlBQVksUUFBUSxFQUFFLGVBQWUsS0FBSyxDQUFDLEdBQUc7QUFDbkUsVUFBTSxVQUFVLEtBQUssS0FBSyxRQUFRLE1BQU0sSUFBSTtBQUM1QyxVQUFNLFdBQVcsS0FBSyxLQUFLLFNBQVMsTUFBTSxJQUFJO0FBQzlDLFFBQUksTUFBTSxZQUFZLEVBQUcsa0JBQWlCLFNBQVMsUUFBUTtBQUFBLFFBQ3RELElBQUcsYUFBYSxTQUFTLFFBQVE7QUFBQSxFQUN4QztBQUNGO0FBRUEsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsTUFBTTtBQUFBLEVBQ04sV0FBVztBQUFBLEVBQ1gsU0FBUztBQUFBLElBQ1A7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLG1CQUFtQixNQUFNO0FBQ3ZCLGVBQU8sS0FBSztBQUFBLFVBQ1Y7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGNBQWM7QUFDWixjQUFNLFNBQVMsS0FBSyxRQUFRLFFBQVEsSUFBSSxHQUFHLE1BQU07QUFDakQseUJBQWlCLEtBQUssUUFBUSxRQUFRLElBQUksR0FBRyxRQUFRLEdBQUcsS0FBSyxLQUFLLFFBQVEsUUFBUSxDQUFDO0FBQ25GLG1CQUFXLFFBQVEsQ0FBQyxpQkFBaUIsZ0JBQWdCLFdBQVcsR0FBRztBQUNqRSxnQkFBTSxVQUFVLEtBQUssUUFBUSxRQUFRLElBQUksR0FBRyxJQUFJO0FBQ2hELGNBQUksR0FBRyxXQUFXLE9BQU8sR0FBRztBQUMxQixlQUFHLGFBQWEsU0FBUyxLQUFLLEtBQUssUUFBUSxJQUFJLENBQUM7QUFBQSxVQUNsRDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFBQSxFQUNBLE9BQU87QUFBQSxJQUNMLFFBQVE7QUFBQSxJQUNSLG1CQUFtQjtBQUFBLEVBQ3JCO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
