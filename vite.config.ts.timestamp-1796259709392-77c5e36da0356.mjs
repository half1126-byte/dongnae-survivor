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
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html.replace(
            "</head>",
            '  <script type="module" src="/src/ait-sdk-entry.ts"></script>\n</head>'
          );
        }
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvc2Vzc2lvbnMvcmN3LTAxMmRieGxsbHd3ZGZyemdtempla3Vpei9tbnQvZG9uZ25hZS1zdXJ2aXZvci1hdXRvLWRlcGxveVwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL3Nlc3Npb25zL3Jjdy0wMTJkYnhsbGx3d2RmcnpnbXpqZWt1aXovbW50L2RvbmduYWUtc3Vydml2b3ItYXV0by1kZXBsb3kvdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL3Nlc3Npb25zL3Jjdy0wMTJkYnhsbGx3d2RmcnpnbXpqZWt1aXovbW50L2RvbmduYWUtc3Vydml2b3ItYXV0by1kZXBsb3kvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcbmltcG9ydCBmcyBmcm9tICdub2RlOmZzJztcbmltcG9ydCBwYXRoIGZyb20gJ25vZGU6cGF0aCc7XG5cbmZ1bmN0aW9uIGNvcHlEaXJSZWN1cnNpdmUoc3JjRGlyOiBzdHJpbmcsIGRlc3REaXI6IHN0cmluZykge1xuICBpZiAoIWZzLmV4aXN0c1N5bmMoc3JjRGlyKSkgcmV0dXJuO1xuICBmcy5ta2RpclN5bmMoZGVzdERpciwgeyByZWN1cnNpdmU6IHRydWUgfSk7XG4gIGZvciAoY29uc3QgZW50cnkgb2YgZnMucmVhZGRpclN5bmMoc3JjRGlyLCB7IHdpdGhGaWxlVHlwZXM6IHRydWUgfSkpIHtcbiAgICBjb25zdCBzcmNQYXRoID0gcGF0aC5qb2luKHNyY0RpciwgZW50cnkubmFtZSk7XG4gICAgY29uc3QgZGVzdFBhdGggPSBwYXRoLmpvaW4oZGVzdERpciwgZW50cnkubmFtZSk7XG4gICAgaWYgKGVudHJ5LmlzRGlyZWN0b3J5KCkpIGNvcHlEaXJSZWN1cnNpdmUoc3JjUGF0aCwgZGVzdFBhdGgpO1xuICAgIGVsc2UgZnMuY29weUZpbGVTeW5jKHNyY1BhdGgsIGRlc3RQYXRoKTtcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICBiYXNlOiAnLi8nLFxuICBwdWJsaWNEaXI6IGZhbHNlLFxuICBwbHVnaW5zOiBbXG4gICAge1xuICAgICAgbmFtZTogJ2FwcHMtaW4tdG9zcy1kdWFsLW1vZGUnLFxuICAgICAgdHJhbnNmb3JtSW5kZXhIdG1sOiB7XG4gICAgICAgIG9yZGVyOiBcInByZVwiLFxuICAgICAgICBoYW5kbGVyKGh0bWw6IHN0cmluZykge1xuICAgICAgICByZXR1cm4gaHRtbC5yZXBsYWNlKFxuICAgICAgICAgICc8L2hlYWQ+JyxcbiAgICAgICAgICAnICA8c2NyaXB0IHR5cGU9XCJtb2R1bGVcIiBzcmM9XCIvc3JjL2FpdC1zZGstZW50cnkudHNcIj48L3NjcmlwdD5cXG48L2hlYWQ+J1xuICAgICAgICApO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIGNsb3NlQnVuZGxlKCkge1xuICAgICAgICBjb25zdCBvdXREaXIgPSBwYXRoLnJlc29sdmUocHJvY2Vzcy5jd2QoKSwgJ2Rpc3QnKTtcbiAgICAgICAgY29weURpclJlY3Vyc2l2ZShwYXRoLnJlc29sdmUocHJvY2Vzcy5jd2QoKSwgJ2Fzc2V0cycpLCBwYXRoLmpvaW4ob3V0RGlyLCAnYXNzZXRzJykpO1xuICAgICAgICBmb3IgKGNvbnN0IGZpbGUgb2YgWydtYW5pZmVzdC5qc29uJywgJ2ljb24tNjAwLnBuZycsICcubm9qZWt5bGwnXSkge1xuICAgICAgICAgIGNvbnN0IHNyY0ZpbGUgPSBwYXRoLnJlc29sdmUocHJvY2Vzcy5jd2QoKSwgZmlsZSk7XG4gICAgICAgICAgaWYgKGZzLmV4aXN0c1N5bmMoc3JjRmlsZSkpIHtcbiAgICAgICAgICAgIGZzLmNvcHlGaWxlU3luYyhzcmNGaWxlLCBwYXRoLmpvaW4ob3V0RGlyLCBmaWxlKSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9LFxuICAgIH0sXG4gIF0sXG4gIGJ1aWxkOiB7XG4gICAgb3V0RGlyOiAnZGlzdCcsXG4gICAgYXNzZXRzSW5saW5lTGltaXQ6IDAsXG4gIH0sXG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBdVksU0FBUyxvQkFBb0I7QUFDcGEsT0FBTyxRQUFRO0FBQ2YsT0FBTyxVQUFVO0FBRWpCLFNBQVMsaUJBQWlCLFFBQWdCLFNBQWlCO0FBQ3pELE1BQUksQ0FBQyxHQUFHLFdBQVcsTUFBTSxFQUFHO0FBQzVCLEtBQUcsVUFBVSxTQUFTLEVBQUUsV0FBVyxLQUFLLENBQUM7QUFDekMsYUFBVyxTQUFTLEdBQUcsWUFBWSxRQUFRLEVBQUUsZUFBZSxLQUFLLENBQUMsR0FBRztBQUNuRSxVQUFNLFVBQVUsS0FBSyxLQUFLLFFBQVEsTUFBTSxJQUFJO0FBQzVDLFVBQU0sV0FBVyxLQUFLLEtBQUssU0FBUyxNQUFNLElBQUk7QUFDOUMsUUFBSSxNQUFNLFlBQVksRUFBRyxrQkFBaUIsU0FBUyxRQUFRO0FBQUEsUUFDdEQsSUFBRyxhQUFhLFNBQVMsUUFBUTtBQUFBLEVBQ3hDO0FBQ0Y7QUFFQSxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixNQUFNO0FBQUEsRUFDTixXQUFXO0FBQUEsRUFDWCxTQUFTO0FBQUEsSUFDUDtBQUFBLE1BQ0UsTUFBTTtBQUFBLE1BQ04sb0JBQW9CO0FBQUEsUUFDbEIsT0FBTztBQUFBLFFBQ1AsUUFBUSxNQUFjO0FBQ3RCLGlCQUFPLEtBQUs7QUFBQSxZQUNWO0FBQUEsWUFDQTtBQUFBLFVBQ0Y7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLE1BQ0EsY0FBYztBQUNaLGNBQU0sU0FBUyxLQUFLLFFBQVEsUUFBUSxJQUFJLEdBQUcsTUFBTTtBQUNqRCx5QkFBaUIsS0FBSyxRQUFRLFFBQVEsSUFBSSxHQUFHLFFBQVEsR0FBRyxLQUFLLEtBQUssUUFBUSxRQUFRLENBQUM7QUFDbkYsbUJBQVcsUUFBUSxDQUFDLGlCQUFpQixnQkFBZ0IsV0FBVyxHQUFHO0FBQ2pFLGdCQUFNLFVBQVUsS0FBSyxRQUFRLFFBQVEsSUFBSSxHQUFHLElBQUk7QUFDaEQsY0FBSSxHQUFHLFdBQVcsT0FBTyxHQUFHO0FBQzFCLGVBQUcsYUFBYSxTQUFTLEtBQUssS0FBSyxRQUFRLElBQUksQ0FBQztBQUFBLFVBQ2xEO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBLEVBQ0EsT0FBTztBQUFBLElBQ0wsUUFBUTtBQUFBLElBQ1IsbUJBQW1CO0FBQUEsRUFDckI7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
