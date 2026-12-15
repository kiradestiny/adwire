// Restore the approved WebP sources as static assets during development and builds.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const photos = {
  "clients/peko-beauty-website-redesign.webp": "89980a6ced0a1aa916dc2b2ed4790ef5b6f626f9b2b76d6434fbe0586481e94a",
  "clients/peko-beauty-website-redesign-600.webp": "e66f3ed3d94fd416f728ed44c32684cc3c0b1cbe8b6a7bf62f0d0bcb8cc67d76",
  "clients/heyami-protein-tea-shopify-website.webp": "a6f3969c0bda705b6b88b891a6307c4cef1cfc6c3dfa4ae251669af457db6aa2",
  "clients/heyami-protein-tea-shopify-website-600.webp": "a5e9f8b35fc296e5fe3fe018bd58486f7d42b5f214218258a4c860eaba7835b1",
  "editorial/blog/emf-merged-into-bud-fund-2026-hk.webp": "feae5133169ac89f340a66f815aa9e726349bb16fe03e74bcb922b9ed777bd79",
  "_img/editorial/blog/emf-merged-into-bud-fund-2026-hk-560.webp": "952801d09cb8f3cf78a3244482b59483c54aa58f8687b3ddd7d2a2fd5f0d65cb",
  "editorial/blog/nittp-ai-training-application-guide-hk.webp": "1660b72af636150966b782a84e7aa5b1bbdd50d58d356c6f6754b74c1264f9bc",
  "_img/editorial/blog/nittp-ai-training-application-guide-hk-560.webp": "cbf889013fac40439d5774fb7d73f5f34a2f1a264db4c529a102833b5aa2815c",
  "editorial/blog/swd-dedicated-fund-ngo-it-projects-hk.webp": "136c5023502cc85a11923ec655b76957c4dd822a39734659995b623ad06bd323",
  "_img/editorial/blog/swd-dedicated-fund-ngo-it-projects-hk-560.webp": "aee76bb314e55aa6cb47f00c9780dc308d96bd9adbbf19295b1be57d93e81a30",
  "editorial/blog/tsf-trade-industrial-organisation-support-fund-guide-hk.webp": "86619701cd143a313ce827a71d340ce32be55c6cba6fa0401139f5872dc578bf",
  "_img/editorial/blog/tsf-trade-industrial-organisation-support-fund-guide-hk-560.webp": "cb64f84c45215ffc46f2840de7edeaa5240b9ef266a828f3d656e76f1a66b9f4",
  "editorial/blog/figures/online-store-photography.webp": "2f95d999e3fe8c921a4b8ad71b8a3050712ada204d1313bcc1b3811cff10bd01",
  "editorial/blog/figures/supplier-estimates.webp": "752804a8558b818ee6f78a81060848a014e29d74255fbea29b37bd1fed42281f",
  "editorial/blog/figures/industrial-inspection.webp": "59866cc3c58a2923f0a08ca54d8d42e1a080a6ec4f5bc7ae9413eec534440830",
  "editorial/blog/figures/training-curriculum.webp": "b1574e079a643239186c4e82f2daad1c02e31bfdbebd7722510527aba27f126f",
  "editorial/blog/figures/community-registration.webp": "4452abe192a6f0d567455771fce47ec643df981866bf098d7a60832b8e98b4a5",
  "editorial/blog/figures/ngo-system-plan.webp": "eb8c114c5eae73cb7d3ccb5e53c9646f43f9bf17cfb8b710ab42d590e225de2f",
  "editorial/blog/figures/trade-directory.webp": "0dfe0f1e9e1685ec14a865bf3aa26d6a80a0d475179d0c90a6ef86843bfb7926",
  "editorial/blog/figures/association-procurement.webp": "840118ec3b8b014ee9fd4ad2abc547eb6ddbe0d3e547ed5a7f4deb092243876d",
  "editorial/services/production/ring-studio.webp": "b791d5fd6245edace55b2dfff4056f137108effcf3b6578e38aba3694cd19c98",
  "editorial/services/production/cafe-interior.webp": "c4847bc497a2d073fa2e03c7b9bb02e40aacc81f7d277ab327f1d507ff2f9e8a",
  "editorial/services/production/event-coverage.webp": "1a2212234b08938d821b54947f6c48439f17d4348150fa40111b8f67dfc2ec9c",
  "editorial/services/production/corporate-interview.webp": "7323a7fd3dc2a3123153d4b09e6798701cb0634a21b86888392ed943c6ee6876",
  "editorial/services/production/team-portrait.webp": "a4ffc1f5be59fa4072f4c2a459c6adbdab6a4b65c33a47885c7288ffc0bc4240",
  "editorial/services/production/colour-grading.webp": "825413ddc0deda3c52d81eb1714c7cb4d6de106fa49564cc270b29ae7e060015",
  "editorial/services/production/podcast-studio.webp": "6bb071f69e9cd7a8c49abb1d11ee30ccf7dd6684c682094ebae1ca97b2e7c550",
  "editorial/services/production/post-production.webp": "6bc14d6b2fed56c5f0590b0618e5c486eab9c3dd656ce83e87926b2abf89d597",
  "editorial/services/production/aerial-coast.webp": "4cab7756619a00e18d175e2d7d124634c653f6b8ebda83bfc170bcbe8276f408",
  "editorial/services/ai-video/sneaker-commercial.webp": "d7a35985911925b9148037ccf37ea47935252b5929a06dbd8ea7fd0d97feb890",
  "editorial/services/ai-video/short-film.webp": "6a002139fbc57bebc3ff5b657a8ebfd94612b5fb678ff590a3f6e46361af9a45",
  "editorial/services/ai-video/product-scene.webp": "6c5134aa7c72461b15a5b07a240ec6ced9d738fbee362194284690a240a54e79",
  "editorial/services/ai-video/video-reframing.webp": "db92fb26060c59ef863639cc6eb5d0fe88323362f53f5da102ef4b8fa60e21fd",
  "editorial/services/ai-video/voiceover.webp": "b80758e6d612a2d3370bd06165c7f49f1d4720d9b1eb6aa0638e1ed339c80d9c",
  "editorial/services/ai-video/animated-charts.webp": "3d1d10fac53c7dd0c4b0cc1f5730652d5f679d1c2074a58bc07e848ad399f9e1",
  "editorial/services/ai-video/creative-variants.webp": "9f23bb5574398a822d24d354edc4538b31712fce8521f36801eadd0a05e2463f",
  "editorial/services/ai-video/channel-production.webp": "ef737f7ed1c10d00bf23b1a8fb58a69bf1ce5e43cbbd99eb24545174d5d94d5d",
  "editorial/services/ai-video/rights-review.webp": "3ffad4384dc86641eeb61f7a1d42c4183115f22c7b840f75e5becd473f1311a2"
};
for (const [path, hash] of Object.entries(photos)) {
  const data = readFileSync(join("artwork/editorial-1214", path + ".b64"), "ascii");
  const photo = Buffer.from(data, "base64");
  if (createHash("sha256").update(photo).digest("hex") !== hash) {
    throw new Error("Unexpected photo data for " + path);
  }
  const dest = join("public", path);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, photo);
}
