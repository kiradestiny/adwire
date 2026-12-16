import { createHash } from 'node:crypto';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const assets = {
  "/editorial/blog/undesirable-medical-advertisements-ordinance-cap-231-guide.webp": "c2350e3a1c24e8d741674c6da5a4761ee0cf66a33bb3e12f76449f83fcbbfc4d",
  "/_img/editorial/blog/undesirable-medical-advertisements-ordinance-cap-231-guide-560.webp": "9e37a7ab42ba19c9ad4780c6a91cd2da50516d434550443ef667351d016982f8",
  "/editorial/blog/clinic-licence-small-practice-exemption-hong-kong.webp": "ea359153adff4985cf80b3971579a0eaaf7660e915ce0c6800919231cd98fb97",
  "/_img/editorial/blog/clinic-licence-small-practice-exemption-hong-kong-560.webp": "e6be3ce71b233761b3df656cd4e8b055feeb837b11d590cb6aa36c37befbe411",
  "/editorial/blog/mdacs-hkmd-medical-device-listing-check-hong-kong.webp": "f7f05a1169720e8a4e86e9a996faf00efcf267af19e7dd7800c4b8876f792cb2",
  "/_img/editorial/blog/mdacs-hkmd-medical-device-listing-check-hong-kong-560.webp": "e43461a64e41e92fb2a9726aad7308234a549b121bbbcb9a9da9dadad258deb0",
  "/editorial/blog/figures/cap-231-health-product-ad-claims.webp": "c6d3e928b56fc078c84856a4e9f19f11ca40274408a5563e6c9524e8fdc54652",
  "/editorial/blog/figures/cap-231-cross-channel-ad-review.webp": "cf4cca3175bed19bbc5a4072da6ae9601295b45d6e2debc95dcf0eef04145352",
  "/editorial/blog/figures/hong-kong-clinic-licence-application-documents.webp": "2a9efaaa5e239c577e9eeeef6f43fb5fe93042648d7c496a8d956f9248647b21",
  "/editorial/blog/figures/hong-kong-clinic-licence-register-address-check.webp": "e915a338a090814363eb2f3a6704731f8b9eea1df6588ba6e4f6f536efb99d85",
  "/editorial/blog/figures/mdacs-hkmd-device-model-package-check.webp": "3a582fdd46e9745d81a0af5f88a15e457e9a6bce9a4f83af950179088e762ebd",
  "/editorial/blog/figures/mdacs-clinic-stock-verification.webp": "24a2366be787098bc59814f5f8b50b5494a29df148095e0ee79fbbbadad008ee",
  "/editorial/blog/figures/clinic-aggregate-booking-report-privacy.webp": "5f501223842eca00193948ddbf428ee3dd48589dd45e8461ee0f3765fb5d5f37",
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
  "/editorial/blog/figures/enterprise-recovery-check.webp": "0b25c21c908736511638b5185ab5094e4116f089f69b4a17ec990245b2b266f4",
  "/editorial/blog/wati-pricing-hong-kong-cover.webp": "4f6fff6b40abf90741b76547ad5249df796e18c54afbd38def11b4fed17f38c8",
  "/_img/editorial/blog/wati-pricing-hong-kong-cover-560.webp": "a8eb7e2a9f02f83692306809925e946d6ff9bbe6f4193a9ce015c2aad55fcbbe",
  "/editorial/blog/figures/wati-pricing-hong-kong-editorial.webp": "1c72d03ff3a88fee80fd8bc9c526e47318788340e5f580f28cc7dc496d23e19f",
  "/_img/editorial/blog/figures/wati-pricing-hong-kong-editorial-560.webp": "c2f487f0382c9e5e66ceb644bfb6c679e6218312676626f0f0c05d98114bcd1a",
  "/editorial/blog/whatsapp-api-cost-hong-kong-cover.webp": "751c9ef457f21e706420a1410451daef1d1257f7d8cd5ea7d0976144cbca2f13",
  "/_img/editorial/blog/whatsapp-api-cost-hong-kong-cover-560.webp": "461822a6c100e917f81e1fda202776bfa6e19fb06a14c3a59dcdbe81b9eec459",
  "/editorial/blog/figures/whatsapp-api-cost-hong-kong-editorial.webp": "4d90530ffebe80ee30552ef547358057c1aa842f5d719429d7e041207d93bd06",
  "/_img/editorial/blog/figures/whatsapp-api-cost-hong-kong-editorial-560.webp": "84b3020f1556eba58336908d03cba97410ccd66e5b4a9a1cf078ec764654eed8",
  "/editorial/blog/whatsapp-api-platform-comparison-hong-kong-cover.webp": "235300dc6bcac01b15532f72e332b197691b5458bfd1c09ec084c99410f93102",
  "/_img/editorial/blog/whatsapp-api-platform-comparison-hong-kong-cover-560.webp": "1ca6164e4fb9aa6937ce9935add6db1a0ff6f99e7c98fdf54f1985ed2e82f77f",
  "/editorial/blog/figures/whatsapp-api-platform-comparison-hong-kong-editorial.webp": "149ad612fb824802e356079bc2d4277da71793929503c147d1804d260881d9e4",
  "/_img/editorial/blog/figures/whatsapp-api-platform-comparison-hong-kong-editorial-560.webp": "5cc2960ffae1df0257467b838aeaf9ec50c3d18dc3cb77cee991f112ae91d858",
  "/editorial/blog/whatsapp-auto-reply-setup-guide-cover.webp": "41593b8a094ce9b257156d07bc5e8314a41c5e356da28117e4b3a572deadb5f0",
  "/_img/editorial/blog/whatsapp-auto-reply-setup-guide-cover-560.webp": "b1e19c627f1602c5e5bb16598e596ea8029e3ce8245d072656e6647417602452",
  "/editorial/blog/figures/whatsapp-auto-reply-setup-guide-editorial.webp": "51593a835018ba6fc0e0e8a3f3ea79ece22b07896a8551b6131823a0d412375c",
  "/_img/editorial/blog/figures/whatsapp-auto-reply-setup-guide-editorial-560.webp": "cdaaecfc762ab0e54ddea0eb54f92fca07f510cb29b1235b4467fe04670fc37e",
  "/editorial/blog/wan-3-happywan-ai-video-ads-hong-kong-cover.webp": "5cbddc51562f9bb18a28c6bed391de4f07fdf2c8037b1258f9e89686d5dffcb0",
  "/_img/editorial/blog/wan-3-happywan-ai-video-ads-hong-kong-cover-560.webp": "aa503a7e426f2d82aceb9c9167da35ba8c1aeecca9d37f3b8a0c698ecb526ba3",
  "/editorial/blog/figures/wan-3-happywan-ai-video-ads-hong-kong-editorial.webp": "0f4149479871a390c08cbeab428a17190f292ab97899b6f30c941e4490a0d3e6",
  "/_img/editorial/blog/figures/wan-3-happywan-ai-video-ads-hong-kong-editorial-560.webp": "f6ac9434154ed7b412d8c2aa2a7d9de9aa57e65278f8f809e2e2ad38ec4a0b52"
};
for (const [path, expected] of Object.entries(assets)) {
  const data = Buffer.from(readFileSync('artwork/business-guides' + path + '.b64','ascii'), 'base64');
  if (createHash('sha256').update(data).digest('hex') !== expected) throw new Error('Invalid artwork ' + path);
  mkdirSync(dirname('public' + path), { recursive:true });
  writeFileSync('public' + path, data);
}
