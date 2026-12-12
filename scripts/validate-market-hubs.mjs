import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), "utf8");
const errors = [];
const requireFile = (...parts) => {
  const file = path.join(root, ...parts);
  if (!fs.existsSync(file)) errors.push(`Missing required file: ${parts.join("/")}`);
};
const requireText = (source, needle, message) => {
  if (!source.includes(needle)) errors.push(message);
};
const forbidText = (source, needle, message) => {
  if (source.includes(needle)) errors.push(message);
};
const requireRegex = (source, pattern, message) => {
  if (!pattern.test(source)) errors.push(message);
};

requireFile("app", "motorcycles", "scooters", "page.tsx");
requireFile("app", "motorcycles", "expressway-legal", "page.tsx");
requireFile("lib", "kawasakiBigBikeExpansion2026.ts");

const motorcycles = read("app", "motorcycles", "page.tsx");
const sitemaps = read("lib", "sitemaps.ts");
const brandPage = read("app", "motorcycles", "[make]", "page.tsx");
const brandGrowth = read("lib", "brandSeoGrowth.ts");
const tier23Models = read("lib", "phTier23ModelsBase.ts");
const tier23Index = read("lib", "phTier23Models.ts");
const kawasakiExpansion = read("lib", "kawasakiBigBikeExpansion2026.ts");
const compareBuilder = read("components", "CompareBuilder.tsx");
const recommendationData = read("lib", "data.ts");
const recommendationRoute = read("app", "recommendations", "[slug]", "page.tsx");
const expresswayGuide = read("app", "motorcycles", "expressway-legal", "page.tsx");

requireText(
  motorcycles,
  'title: "Motorcycle Price List Philippines 2026 | MotoIndex"',
  "Motorcycle hub must target the motorcycle price-list intent in its title."
);
requireText(
  motorcycles,
  "<h1>Motorcycle prices in the Philippines</h1>",
  "Motorcycle hub must keep a direct Philippines price-intent H1."
);
requireText(
  motorcycles,
  'href="/motorcycles/scooters"',
  "Motorcycle hub must link directly to the national scooter authority page."
);
forbidText(
  motorcycles,
  'href="/recommendations#scooters"',
  "Motorcycle hub must not route national scooter intent to a generic recommendation fragment."
);
requireText(
  motorcycles,
  "marketMedianPrice",
  "Motorcycle hub must expose dataset-derived market summary statistics."
);
requireText(
  motorcycles,
  'href="/recommendations/motorcycles-under-100k"',
  "Motorcycle hub must link budget intent to the canonical under-100K guide."
);
requireText(
  motorcycles,
  'href="/recommendations/motorcycles-400cc-plus-philippines"',
  "Motorcycle hub must link 400cc+ intent to the canonical guide."
);

if (fs.existsSync(path.join(root, "app", "motorcycles", "scooters", "page.tsx"))) {
  const scooters = read("app", "motorcycles", "scooters", "page.tsx");
  requireText(scooters, 'path: "/motorcycles/scooters"', "Scooter hub metadata must self-canonicalize.");
  requireText(scooters, "Scooters in the Philippines", "Scooter hub must use the national scooter intent in visible copy.");
  requireText(scooters, "currentScooters", "Scooter hub must derive its inventory from current canonical motorcycle data.");
  requireText(scooters, "StatRow", "Scooter hub must expose dataset summary statistics.");
  requireText(scooters, "DataTable", "Scooter hub must include a compact comparable price/spec table.");
  requireText(
    scooters,
    '/recommendations/best-scooters-philippines',
    "Scooter hub must link to the national best-scooters editorial authority guide."
  );
  for (const slug of [
    "125cc-scooters-philippines",
    "150cc-scooters-philippines",
    "155cc-scooters-philippines",
    "160cc-scooters-philippines",
    "maxi-scooters-philippines",
    "honda-scooters-philippines",
    "yamaha-scooters-philippines",
    "suzuki-scooters-philippines"
  ]) {
    requireText(
      scooters,
      `/recommendations/${slug}`,
      `Scooter hub must link to child cluster ${slug}.`
    );
  }
  requireText(scooters, 'href="/methodology"', "Scooter hub must expose methodology.");
  requireText(scooters, 'href="/data-sources"', "Scooter hub must expose source policy.");
}

requireText(
  sitemaps,
  '/motorcycles/scooters',
  "National scooter authority page must be included in the motorcycle sitemap."
);

for (const token of [
  'path: "/motorcycles/expressway-legal"',
  'DOTC Department Order No. 2007-38',
  'NLEX Corporation',
  'Toll Regulatory Board',
  'motorcycles-400cc-plus-philippines',
  'engineCc >= 400'
]) {
  requireText(expresswayGuide, token, `Expressway authority hub missing required token: ${token}`);
}
requireText(
  sitemaps,
  '/motorcycles/expressway-legal',
  "Expressway motorcycle authority page must be included in the motorcycle sitemap."
);
for (const token of [
  '"400cc motorcycle price Philippines"',
  '"expressway legal motorcycles Philippines"',
  '"400cc motorcycles and expressway planning"',
  '"What to verify before an expressway trip"',
  '"Where can I check the Philippine expressway motorcycle rule?"'
]) {
  requireText(recommendationData, token, `400cc recommendation cluster missing token: ${token}`);
}
for (const token of [
  '400cc motorcycles and expressway planning',
  'what to verify before an expressway trip',
  'where can i check the philippine expressway motorcycle rule',
  'href="/motorcycles/expressway-legal"'
]) {
  requireText(recommendationRoute.toLowerCase(), token.toLowerCase(), `400cc recommendation renderer missing authority behavior: ${token}`);
}

for (const [slug, label, title, modelToken] of [
  ["honda", "Honda", "Honda big bikes in the Philippines", "CB650R, CBR650R, Rebel, X-ADV and Gold Wing"],
  ["yamaha", "Yamaha", "Yamaha big bikes in the Philippines", "TMAX Tech Max, YZF-R7 and YZF-R1M"]
]) {
  requireText(brandGrowth, `${slug}: {`, `${label} must have a brand SEO growth profile for big-bike intent.`);
  const profileStart = brandGrowth.indexOf(`${slug}: {`);
  const profileEnd = brandGrowth.indexOf("\n  },", profileStart);
  const profile = profileStart >= 0 && profileEnd > profileStart ? brandGrowth.slice(profileStart, profileEnd) : "";
  for (const token of ["bigBikeMinCc: 400", title, modelToken]) {
    requireText(profile, token, `${label} brand growth profile missing big-bike token: ${token}`);
  }
}

requireText(
  brandGrowth,
  'kawasaki: {',
  "Kawasaki must have a brand SEO growth profile for big-bike intent."
);
for (const token of [
  'bigBikeMinCc: 400',
  'Kawasaki Big Bikes Philippines',
  'Kawasaki big bikes in the Philippines'
]) {
  requireText(brandGrowth, token, `Kawasaki brand growth profile missing big-bike token: ${token}`);
}
for (const token of [
  "const bigBikeMinCc = brandGrowth?.bigBikeMinCc",
  'id="big-bikes"',
  "bigBikeTitle",
  "bigBikeDescription"
]) {
  requireText(brandPage, token, `Brand page missing dataset-driven big-bike behavior: ${token}`);
}
requireRegex(
  tier23Models,
  /id: "kawasaki-ninja-zx-4rr"[\s\S]{0,800}?srp: 505000[\s\S]{0,1400}?sourceUrl: "https:\/\/kawasakileisurebikes\.ph\/motorcycles\/supersports\/ninja-zx-4rr\//,
  "Kawasaki ZX-4RR must use the current Kawasaki Philippines MSRP/source."
);
requireRegex(
  tier23Models,
  /id: "kawasaki-ninja-h2"[\s\S]{0,500}?model: "Ninja H2 Carbon"[\s\S]{0,800}?srp: 1917200[\s\S]{0,1400}?sourceUrl: "https:\/\/www\.kawasakileisurebikes\.ph\/motorcycles\/supersports\/ninja-h2-carbon\//,
  "Kawasaki Ninja H2 canonical must display the current Philippine Ninja H2 Carbon name and source."
);
requireText(
  tier23Index,
  'kawasakiBigBikeExpansion2026',
  "Kawasaki big-bike expansion must be included in the public motorcycle dataset."
);
for (const id of [
  "kawasaki-ninja-650",
  "kawasaki-z650",
  "kawasaki-z900",
  "kawasaki-z-h2",
  "kawasaki-versys-650",
  "kawasaki-vulcan-s",
  "kawasaki-eliminator"
]) {
  requireText(kawasakiExpansion, `id: "${id}"`, `Kawasaki expansion missing verified current model: ${id}`);
}
for (const sourcePath of [
  "https://www.kawasaki-lifestyle.com/en/motorcycles/ninja/ninja-650-2026.html",
  "https://www.kawasaki-lifestyle.com/en/motorcycles/z/z650-2024.html",
  "https://moto.yugatech.com/motorcycle/kawasaki-motorcycle-price-list-philippines-2026/",
  "https://www.kawasaki-lifestyle.com/en/motorcycles/z/z-h2-2024.html",
  "https://www.kawasaki-lifestyle.com/en/motorcycles/versys/versys-650-2026.html",
  "https://www.kawasaki-lifestyle.com/en/motorcycles/vulcan/vulcan-s-2026.html",
  "https://www.kawasaki-lifestyle.com/en/motorcycles/eliminator/eliminator-500-2026.html"
]) {
  requireText(kawasakiExpansion, sourcePath, `Kawasaki expansion missing reviewed Philippine price source: ${sourcePath}`);
}
for (const token of [
  'useSearchParams',
  'searchParams.get("make")',
  'model.makeSlug===makeFilter',
  'Compare ${activeMake} motorcycles'
]) {
  requireText(compareBuilder, token, `Compare builder must honor brand-filtered entry points: ${token}`);
}
for (const [slug, label] of [["honda", "Honda"], ["yamaha", "Yamaha"], ["kawasaki", "Kawasaki"]]) {
  for (const route of [
    ["app", "motorcycles", `${slug}-big-bike`],
    ["app", "motorcycles", `${slug}-big-bikes`],
    ["app", "motorcycles", slug, "big-bike"],
    ["app", "motorcycles", slug, "big-bikes"]
  ]) {
    if (fs.existsSync(path.join(root, ...route))) {
      errors.push(`Thin ${label} big-bike route must not exist: ${route.join("/")}`);
    }
  }
}


requireText(
  recommendationRoute,
  'guide.slug === "best-scooters-philippines"',
  "Best-scooters editorial guide must declare its national scooter parent hub."
);
requireText(
  recommendationRoute,
  'href="/motorcycles/scooters"',
  "Best-scooters editorial guide must link back to the national scooter authority hub."
);

for (const token of [
  'seoTitle: "Best Scooters Philippines 2026: Prices, Specs & Picks"',
  '"Honda vs Yamaha scooters"',
  '"125cc scooter choices for city use"',
  '"150cc, 155cc and 160cc scooters"',
  '"Maxi-scooters and larger scooters"',
  '"honda-scooters-philippines"',
  '"yamaha-scooters-philippines"',
  '"suzuki-scooters-philippines"',
  'seoTitle: "Honda Scooter Price Philippines 2026: Models & Price List"',
  'seoTitle: "Yamaha Scooter Price Philippines 2026: Models & Price List"',
  'seoTitle: "Suzuki Scooter Price Philippines 2026: Models & Price List"'
]) {
  requireText(recommendationData, token, `Scooter recommendation architecture missing token: ${token}`);
}
for (const token of [
  'honda vs yamaha scooters',
  'best scooter in the philippines',
  '125cc, 150cc, 155cc and 160cc scooters',
  'what should i compare before buying a scooter'
]) {
  requireText(recommendationRoute.toLowerCase(), token, `Scooter recommendation renderer missing answer logic: ${token}`);
}
for (const token of [
  'const scooterGuideHref = ["honda", "yamaha", "suzuki"].includes(make)',
  'href="/recommendations/best-scooters-philippines"',
  'href="/motorcycles/scooters"',
  'Best scooters Philippines guide'
]) {
  requireText(brandPage, token, `Brand hub missing scooter authority link behavior: ${token}`);
}

for (const token of [
  'seoTitle: "125cc Scooter Price Philippines 2026 | Models & Specs"',
  'seoTitle: "150cc Scooter Prices Philippines 2026 | Models & Specs"',
  'seoTitle: "155cc Scooter Prices Philippines 2026 | Yamaha Models"',
  'seoTitle: "160cc Scooter Price Philippines 2026 | Models & Specs"',
  'primaryKeyword: "150cc scooters Philippines"',
  'primaryKeyword: "155cc scooters Philippines"',
  '"125cc scooter price range in the Philippines"',
  '"150cc-class scooter price range"',
  '"155cc scooter price range in the Philippines"',
  '"160cc scooter price range in the Philippines"'
]) {
  requireText(recommendationData, token, `Scooter displacement cluster missing SEO token: ${token}`);
}
for (const token of [
  'const scooterCcCluster = [',
  'Exact 155cc models only',
  'Compare the nearby scooter classes',
  'how much is a 125cc scooter',
  'how much is a 150cc-class scooter',
  'what 155cc scooters are available',
  'how much is a 155cc scooter',
  'how much is a 160cc scooter'
]) {
  requireText(recommendationRoute.toLowerCase(), token.toLowerCase(), `Scooter displacement renderer missing behavior: ${token}`);
}
const modelEntity = read("components", "MotorcycleEntityPage.tsx");
for (const token of [
  'const scooterClassGuide = /scooter/i.test(model.category)',
  '"/recommendations/125cc-scooters-philippines"',
  '"/recommendations/150cc-scooters-philippines"',
  '"/recommendations/155cc-scooters-philippines"',
  'model.engineCc === 155',
  '"/recommendations/160cc-scooters-philippines"',
  'Compare this model in the {scooterClassGuide.label}'
]) {
  requireText(modelEntity, token, `Motorcycle model pages missing scooter-class internal-link behavior: ${token}`);
}
const nextConfig = read("next.config.mjs");
forbidText(
  nextConfig,
  '{ source: "/recommendations/155cc-scooters-philippines", destination: "/recommendations/150cc-scooters-philippines", permanent: true }',
  "Exact 155cc scooter guide must not redirect into the broader 150cc-class guide."
);

for (const token of [
  'seoTitle: "Motorcycles Below 150cc Philippines: Prices 2026"',
  'seoTitle: "Business Motorcycles Philippines: Prices & Specs 2026"',
  'seoTitle: "Street Motorcycles Philippines: Prices & Specs 2026"',
  'primaryKeyword: "business motorcycles Philippines"',
  '"pang negosyo motorcycle Philippines"',
  'primaryKeyword: "street motorcycles Philippines"',
  '"below 150cc motorcycle price Philippines"'
]) {
  requireText(recommendationData, token, `Competitor-gap guide missing SEO token: ${token}`);
}
for (const token of [
  'case "motorcycles-below-150cc-philippines"',
  'case "business-motorcycles-philippines"',
  'case "street-motorcycles-philippines"'
]) {
  requireText(recommendationData, token, `Competitor-gap selector missing: ${token}`);
}
for (const slug of [
  "motorcycles-below-150cc-philippines",
  "business-motorcycles-philippines",
  "street-motorcycles-philippines"
]) {
  requireText(motorcycles, `href="/recommendations/${slug}"`, `Motorcycle hub must expose competitor-gap guide: ${slug}`);
}
for (const token of [
  "below 150cc motorcycle price range",
  "tmx, ytx and barako work-bike differences",
  "street motorcycle price range in the philippines"
]) {
  requireText(recommendationRoute.toLowerCase(), token, `Competitor-gap renderer missing original answer logic: ${token}`);
}

if (errors.length) {
  console.error("Market hub validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Market hub validation passed: motorcycle price-list hub and national scooter authority architecture are intact.");
