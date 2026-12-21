import type { Ingredient } from './types'

/* ==========================================================================
   Base ingredient dataset (40 items, 7 categories).
   Base rules cover: 2g Sodium, Renal Low-Potassium, Low-FODMAP, Soft Diet.
   Additional protocols are merged in by ingredients.ts from ingredients.extra.ts.
   ========================================================================== */

export const INGREDIENTS: Ingredient[] = [
  /* ---------------- Canned & Packaged ---------------- */
  { id: 'canned-chicken-noodle-soup', name: 'Canned Chicken Noodle Soup', category: 'Canned & Packaged', servingSize: '1 cup prepared',
    rules: [
      { protocol: 'sodium-2g', status: 'avoid', plainReason: 'Very high sodium — one cup is almost half your daily limit.', clinicalDetail: '~890 mg sodium per cup.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft, moist, and easy to swallow.', clinicalDetail: 'Noodles and broth are texture-appropriate.' },
    ],
    swaps: [{ name: 'Low-sodium chicken broth + fresh chicken and noodles', reason: 'Cuts sodium by roughly 75% while keeping the same comfort meal.', shoppingHint: 'Look for broth with <140 mg sodium per cup.' }],
    caregiverNote: 'Draining and rinsing canned soup can reduce sodium ~40%.' },
  { id: 'low-sodium-chicken-broth', name: 'Low-Sodium Chicken Broth', category: 'Canned & Packaged', servingSize: '1 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Low sodium — a good soup base.', clinicalDetail: '~140 mg sodium per cup.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Warm liquid, easy to swallow.', clinicalDetail: 'Appropriate for texture-modified diets.' },
    ],
    swaps: [] },
  { id: 'deli-turkey', name: 'Deli Sliced Turkey', category: 'Canned & Packaged', servingSize: '2 oz',
    rules: [
      { protocol: 'sodium-2g', status: 'avoid', plainReason: 'Deli meats are salt-cured — very high sodium.', clinicalDetail: '~570 mg sodium per 2 oz.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Processed meats add phosphorus — keep portions small.', clinicalDetail: 'Phosphate additives ~150 mg per 2 oz.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Tender and easy to chew.', clinicalDetail: 'Thin-sliced deli meat is texture-appropriate.' },
    ],
    swaps: [{ name: 'Fresh-roasted turkey breast sliced at home', reason: 'No added salt or phosphate additives.' }] },
  { id: 'instant-ramen', name: 'Instant Ramen Noodles', category: 'Canned & Packaged', servingSize: '1 packet',
    rules: [
      { protocol: 'sodium-2g', status: 'avoid', plainReason: 'The flavor packet is extremely high sodium.', clinicalDetail: '~1,600 mg sodium per packet.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft noodles, easy to chew.', clinicalDetail: 'Cook until tender.' },
    ],
    swaps: [{ name: 'Plain rice noodles with low-sodium broth and herbs', reason: 'Same soft texture without the salt bomb.' }] },
  { id: 'saltine-crackers', name: 'Saltine Crackers', category: 'Canned & Packaged', servingSize: '5 crackers',
    rules: [
      { protocol: 'sodium-2g', status: 'caution', plainReason: 'Salty — limit to a few crackers.', clinicalDetail: '~120 mg sodium per 5 crackers.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Dry and crumbly — moisten with soup or spread.', clinicalDetail: 'Crumbly texture may be difficult with dysphagia.' },
    ],
    swaps: [{ name: 'Unsalted rice cakes or softened plain toast', reason: 'Lower sodium and easier texture.' }] },
  { id: 'canned-peaches', name: 'Canned Peaches in Juice', category: 'Canned & Packaged', servingSize: '1/2 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Naturally low sodium.', clinicalDetail: '~10 mg sodium per 1/2 cup.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Lower potassium fruit, especially when drained.', clinicalDetail: '~160 mg potassium per 1/2 cup drained.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Stone fruit can be higher FODMAP in larger portions.', clinicalDetail: 'Keep to 1/2 cup.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft canned fruit, easy to chew.', clinicalDetail: 'Texture-appropriate for soft diets.' },
    ],
    swaps: [{ name: 'Canned peaches in juice (drained)', reason: 'Avoids added sugar; rinse to cut syrup residue.' }] },

  /* ---------------- Produce ---------------- */
  { id: 'banana', name: 'Banana', category: 'Produce', servingSize: '1 medium',
    rules: [
      { protocol: 'renal-low-potassium', status: 'avoid', plainReason: 'High potassium — one of the foods to limit on a renal diet.', clinicalDetail: '~420 mg potassium per medium banana.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Ripe bananas are higher in fermentable sugars — small portions only.', clinicalDetail: 'Fructose rises as the banana ripens.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft and easy to chew.', clinicalDetail: 'Mash if needed.' },
    ],
    swaps: [{ name: 'Apple slices or blueberries', reason: 'Lower potassium fruit options.' }] },
  { id: 'apple', name: 'Apple (peeled, cooked)', category: 'Produce', servingSize: '1 small',
    rules: [
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Lower potassium fruit.', clinicalDetail: '~110 mg potassium per small apple.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Whole apple is high in fructose — peeled and cooked is gentler.', clinicalDetail: 'Fructose ~6 g per small apple.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Cooked apple is soft and easy to swallow.', clinicalDetail: 'Stewed or baked until tender.' },
    ],
    swaps: [{ name: 'Blueberries or small portion of peeled, cooked apple', reason: 'Lower FODMAP and softer texture.' }] },
  { id: 'blueberries', name: 'Blueberries', category: 'Produce', servingSize: '1/2 cup',
    rules: [
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Low potassium berry.', clinicalDetail: '~80 mg potassium per 1/2 cup.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Low-FODMAP friendly in normal portions.', clinicalDetail: 'Low FODMAP up to ~1/2 cup.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft, no chewing difficulty.', clinicalDetail: 'Texture-appropriate.' },
    ],
    swaps: [] },
  { id: 'broccoli', name: 'Broccoli (cooked)', category: 'Produce', servingSize: '1/2 cup',
    rules: [
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Moderate potassium — blanch and keep portions small.', clinicalDetail: '~290 mg potassium per 1/2 cup cooked.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Larger portions are high-FODMAP — keep to 1/2 cup florets.', clinicalDetail: 'Fructans present; 1/2 cup is the limit.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Steam until very tender for easier chewing.', clinicalDetail: 'Florets can be fibrous.' },
    ],
    swaps: [{ name: 'Green beans or cauliflower (cooked soft)', reason: 'Lower potassium and gentler texture.' }],
    caregiverNote: 'Leaching: chop, soak 2+ hours, boil in fresh water to reduce potassium.' },
  { id: 'green-beans', name: 'Green Beans (cooked)', category: 'Produce', servingSize: '1/2 cup',
    rules: [
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Lower potassium vegetable.', clinicalDetail: '~180 mg potassium per 1/2 cup cooked.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Low-FODMAP friendly.', clinicalDetail: 'Low FODMAP in normal portions.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft when cooked through.', clinicalDetail: 'Cook until tender.' },
    ],
    swaps: [] },
  { id: 'spinach', name: 'Spinach (cooked)', category: 'Produce', servingSize: '1/2 cup',
    rules: [
      { protocol: 'renal-low-potassium', status: 'avoid', plainReason: 'Very high potassium — limit on a renal diet.', clinicalDetail: '~420 mg potassium per 1/2 cup cooked.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Low-FODMAP in normal portions.', clinicalDetail: 'Low FODMAP up to ~1 cup cooked.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft cooked greens.', clinicalDetail: 'Cook until wilted.' },
    ],
    swaps: [{ name: 'Green beans or zucchini (cooked)', reason: 'Much lower potassium.' }] },
  { id: 'potato', name: 'Potato (baked)', category: 'Produce', servingSize: '1 medium',
    rules: [
      { protocol: 'renal-low-potassium', status: 'avoid', plainReason: 'Very high potassium — avoid on a renal diet.', clinicalDetail: '~900 mg potassium per medium potato.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Potato is low-FODMAP.', clinicalDetail: 'No significant FODMAPs.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft when baked or mashed.', clinicalDetail: 'Mash with low-sodium broth for moisture.' },
    ],
    swaps: [{ name: 'White rice or low-potassium pasta', reason: 'Lower potassium starch.' }] },
  { id: 'tomato', name: 'Tomato (fresh)', category: 'Produce', servingSize: '1 small',
    rules: [
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Moderate potassium — keep portions small.', clinicalDetail: '~290 mg potassium per small tomato.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Tomato is higher FODMAP in larger portions.', clinicalDetail: 'Low FODMAP up to ~1/2 small tomato.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft when ripe or cooked.', clinicalDetail: 'Skin may need peeling.' },
    ],
    swaps: [{ name: 'Roasted red pepper (small portion)', reason: 'Lower potassium than tomato products.' }] },

  /* ---------------- Grains & Staples ---------------- */
  { id: 'white-rice', name: 'White Rice (cooked)', category: 'Grains & Staples', servingSize: '1/2 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Naturally sodium-free.', clinicalDetail: '~1 mg sodium per 1/2 cup cooked.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Lower potassium and phosphorus grain.', clinicalDetail: '~55 mg potassium per 1/2 cup.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Low-FODMAP staple.', clinicalDetail: 'No significant FODMAPs.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft and easy to chew.', clinicalDetail: 'Cook with extra water for softer texture.' },
    ],
    swaps: [] },
  { id: 'whole-wheat-bread', name: 'Whole Wheat Bread', category: 'Grains & Staples', servingSize: '1 slice',
    rules: [
      { protocol: 'sodium-2g', status: 'caution', plainReason: 'Bread adds up — check the label and keep to 1–2 slices.', clinicalDetail: '~150 mg sodium per slice.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Whole grains are higher in phosphorus — limit portions.', clinicalDetail: '~80 mg phosphorus per slice.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Wheat bread is higher FODMAP — sourdough is a gentler swap.', clinicalDetail: 'Fructans in wheat.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Soften with spread or toast lightly — crusts can be tough.', clinicalDetail: 'Remove crusts for dysphagia.' },
    ],
    swaps: [{ name: 'Sourdough bread (lower FODMAP)', reason: 'Fermentation reduces fructans.' }, { name: 'Low-sodium white bread', reason: 'Lower sodium and softer texture.' }] },
  { id: 'sourdough-bread', name: 'Sourdough Bread', category: 'Grains & Staples', servingSize: '1 slice',
    rules: [
      { protocol: 'sodium-2g', status: 'caution', plainReason: 'Still a salty bread — check label, keep portions small.', clinicalDetail: '~170 mg sodium per slice.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Sourdough fermentation lowers FODMAPs.', clinicalDetail: 'Low FODMAP in 1-2 slice portions.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Crust can be chewy — choose soft interior.', clinicalDetail: 'Remove crust for texture-modified diets.' },
    ],
    swaps: [{ name: 'Soft low-sodium white bread', reason: 'Lower sodium and softer texture.' }] },
  { id: 'oatmeal', name: 'Oatmeal (cooked)', category: 'Grains & Staples', servingSize: '1/2 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Naturally low sodium when made plain.', clinicalDetail: '~2 mg sodium per 1/2 cup cooked.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Oats are moderate in phosphorus — keep to a small bowl.', clinicalDetail: '~130 mg phosphorus per 1/2 cup cooked.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Large portions are higher FODMAP — keep to 1/2 cup.', clinicalDetail: '1/2 cup cooked is the low-FODMAP serving.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft and warm, easy to swallow.', clinicalDetail: 'Cook with extra liquid.' },
    ],
    swaps: [{ name: 'Cream of rice (lower phosphorus)', reason: 'Lower phosphorus than oats.' }] },
  { id: 'pasta', name: 'Pasta (cooked, plain)', category: 'Grains & Staples', servingSize: '1/2 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Naturally sodium-free when cooked without salt.', clinicalDetail: '~1 mg sodium per 1/2 cup.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Lower potassium staple.', clinicalDetail: '~60 mg potassium per 1/2 cup cooked.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Low-FODMAP in normal portions.', clinicalDetail: 'Low FODMAP up to ~1 cup cooked.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft when cooked through.', clinicalDetail: 'Cook past al dente.' },
    ],
    swaps: [] },
  { id: 'brown-rice', name: 'Brown Rice (cooked)', category: 'Grains & Staples', servingSize: '1/2 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Naturally low sodium.', clinicalDetail: '~5 mg sodium per 1/2 cup.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Higher phosphorus than white rice — limit portions.', clinicalDetail: '~100 mg potassium per 1/2 cup.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Low-FODMAP in normal portions.', clinicalDetail: 'Low FODMAP up to ~1 cup cooked.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Firmer texture — cook until very soft.', clinicalDetail: 'May be harder to chew.' },
    ],
    swaps: [{ name: 'White rice', reason: 'Lower phosphorus and softer texture.' }] },

  /* ---------------- Dairy ---------------- */
  { id: 'milk', name: 'Milk (2%)', category: 'Dairy', servingSize: '1 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Low sodium.', clinicalDetail: '~120 mg sodium per cup.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Milk is high in potassium and phosphorus — limit to a small glass.', clinicalDetail: '~350 mg potassium, ~230 mg phosphorus per cup.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Lactose — limit unless lactose-free.', clinicalDetail: '~12 g lactose per cup.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Liquid, easy to swallow.', clinicalDetail: 'Texture-appropriate.' },
    ],
    swaps: [{ name: 'Rice milk (lower potassium/phosphorus)', reason: 'Kidney-friendly alternative.' }, { name: 'Lactose-free milk', reason: 'Removes lactose for FODMAP sensitivity.' }] },
  { id: 'lactose-free-milk', name: 'Lactose-Free Milk', category: 'Dairy', servingSize: '1 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Low sodium.', clinicalDetail: '~120 mg sodium per cup.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Same potassium and phosphorus as regular milk — portion still matters.', clinicalDetail: '~350 mg potassium per cup.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Lactose removed — Low-FODMAP friendly.', clinicalDetail: 'Lactose-free milk is low FODMAP.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Liquid, easy to swallow.', clinicalDetail: 'Texture-appropriate.' },
    ],
    swaps: [{ name: 'Rice milk', reason: 'Lower potassium and phosphorus.' }] },
  { id: 'cheddar-cheese', name: 'Cheddar Cheese', category: 'Dairy', servingSize: '1 oz',
    rules: [
      { protocol: 'sodium-2g', status: 'caution', plainReason: 'Cheese is salty — keep to a small portion.', clinicalDetail: '~180 mg sodium per 1 oz.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Cheese is high in phosphorus — small portions only.', clinicalDetail: '~200 mg phosphorus per 1 oz.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Hard cheese is very low in lactose.', clinicalDetail: 'Aged cheese is low FODMAP.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft, meltable texture.', clinicalDetail: 'Grated or melted cheese is easy to swallow.' },
    ],
    swaps: [{ name: 'Swiss or fresh mozzarella (lower sodium)', reason: 'Lower sodium cheese options.' }] },
  { id: 'yogurt-plain', name: 'Plain Yogurt', category: 'Dairy', servingSize: '1 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Low sodium when unsweetened.', clinicalDetail: '~110 mg sodium per cup plain.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'High in potassium and phosphorus — small portions.', clinicalDetail: '~380 mg potassium per cup.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Lactose — limit unless lactose-free.', clinicalDetail: '~12 g lactose per cup.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Smooth and easy to swallow.', clinicalDetail: 'Texture-appropriate.' },
    ],
    swaps: [{ name: 'Lactose-free yogurt (small portion)', reason: 'Removes lactose; still limit for potassium.' }] },
  { id: 'butter', name: 'Butter', category: 'Dairy', servingSize: '1 tbsp',
    rules: [
      { protocol: 'sodium-2g', status: 'caution', plainReason: 'Salted butter adds sodium — use sparingly.', clinicalDetail: '~90 mg sodium per tbsp salted butter.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Very low potassium and phosphorus.', clinicalDetail: '~3 mg potassium per tbsp.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'No FODMAPs.', clinicalDetail: 'Butter is low FODMAP.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft and adds moisture to dry foods.', clinicalDetail: 'Useful for softening bread and crackers.' },
    ],
    swaps: [{ name: 'Unsalted butter or olive oil', reason: 'No added sodium.' }] },

  /* ---------------- Meat & Protein ---------------- */
  { id: 'fresh-turkey-breast', name: 'Fresh Roasted Turkey Breast', category: 'Meat & Protein', servingSize: '3 oz',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Fresh meat, no added salt.', clinicalDetail: '~50 mg sodium per 3 oz.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Good protein choice — moderate potassium.', clinicalDetail: '~250 mg potassium per 3 oz.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Plain meat has no FODMAPs.', clinicalDetail: 'No FODMAPs.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Tender when moist-cooked.', clinicalDetail: 'Slice thin for soft texture.' },
    ],
    swaps: [] },
  { id: 'chicken-breast', name: 'Chicken Breast (roasted)', category: 'Meat & Protein', servingSize: '3 oz',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Fresh poultry, no added salt.', clinicalDetail: '~65 mg sodium per 3 oz.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Moderate potassium protein.', clinicalDetail: '~220 mg potassium per 3 oz.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Plain poultry has no FODMAPs.', clinicalDetail: 'No FODMAPs.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Can be dry — cook moist and slice thin.', clinicalDetail: 'Braise or poach.' },
    ],
    swaps: [] },
  { id: 'canned-tuna', name: 'Canned Tuna (in water)', category: 'Meat & Protein', servingSize: '3 oz drained',
    rules: [
      { protocol: 'sodium-2g', status: 'caution', plainReason: 'Moderate sodium — rinse and limit portions.', clinicalDetail: '~300 mg sodium per 3 oz drained.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Moderate potassium protein.', clinicalDetail: '~200 mg potassium per 3 oz.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Plain fish has no FODMAPs.', clinicalDetail: 'No FODMAPs.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft and flaky.', clinicalDetail: 'Mix with a little mayonnaise or olive oil.' },
    ],
    swaps: [{ name: 'Low-sodium canned tuna or fresh fish', reason: 'Lower sodium.', shoppingHint: 'Look for "no salt added" canned tuna.' }] },
  { id: 'eggs', name: 'Eggs (scrambled)', category: 'Meat & Protein', servingSize: '2 large',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Moderate sodium — skip added salt.', clinicalDetail: '~140 mg sodium per 2 eggs.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Good protein with moderate potassium.', clinicalDetail: '~130 mg potassium per 2 eggs.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Eggs have no FODMAPs.', clinicalDetail: 'No FODMAPs.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft scrambled eggs are easy to swallow.', clinicalDetail: 'Cook soft.' },
    ],
    swaps: [] },
  { id: 'bacon', name: 'Bacon', category: 'Meat & Protein', servingSize: '2 slices',
    rules: [
      { protocol: 'sodium-2g', status: 'avoid', plainReason: 'Cured meat is very high sodium.', clinicalDetail: '~380 mg sodium per 2 slices.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Processed meat adds phosphorus — limit.', clinicalDetail: 'Phosphate additives present.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Plain meat has no FODMAPs.', clinicalDetail: 'No FODMAPs.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Crisp bacon is tough and chewy.', clinicalDetail: 'Not recommended for texture-modified diets.' },
    ],
    swaps: [{ name: 'Fresh turkey bacon (low-sodium) or skip', reason: 'Lower sodium, though still processed.' }] },

  /* ---------------- Snacks & Sweets ---------------- */
  { id: 'potato-chips', name: 'Potato Chips', category: 'Snacks & Sweets', servingSize: '1 oz',
    rules: [
      { protocol: 'sodium-2g', status: 'avoid', plainReason: 'Salty snack — very high sodium for the portion.', clinicalDetail: '~170 mg sodium per 1 oz.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Potato-based snack is moderate in potassium — limit.', clinicalDetail: '~170 mg potassium per 1 oz.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Potato chips are low-FODMAP.', clinicalDetail: 'No significant FODMAPs.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Crisp and sharp — can be hard to chew.', clinicalDetail: 'Not recommended for dysphagia.' },
    ],
    swaps: [{ name: 'Unsalted rice cakes or soft pretzel pieces', reason: 'Lower sodium and gentler texture.' }] },
  { id: 'chocolate-bar', name: 'Milk Chocolate Bar', category: 'Snacks & Sweets', servingSize: '1 oz',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Low sodium.', clinicalDetail: '~25 mg sodium per 1 oz.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Milk chocolate has moderate phosphorus — small portions.', clinicalDetail: '~100 mg phosphorus per 1 oz.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Milk chocolate contains lactose — limit.', clinicalDetail: 'Lactose present; dark chocolate is lower.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Soft and melts in the mouth.', clinicalDetail: 'Texture-appropriate in small pieces.' },
    ],
    swaps: [{ name: 'Dark chocolate (small piece)', reason: 'Lower lactose and sugar.' }] },
  { id: 'cookies', name: 'Cookies (chocolate chip)', category: 'Snacks & Sweets', servingSize: '2 cookies',
    rules: [
      { protocol: 'sodium-2g', status: 'caution', plainReason: 'Moderate sodium — limit to a couple.', clinicalDetail: '~110 mg sodium per 2 cookies.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Low potassium treat.', clinicalDetail: '~50 mg potassium per 2 cookies.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Wheat and sugar — limit to small portions.', clinicalDetail: 'Fructans and excess fructose present.' },
      { protocol: 'soft-diet', status: 'caution', plainReason: 'Crumbly and dry — moisten with milk or choose soft cookies.', clinicalDetail: 'Not ideal for dysphagia unless softened.' },
    ],
    swaps: [{ name: 'Soft oatmeal cookie or banana bread', reason: 'Softer texture and lower sodium.' }] },
  { id: 'ice-cream', name: 'Vanilla Ice Cream', category: 'Snacks & Sweets', servingSize: '1/2 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Low sodium.', clinicalDetail: '~50 mg sodium per 1/2 cup.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Dairy treat — moderate phosphorus, limit portions.', clinicalDetail: '~130 mg potassium per 1/2 cup.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Lactose — limit unless lactose-free.', clinicalDetail: '~6 g lactose per 1/2 cup.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Cold and smooth — easy to swallow.', clinicalDetail: 'Texture-appropriate.' },
    ],
    swaps: [{ name: 'Lactose-free ice cream (small portion)', reason: 'Removes lactose; still limit for phosphorus.' }] },

  /* ---------------- Beverages ---------------- */
  { id: 'orange-juice', name: 'Orange Juice', category: 'Beverages', servingSize: '1 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Virtually sodium-free.', clinicalDetail: '~2 mg sodium per cup.' },
      { protocol: 'renal-low-potassium', status: 'avoid', plainReason: 'Very high potassium — avoid on a renal diet.', clinicalDetail: '~500 mg potassium per cup.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Excess fructose — limit to small amounts.', clinicalDetail: '1/2 cup may be tolerated.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Liquid, easy to swallow.', clinicalDetail: 'Texture-appropriate.' },
    ],
    swaps: [{ name: 'Cranberry juice (small portion) or water', reason: 'Lower potassium beverage.' }] },
  { id: 'coffee', name: 'Coffee (black)', category: 'Beverages', servingSize: '1 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Virtually sodium-free.', clinicalDetail: '~5 mg sodium per cup.' },
      { protocol: 'renal-low-potassium', status: 'safe', plainReason: 'Moderate potassium — normal amounts fine.', clinicalDetail: '~115 mg potassium per cup.' },
      { protocol: 'low-fodmap', status: 'safe', plainReason: 'Black coffee is low-FODMAP.', clinicalDetail: 'No FODMAPs.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Liquid, easy to swallow.', clinicalDetail: 'Texture-appropriate.' },
    ],
    swaps: [] },
  { id: 'soda-cola', name: 'Cola Soda', category: 'Beverages', servingSize: '1 can (12 oz)',
    rules: [
      { protocol: 'sodium-2g', status: 'safe', plainReason: 'Low sodium.', clinicalDetail: '~45 mg sodium per can.' },
      { protocol: 'renal-low-potassium', status: 'caution', plainReason: 'Cola contains phosphate additives — limit.', clinicalDetail: 'Phosphoric acid adds phosphorus.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'High-fructose corn syrup — limit.', clinicalDetail: 'Excess fructose present.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Liquid, easy to swallow.', clinicalDetail: 'Carbonation may cause bloating.' },
    ],
    swaps: [{ name: 'Sparkling water with a splash of juice', reason: 'No phosphate additives or high-fructose corn syrup.' }] },
  { id: 'tomato-juice', name: 'Tomato Juice', category: 'Beverages', servingSize: '1 cup',
    rules: [
      { protocol: 'sodium-2g', status: 'avoid', plainReason: 'Very high sodium — one cup is a third of your limit.', clinicalDetail: '~650 mg sodium per cup.' },
      { protocol: 'renal-low-potassium', status: 'avoid', plainReason: 'Very high potassium — avoid on a renal diet.', clinicalDetail: '~550 mg potassium per cup.' },
      { protocol: 'low-fodmap', status: 'caution', plainReason: 'Tomato is higher FODMAP in larger portions.', clinicalDetail: 'Limit to small amounts.' },
      { protocol: 'soft-diet', status: 'safe', plainReason: 'Liquid, easy to swallow.', clinicalDetail: 'Texture-appropriate.' },
    ],
    swaps: [{ name: 'Low-sodium vegetable juice (small portion)', reason: 'Lower sodium, though still watch potassium.' }] },
]

/** Category ordering for browsing views. */
export const INGREDIENT_CATEGORIES = [
  'Canned & Packaged',
  'Produce',
  'Grains & Staples',
  'Dairy',
  'Meat & Protein',
  'Snacks & Sweets',
  'Beverages',
] as const
