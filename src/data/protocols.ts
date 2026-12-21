import type { Protocol, ProtocolId } from './types'

/* ==========================================================================
   Clinical protocols — the eight discharge diets in the curated dataset.
   `subheader` explains which conditions the diet manages; it's shown above
   results when the protocol is selected. `defaultStatus` is the fallback
   when an item has no explicit rule (safe = no concern identified).
   ========================================================================== */

export const PROTOCOLS: Protocol[] = [
  {
    id: 'sodium-2g',
    name: '2g Sodium',
    summary: 'Keep sodium under about 2,000 mg per day to protect your heart.',
    subheader: 'Used to manage heart failure, hypertension, and fluid retention.',
    clinicalNote:
      '2g (2,000 mg) sodium per day is the standard discharge limit for heart failure and hypertension. Most of the sodium in a typical diet comes from packaged, canned, and restaurant foods rather than the salt shaker.',
    defaultStatus: 'safe',
  },
  {
    id: 'renal-low-potassium',
    name: 'Renal Low-Potassium',
    summary: 'Limit potassium and phosphorus to protect your kidneys.',
    subheader: 'Used for chronic kidney disease and dialysis — limits potassium and phosphorus.',
    clinicalNote:
      'A renal (kidney) diet limits potassium and phosphorus, which healthy kidneys normally filter out. High-potassium foods include many fruits and vegetables; high-phosphorus foods include dairy, whole grains, and processed meats. Portion size and cooking method (e.g. leaching vegetables) both matter.',
    defaultStatus: 'safe',
  },
  {
    id: 'low-fodmap',
    name: 'Low-FODMAP',
    summary: 'Avoid fermentable carbs that cause bloating and digestive upset.',
    subheader: 'Used for irritable bowel syndrome (IBS) and other digestive sensitivities.',
    clinicalNote:
      'FODMAPs are short-chain carbohydrates (fermentable oligosaccharides, disaccharides, monosaccharides, and polyols) that are poorly absorbed and can trigger bloating, gas, and cramping. A low-FODMAP diet reduces these during a structured elimination phase, then reintroduces them to identify triggers.',
    defaultStatus: 'safe',
  },
  {
    id: 'soft-diet',
    name: 'Soft Diet',
    summary: 'Choose moist, tender foods that are easy to chew and swallow.',
    subheader: 'Used after dental work, stroke, or with swallowing difficulty.',
    clinicalNote:
      'A soft (texture-modified) diet is prescribed when chewing or swallowing is difficult — after dental work, stroke, or with dysphagia. Foods should be moist, tender, and easy to break down; avoid dry, crumbly, tough, or sticky textures.',
    defaultStatus: 'safe',
  },
  {
    id: 'full-liquid',
    name: 'Full Liquid',
    summary: 'Only smooth liquids and foods that are liquid at room temperature.',
    subheader: "Used after jaw wiring, dental surgery, or when chewing and swallowing solids isn't safe yet.",
    clinicalNote:
      'A full liquid diet allows everything that is liquid or melts to liquid at room temperature: broth, strained juices, milk, smoothies, pudding, ice cream, and thinned cereals. No solid foods. It provides more nutrition than a clear liquid diet but is still temporary — typically a few days to weeks after jaw wiring or oral surgery.',
    defaultStatus: 'safe',
  },
  {
    id: 'low-fiber',
    name: 'Low-Fiber / Low-Residue',
    summary: 'Limit plant fiber to reduce bowel irritation and bulk.',
    subheader: "Used to manage Crohn's flares, diverticulitis, or bowel narrowing — reduces undigested plant fiber that irritates the gut.",
    clinicalNote:
      'A low-fiber (low-residue) diet limits indigestible plant fiber to reduce stool bulk and bowel irritation. It is used during acute flares of inflammatory bowel disease, diverticulitis, or when the bowel is narrowed. Choose refined grains, peeled/cooked produce, and tender proteins; avoid raw vegetables, skins, seeds, nuts, and whole grains.',
    defaultStatus: 'safe',
  },
  {
    id: 'diabetic-carb',
    name: 'Consistent Carbohydrate',
    summary: 'Spread carbohydrate evenly through the day to keep blood sugar steady.',
    subheader: 'Used for type 1 and type 2 diabetes or prediabetes — keeps carbohydrate consistent meal to meal.',
    clinicalNote:
      'A consistent carbohydrate (diabetic) diet keeps carbohydrate intake steady at each meal (typically 45–60 g per meal) to keep blood sugar predictable. It limits concentrated sweets and sugary drinks and emphasizes fiber-rich carbs, lean protein, and vegetables. Portion size matters more than food choice alone.',
    defaultStatus: 'safe',
  },
  {
    id: 'high-fiber',
    name: 'High Fiber',
    summary: 'Choose whole grains, legumes, fruits, and vegetables to add fiber.',
    subheader: 'Used to manage constipation, diverticulosis, or high cholesterol once acute inflammation has passed.',
    clinicalNote:
      'A high-fiber diet targets 25–35 g of fiber per day from whole grains, legumes, fruits, vegetables, nuts, and seeds. It softens stool, feeds beneficial gut bacteria, and helps lower cholesterol. It should be built up gradually with adequate fluids, and it is not appropriate during acute bowel inflammation or narrowing.',
    defaultStatus: 'safe',
  },
  {
    id: 'low-fat-cholesterol',
    name: 'Low Fat / Low Cholesterol',
    summary: 'Limit saturated fat and cholesterol to protect your heart.',
    subheader: 'Used to manage high cholesterol, heart disease, or pancreatitis — limits saturated fat and dietary cholesterol.',
    clinicalNote:
      'A low-fat, low-cholesterol diet limits saturated fat (under ~7% of calories), trans fat, and dietary cholesterol (under ~200 mg/day), and emphasizes lean proteins, fruits, vegetables, and whole grains. It is used for high cholesterol, coronary artery disease, and sometimes pancreatitis or gallbladder disease.',
    defaultStatus: 'safe',
  },]

/** Fast lookup by protocol id. */
export const PROTOCOL_BY_ID: Record<ProtocolId, Protocol> = Object.fromEntries(
  PROTOCOLS.map((p) => [p.id, p]),
) as Record<ProtocolId, Protocol>

/** Ordered list of protocol ids for stable UI rendering. */
export const PROTOCOL_IDS: ProtocolId[] = PROTOCOLS.map((p) => p.id)

