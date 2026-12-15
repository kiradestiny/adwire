import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const assets = {
  "/editorial/blog/google-ads-medical-aesthetics-policy-hong-kong-2027.webp": "075f663199de81c875490a59f1cac32be72925f383b62ddeb68072522b3c530f",
  "/_img/editorial/blog/google-ads-medical-aesthetics-policy-hong-kong-2027-560.webp": "0e2e2468c7aee68eea3bf6f5f4d6c3e35062f2a1aa7bd71beeea1ad8f0cd32d7",
  "/editorial/blog/figures/hk-clinic-mdacs-product-check.webp": "883bef7d1ccc719de68c402b904f9b300505aefbce9963655e974a1ead1e98d3",
  "/editorial/blog/figures/hk-beauty-medical-website-separation.webp": "14daa72b518cad90d9fea7d004ede971e842ecbeb3faa44b5670176e3021a3c5",
  "/editorial/blog/meta-muse-hong-kong-small-business-ads-guide-hk.webp": "9dd30672d1e0187947b65f85b79012e7f836cc3bb450ec05718fe969954217ad",
  "/_img/editorial/blog/meta-muse-hong-kong-small-business-ads-guide-hk-560.webp": "03780be7f7498143a84cb5ee316f1f5bc0471d2d7cd154bc572f89febfc850de",
  "/editorial/blog/figures/muse-private-room-dining.webp": "297cf42574522c8a102ba82941e410afbb351ff7403002eba332ade489006e4d",
  "/editorial/blog/figures/muse-customer-booking-calendar.webp": "a253232c8f219463e8e998fb2239371bcf4916ae03ccfd1a5a033aa426482a43",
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
