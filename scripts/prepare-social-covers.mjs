// Decode the versioned OG images for Next's static export. Never bundle source data.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = "public/social/20261213";
const covers = {
  "home": "796dc03f176ad6e40f789c40ef8afcc53d1a6284b20ce07c6ffb9a9a0814f16b",
  "services": "d53de9d067c47ae2e4840cd2c14dac3dfc8cfee1e2ff86c70ba278e3b3ba4b82",
  "about": "edfa950cfae066ac104d220314e1f96a61c1948a7f6dc13be82e7fa52bf22e19",
  "contact": "506433768c853091a501ac29bdb4e42863c3c2194ffbcc15277513ab9dfa2fd1",
  "portfolio": "0bfa45ab8491432d0df696e9d16e1b3cd889db81d81913b84ae6a9d686e97a2e",
  "web": "a1f3f8e9f5d8d546471f76ca9e7e43f065761c974455a44f08c96ca245b2b5fd",
  "ecommerce": "a1d930d10cfdb573a8a565ca25a4b2953511bae78c64ad84e5a7bf7f31e04cc6",
  "system": "dc75f71dd4f542ce42193ff1df87df2a21db910ae219cc4f093536a8fb50a370",
  "ai": "cb6188ce7b508c11a6a092089213f14905fc61d38a045e5f69362fe3bf6c45b8",
  "ai-agency": "6dba57dcbac7545e4c1c526261db56ed49b8cc9a1ec0f2b852af0de6bff53eef",
  "automation": "53af240f262fd17ac362bf17b2dfd64c72a84b26a56f8b5d5a3fc88172179a30",
  "consulting": "2ef4fc1a27460d27c77193c33b30f290daf81a748a54e04a1c4792fcb8fd3fbd",
  "crm-erp": "3ff20eb69a62aa9654464bd057d69776cbfd1e8b3e60ac52805f7b94cdd45902",
  "pos-system": "b19f11fa4b10b5a1328d8622f2a992d28b1c922ccfb52891918bfbb83fc5e540",
  "membership-system": "442b84e34087edf7825e5742ad6abb192a06effc165fe6aeb142c56812dd38c7",
  "property-management-system": "e57b4aed09cf89a2112bb824c921c72766f86a5f484f7048688773c063fd4906",
  "education": "c0108e96362cd91ce468b2c9137a1a8363d099b926f0359dda19eb96817398e3",
  "healthcare": "6b6b824e7ced17f282d5bc3486f8c8865a5541af4cfe0e63f616d60e254d318c",
  "whatsapp-api": "f8fed1b2c6727fd3b3909d02123edbda6d510805bc6c3efbb67ef134ba9d58e7",
  "bud-fund": "d1562cb1098cb5b014910b29459ace598dde082948ec9e59b0c21a554fc48546",
  "seo": "2dfd6aa8d91d4e962d820ac8037a114681f9dfe05734123aa95c89acc9517551",
  "geo": "c85e46119f2155182e3ff4fcf46f2460d1152f742d61e0d26468e521cd79bd62",
  "ads": "53f0fbf091b304aaabfddbfd7d5473ccb2fb72f232d4e94dc6a1c04d11876c10",
  "social": "9d4aad08562356fa3770967ac080c410d3ff917d916322c4ba777b0a1073e2f6",
  "china-market": "e0ba669118368b8e5ffeb002daef1d5841fafab508df9a206ed9108007b96043",
  "hong-kong-market": "940b8fa6587d61eb241325b2dbf01317413408584a16a38a6deb5c869ecaff4b",
  "kol": "dd0d3826ec26fe211093dd2112a009e9ee5f16a11a7b06f0cfb22b7f81497129",
  "video": "6305290de2b0ccb344e889615d4a80085202cb294d7b959e9066cabef138aa13",
  "ai-video": "ac88d1a4f56402a038cb07b5d8207888588f22e2de200dbea32a9510f74ec6db",
  "production": "0f39649c8516d5a96b3a07063d394edbdc2600daf5d181e5f66916220a0a7fbe"
};
mkdirSync(output, { recursive: true });
for (const [slug, hash] of Object.entries(covers)) {
  const encoded = readFileSync(join("artwork/social", slug + ".jpg.b64"), "ascii");
  const jpg = Buffer.from(encoded, "base64");
  if (createHash("sha256").update(jpg).digest("hex") !== hash) {
    throw new Error("Unexpected social cover data for " + slug);
  }
  writeFileSync(join(output, slug + ".jpg"), jpg);
}
