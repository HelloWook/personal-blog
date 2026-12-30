// 글 썸네일을 Codex로 만들어 public/thumbnail 에 넣고, 글의 thumbnail 경로를 맞춘다.
//
//   pnpm thumbnail <글 폴더> "<장면>"
//   pnpm thumbnail scroll-study "쳇바퀴를 달리는 햄스터. 흐린 파란 벽 배경"
//
// 장면은 글 내용의 비유 하나로 쓴다. 햄스터의 동작, 소품 하나, 배경 색이면 충분하다.
// codex CLI 로그인이 필요하다.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
// 모든 썸네일이 같은 햄스터와 같은 톤으로 나오도록 붙이는 기준 사진
const REFERENCE = path.join(ROOT, 'public/thumbnail/blog-select-stack/index.jpg');
const TIMEOUT_MS = 5 * 60 * 1000;

const STYLE = `Use the built-in image_gen tool exactly once to create one new image, then copy the generated PNG to ./out.png in the current directory. Do nothing else. The attached image is the reference for the hamster character (same white-and-grey dwarf hamster with a dark stripe down its back, same size and proportions) and for the photographic style. Create a new scene; do not repeat its composition or background.

Use case: photorealistic-natural
Asset type: blog post thumbnail, landscape 3:2, shown as small as 176x110 px, so the hamster and the single prop must be large, centred and instantly readable, with quiet space around them.
Style: 35mm film photograph, soft natural light, gentle grain, slightly muted colours, shallow depth of field, calm and a little playful, like a page from an independent lifestyle magazine. The hamster is a real animal with natural anatomy, not a cartoon.
Avoid: any text, letters, numbers, logos, watermarks, screens, computers, neon, 3D-render look, people, clothing on the hamster other than what is described.`;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const [post, scene] = process.argv.slice(2);
if (!post || !scene) fail('사용법: pnpm thumbnail <글 폴더> "<장면>"');

const postDir = path.join(ROOT, 'contents/posts', post);
if (!fs.existsSync(postDir)) fail(`글 폴더가 없습니다: contents/posts/${post}`);

const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'thumbnail-'));
const generated = path.join(workDir, 'out.png');

console.log('이미지를 만드는 중입니다. 1분 안팎 걸립니다.');
const codex = spawnSync(
  'codex',
  ['exec', '--ignore-user-config', '--ephemeral', '--skip-git-repo-check', '-s', 'workspace-write', '-i', REFERENCE, '-'],
  { cwd: workDir, input: `${STYLE}\nScene: ${scene}\n`, encoding: 'utf8', timeout: TIMEOUT_MS }
);
if (codex.error?.code === 'ENOENT') fail('codex CLI를 찾을 수 없습니다. 설치하고 codex login 을 실행하세요.');
if (!fs.existsSync(generated)) fail(`이미지를 만들지 못했습니다.\n${codex.error?.message ?? codex.stderr}`);

const thumbnail = `/thumbnail/${post}/index.jpg`;
const output = path.join(ROOT, 'public', thumbnail);
fs.mkdirSync(path.dirname(output), { recursive: true });
await sharp(generated).resize(1200, 800).jpeg({ quality: 80, mozjpeg: true }).toFile(output);

for (const file of fs.readdirSync(postDir).filter((name) => name.endsWith('.mdx'))) {
  const filePath = path.join(postDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  fs.writeFileSync(filePath, content.replace(/^thumbnail:.*$/m, `thumbnail: '${thumbnail}'`));
}

console.log(`썸네일: public${thumbnail}\n원본: ${generated}`);
