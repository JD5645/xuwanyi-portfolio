// Cloudflare Pages 构建脚本：把站点文件组装到 dist/（与 tie-lei-design-portfolio 的构建方式一致）
import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, 'dist');

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of ['index.html', '.nojekyll', '_headers']) {
  await cp(join(root, file), join(output, file));
}
await cp(join(root, 'assets'), join(output, 'assets'), { recursive: true });

console.log(`Built ${output}`);
