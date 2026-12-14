import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const assets = {
  "/editorial/blog/dtspp-2-25000-sme-ai-cybersecurity-funding-hk.webp": "42db202b8577151105dbe72663643edac6d4f25592a09da6759affa521afd376",
  "/_img/editorial/blog/dtspp-2-25000-sme-ai-cybersecurity-funding-hk-560.webp": "0af57fbb3140e7cdb7f02ddf4bfe98b97b7b96cadc7e885180743d868ab41e31",
  "/editorial/blog/figures/sme-invoice-verification.webp": "a177231782cfe1de4eceb639380d4d36c83776be6fb8274e8ccb0a3dfdc4b434",
  "/editorial/blog/figures/warehouse-order-review.webp": "058d8053fa619ffe19f799b75b8dc577689cd8b301d38b7985f4b3d010429928",
  "/editorial/blog/enterprise-ai-agent-security-data-protection-hk.webp": "e2a3daea63f890373e93120c39cbbfde4c3b409434ffd74f677729863526ad29",
  "/_img/editorial/blog/enterprise-ai-agent-security-data-protection-hk-560.webp": "9b3737c82ba9604e7c19edcbb295617ce62fcff65347282c4d6b080ccd67a484",
  "/editorial/blog/figures/staff-security-key.webp": "a690839d247eed4c2ed09545ca9bfba3a1c9683189c8f5be687de62720d199b4",
  "/editorial/blog/figures/enterprise-recovery-check.webp": "0b25c21c908736511638b5185ab5094e4116f089f69b4a17ec990245b2b266f4"
};
for (const [path, expected] of Object.entries(assets)) {
  const data = Buffer.from(readFileSync('artwork/business-guides' + path + '.b64','ascii'), 'base64');
  if (createHash('sha256').update(data).digest('hex') !== expected) throw new Error('Invalid artwork ' + path);
  mkdirSync(dirname('public' + path), { recursive:true });
  writeFileSync('public' + path, data);
}
