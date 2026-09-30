import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const ROOT = '/home/z/my-project/public/images';

const STYLE = 'professional stone showroom product photography, full-frame texture filling the entire image, soft even studio lighting, ultra sharp detail, high resolution, photorealistic, no text, no watermark, no hands, no objects';

const texture = (name, character) =>
  `Full-frame top-down photograph of polished ${name} granite slab surface. ${character}. Natural stone with visible mineral grain and polished mirror-like finish. ${STYLE}`;

const interior = (desc) =>
  `${desc}. Architectural interior photography, warm natural lighting, premium editorial style, photorealistic, high resolution, no text, no watermark, no people`;

const JOBS = [
  // ============ HERO ============
  { out: 'hero/home-hero.jpg', size: '1536x768', prompt: `Cinematic wide photograph of a massive polished black granite slab standing upright in a minimalist luxury stone showroom, warm ivory off-white walls, dramatic soft spot lighting, polished concrete floor with subtle reflection, architectural composition, premium atmosphere, photorealistic, high resolution, no text, no people` },

  // ============ CTA TEXTURE ============
  { out: 'cta/cta-dark.jpg', size: '1536x768', prompt: texture('charcoal black granite', 'deep dark charcoal base with subtle bronze and grey mineral veins running across, dramatic low-key lighting') },

  // ============ PRODUCTS — BLACK ============
  { out: 'products/black-galaxy/hero.jpg', size: '1024x1024', prompt: texture('Black Galaxy', 'deep jet black base densely scattered with small golden-bronze sparkling copper flecks like stars in a night sky') },
  { out: 'products/absolute-black/hero.jpg', size: '1024x1024', prompt: texture('Absolute Black', 'uniform pure jet black with extremely fine subtle grain, minimal variation, deep polished sheen') },
  { out: 'products/black-pearl/hero.jpg', size: '1024x1024', prompt: texture('Black Pearl', 'charcoal black base with subtle silver-grey metallic flecks and gentle greenish-grey swirling clouds') },

  // ============ PRODUCTS — WHITE ============
  { out: 'products/kashmir-white/hero.jpg', size: '1024x1024', prompt: texture('Kashmir White', 'soft ivory white base with fine grey speckles, small dark garnet dots and light warm beige patches') },
  { out: 'products/moon-white/hero.jpg', size: '1024x1024', prompt: texture('Moon White', 'creamy white base with flowing soft grey and warm beige movement, delicate cloudy veining') },
  { out: 'products/white-galaxy/hero.jpg', size: '1024x1024', prompt: texture('White Galaxy', 'bright white base with fine grey and shimmering gold speckles scattered evenly across the surface') },

  // ============ PRODUCTS — GREY ============
  { out: 'products/steel-grey/hero.jpg', size: '1024x1024', prompt: texture('Steel Grey', 'uniform medium-dark steel grey with fine consistent mineral grain and subtle darker speckling') },
  { out: 'products/sira-grey/hero.jpg', size: '1024x1024', prompt: texture('Sira Grey', 'light ash grey with subtle darker grey speckling and faint soft clouds of charcoal tone') },
  { out: 'products/viscount-white/hero.jpg', size: '1024x1024', prompt: texture('Viscount White', 'silky pale white-grey with soft flowing darker grey veins moving gently across the surface') },

  // ============ PRODUCTS — BROWN ============
  { out: 'products/tan-brown/hero.jpg', size: '1024x1024', prompt: texture('Tan Brown', 'rich reddish-brown base with black and dark chocolate grains forming a dense mosaic pattern with occasional burgundy crystals') },
  { out: 'products/coffee-brown/hero.jpg', size: '1024x1024', prompt: texture('Coffee Brown', 'deep coffee brown with swirling darker chocolate tones and subtle golden-amber hints') },
  { out: 'products/english-teak/hero.jpg', size: '1024x1024', prompt: texture('English Teak', 'warm teak-brown with wood-grain-like wavy veins of darker and lighter brown flowing horizontally') },

  // ============ PRODUCTS — RED ============
  { out: 'products/imperial-red/hero.jpg', size: '1024x1024', prompt: texture('Imperial Red', 'vivid deep red base with black and dark grey mineral grains distributed evenly') },
  { out: 'products/ruby-red/hero.jpg', size: '1024x1024', prompt: texture('Ruby Red', 'strong crimson red with dense black speckles and occasional brighter pink crystal clusters') },
  { out: 'products/lakha-red/hero.jpg', size: '1024x1024', prompt: texture('Lakha Red', 'bright rich red with flowing waves of black, grey and white minerals creating movement') },

  // ============ PRODUCTS — GREEN ============
  { out: 'products/kuppam-green/hero.jpg', size: '1024x1024', prompt: texture('Kuppam Green', 'pale sage green with fine even grain and soft lighter mint patches') },
  { out: 'products/green-pearl/hero.jpg', size: '1024x1024', prompt: texture('Green Pearl', 'dark forest green with shimmering metallic silver-grey flecks and subtle darker green waves') },
  { out: 'products/hassan-green/hero.jpg', size: '1024x1024', prompt: texture('Hassan Green', 'medium jungle green with darker green and black mottled pattern and fine grain') },

  // ============ PRODUCTS — BLUE ============
  { out: 'products/vizag-blue/hero.jpg', size: '1024x1024', prompt: texture('Vizag Blue', 'deep navy blue with sweeping diagonal waves of grey, black and teal minerals') },
  { out: 'products/bahama-blue/hero.jpg', size: '1024x1024', prompt: texture('Bahama Blue', 'dark ocean blue with swirling movement of grey, warm gold and charcoal tones') },
  { out: 'products/lavender-blue/hero.jpg', size: '1024x1024', prompt: texture('Lavender Blue', 'muted grey-lavender with soft flowing waves of slate blue and lilac mineral tones') },

  // ============ PRODUCTS — PINK ============
  { out: 'products/rosy-pink/hero.jpg', size: '1024x1024', prompt: texture('Rosy Pink', 'warm rosy pink with grey and white mineral speckles and fine even grain') },
  { out: 'products/chima-pink/hero.jpg', size: '1024x1024', prompt: texture('Chima Pink', 'soft blush pink with fine even grain and gentle cream-coloured patches') },
  { out: 'products/imperial-pink/hero.jpg', size: '1024x1024', prompt: texture('Imperial Pink', 'elegant light pink with fine dark red veining and light quartz sparkle') },

  // ============ APPLICATIONS (GALLERY) ============
  { out: 'gallery/kitchen-01.jpg', size: '1344x768', prompt: interior('Luxury modern kitchen with a polished black granite countertop and full-height natural stone backsplash, matte dark cabinetry, warm under-cabinet lighting') },
  { out: 'gallery/kitchen-02.jpg', size: '1344x768', prompt: interior('Bright elegant kitchen with a large island featuring a white granite countertop, minimalist ivory interiors, morning sunlight through tall windows') },
  { out: 'gallery/staircase-01.jpg', size: '864x1152', prompt: interior('Modern staircase with polished natural stone treads floating against a warm plaster wall, minimalist luxury home interior, soft directional light') },
  { out: 'gallery/floor-01.jpg', size: '1344x768', prompt: interior('Spacious luxury hotel lobby with highly polished granite flooring reflecting warm light, tall columns, architectural symmetry') },
  { out: 'gallery/wall-01.jpg', size: '1152x864', prompt: interior('Contemporary living room with a natural stone feature wall in warm grey tones, low modern furniture, warm minimalist interior') },
  { out: 'gallery/commercial-01.jpg', size: '1344x768', prompt: interior('Premium commercial reception desk clad in polished dark granite, luxury office lobby, warm spot lighting, architectural photography') },
  { out: 'gallery/vanity-01.jpg', size: '864x1152', prompt: interior('Luxury bathroom vanity with a polished stone countertop and large frameless mirror, warm spa-like atmosphere, brass fixtures') },
  { out: 'gallery/exterior-01.jpg', size: '1344x768', prompt: interior('Modern house facade with natural stone cladding on exterior walls, warm evening light, landscaped entrance, architectural photography') },

  // ============ SHOWROOM ============
  { out: 'showroom/yard-01.jpg', size: '1344x768', prompt: `Granite slab storage yard with long rows of large polished stone slabs standing upright on steel A-frame racks, warm late afternoon sunlight, glimpse of green hills in the background, industrial photography, photorealistic, high resolution, no text, no people` },
  { out: 'showroom/showroom-01.jpg', size: '1344x768', prompt: `Premium natural stone showroom interior with large granite slabs displayed upright in a row, warm ceiling spotlights grazing the polished surfaces, minimalist architecture, photorealistic, high resolution, no text, no people` },

  // ============ ABOUT ============
  { out: 'about/arch-01.jpg', size: '1344x768', prompt: `Architectural detail photograph of a natural stone wall with dramatic raking light and deep shadow, minimalist composition, premium material photography, warm ivory and charcoal tones, photorealistic, high resolution, no text` },
  { out: 'about/craft-01.jpg', size: '1152x864', prompt: `Close-up photograph of stacked polished granite slab edges showing layered stone thickness and crisp polished arris, warm side light, shallow depth of field, premium material photography, photorealistic, high resolution, no text, no people` },
];

const CONCURRENCY = 2;

function ensureDir(p) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
}

function listTargets() {
  return JOBS.map((j) => ({ ...j, abs: path.join(ROOT, j.out) })).filter(
    (j) => !fs.existsSync(j.abs)
  );
}

async function generate(zai, job, attempt = 1) {
  try {
    const res = await zai.images.generations.create({
      prompt: job.prompt,
      size: job.size,
    });
    const b64 = res?.data?.[0]?.base64;
    if (!b64) throw new Error('empty base64 response');
    const buf = Buffer.from(b64, 'base64');
    if (buf.length < 20000) throw new Error(`suspiciously small file (${buf.length} bytes)`);
    ensureDir(job.abs);
    fs.writeFileSync(job.abs, buf);
    console.log(`[OK] ${job.out} (${(buf.length / 1024).toFixed(0)} KB)`);
  } catch (err) {
    console.error(`[FAIL ${attempt}] ${job.out}: ${err.message}`);
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 8000 * attempt));
      return generate(zai, job, attempt + 1);
    }
    console.error(`[DEAD] ${job.out}`);
  }
}

async function main() {
  const targets = listTargets();
  console.log(`Total jobs: ${JOBS.length}, remaining: ${targets.length}`);
  if (targets.length === 0) {
    console.log('All images already generated.');
    return;
  }
  const zai = await ZAI.create();
  let idx = 0;
  async function worker(wid) {
    while (idx < targets.length) {
      const job = targets[idx++];
      console.log(`[w] -> ${job.out}`);
      await generate(zai, job);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, (_, i) => worker(i + 1)));
  console.log('DONE');
}

main().catch((e) => {
  console.error('FATAL', e);
  process.exit(1);
});
