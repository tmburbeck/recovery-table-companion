import type { ProtocolId, ProtocolRule } from './types'

/* ==========================================================================
   Rules for the four added protocols: full-liquid, low-fiber,
   diabetic-carb, high-fiber. Keyed by ingredient id. Plain data — no
   imports from the base file, so there's no circular dependency.
   ========================================================================== */

type RuleSpec = { s: 'safe' | 'caution' | 'avoid'; r: string; d: string }

export const EXTRA_RULES: Record<string, Partial<Record<ProtocolId, RuleSpec>>> = {
  'canned-chicken-noodle-soup': {
    'full-liquid': { s: 'avoid', r: 'Contains noodle and chicken pieces — not a liquid.', d: 'Strained broth is allowed; solids are not.' },
    'low-fiber': { s: 'safe', r: 'Refined noodles are low in fiber.', d: 'Low-residue when no vegetables are added.' },
    'diabetic-carb': { s: 'caution', r: 'Noodles are refined carbs — count toward the meal total.', d: '~15 g carbohydrate per cup.' },
    'high-fiber': { s: 'avoid', r: 'Very little fiber — not a good choice for a high-fiber diet.', d: 'Refined noodles contribute minimal fiber.' },
  },
  'low-sodium-chicken-broth': {
    'full-liquid': { s: 'safe', r: 'Clear strained liquid — ideal on a full liquid diet.', d: 'Strained broth is a full-liquid staple.' },
    'low-fiber': { s: 'safe', r: 'Contains no fiber.', d: 'Clear liquid, zero residue.' },
    'diabetic-carb': { s: 'safe', r: 'Essentially carb-free.', d: '<1 g carbohydrate per cup.' },
    'high-fiber': { s: 'safe', r: "No fiber, but doesn't conflict — pair with high-fiber foods.", d: 'Neutral under high-fiber.' },
  },
  'deli-turkey': {
    'full-liquid': { s: 'avoid', r: 'Solid meat — cannot be eaten on a full liquid diet.', d: 'Must be pureed and thinned to be liquidized.' },
    'low-fiber': { s: 'safe', r: 'Low-fiber protein choice.', d: 'No plant fiber.' },
    'diabetic-carb': { s: 'safe', r: 'Protein with minimal carbohydrate.', d: '~1 g carbohydrate per 2 oz.' },
    'high-fiber': { s: 'safe', r: 'No fiber, but fits as a protein — pair with high-fiber sides.', d: 'Neutral protein.' },
  },
  'instant-ramen': {
    'full-liquid': { s: 'avoid', r: 'Solid noodles — not liquid.', d: 'Only strained broth would qualify.' },
    'low-fiber': { s: 'safe', r: 'Refined noodles are low fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'caution', r: 'Refined noodles spike blood sugar — count carbs.', d: '~40 g carbohydrate per packet.' },
    'high-fiber': { s: 'avoid', r: 'Refined noodles have almost no fiber.', d: 'Not a high-fiber choice.' },
  },
  'saltine-crackers': {
    'full-liquid': { s: 'avoid', r: 'Solid — not allowed on a full liquid diet.', d: 'Not a liquid.' },
    'low-fiber': { s: 'safe', r: 'Refined flour is low fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'caution', r: 'Refined carbs — count toward the meal total.', d: '~11 g carbohydrate per 5 crackers.' },
    'high-fiber': { s: 'avoid', r: 'Refined crackers add no meaningful fiber.', d: 'Swap for whole-grain crackers.' },
  },
  'canned-peaches': {
    'full-liquid': { s: 'avoid', r: 'Fruit pieces are solid — not allowed on a full liquid diet.', d: 'Juice from the can is allowed; fruit is not.' },
    'low-fiber': { s: 'caution', r: 'Peeled fruit is lower fiber, but still contains some.', d: 'Small portions if tolerated.' },
    'diabetic-carb': { s: 'caution', r: 'Fruit and juice contain sugar — count carbs.', d: '~15 g carbohydrate per 1/2 cup.' },
    'high-fiber': { s: 'caution', r: 'Canned fruit has less fiber than fresh — modest benefit.', d: '~1.5 g fiber per 1/2 cup.' },
  },
  banana: {
    'full-liquid': { s: 'avoid', r: 'Solid fruit — not allowed unless blended into a smoothie.', d: 'Can be blended into a smoothie to qualify.' },
    'low-fiber': { s: 'caution', r: 'Ripe banana is low residue but has some fiber.', d: '~3 g fiber per medium.' },
    'diabetic-carb': { s: 'caution', r: 'Natural sugar — count toward the meal total.', d: '~27 g carbohydrate per medium.' },
    'high-fiber': { s: 'safe', r: 'Good fiber source — 3 g per banana.', d: '~3 g fiber per medium.' },
  },
  apple: {
    'full-liquid': { s: 'avoid', r: 'Solid fruit — not allowed unless pureed into a smoothie.', d: 'Applesauce is allowed; whole apple is not.' },
    'low-fiber': { s: 'safe', r: 'Peeled, cooked apple is low residue.', d: 'Peeling removes most insoluble fiber.' },
    'diabetic-carb': { s: 'caution', r: 'Fruit sugar — count carbs.', d: '~15 g carbohydrate per small apple.' },
    'high-fiber': { s: 'caution', r: 'Peeled apple loses most of its fiber — eat the skin for full benefit.', d: '~2.4 g fiber unpeeled; ~1.5 g peeled.' },
  },
  blueberries: {
    'full-liquid': { s: 'avoid', r: 'Solid berries — not allowed unless blended.', d: 'Blend into a smoothie to qualify.' },
    'low-fiber': { s: 'caution', r: 'Berries have skins and seeds — moderate fiber.', d: 'Strain blended berries during strict low-residue.' },
    'diabetic-carb': { s: 'safe', r: 'Low glycemic fruit — modest carbs.', d: '~11 g carbohydrate per 1/2 cup.' },
    'high-fiber': { s: 'safe', r: 'Good fiber source.', d: '~2 g fiber per 1/2 cup.' },
  },
  broccoli: {
    'full-liquid': { s: 'avoid', r: 'Solid vegetable — not allowed on a full liquid diet.', d: 'Pureed and thinned soup could qualify.' },
    'low-fiber': { s: 'avoid', r: 'High-fiber vegetable — avoid during low-residue.', d: 'Insoluble fiber and cellulose.' },
    'diabetic-carb': { s: 'safe', r: 'Very low carb vegetable.', d: '~4 g carbohydrate per 1/2 cup.' },
    'high-fiber': { s: 'safe', r: 'Good fiber source.', d: '~2.6 g fiber per 1/2 cup.' },
  },
  'green-beans': {
    'full-liquid': { s: 'avoid', r: 'Solid vegetable — not allowed on a full liquid diet.', d: 'Puree and thin to qualify.' },
    'low-fiber': { s: 'caution', r: 'Cooked green beans are lower fiber but still contain some.', d: '~2 g fiber per 1/2 cup.' },
    'diabetic-carb': { s: 'safe', r: 'Very low carb vegetable.', d: '~4 g carbohydrate per 1/2 cup.' },
    'high-fiber': { s: 'safe', r: 'Good fiber source.', d: '~2 g fiber per 1/2 cup.' },
  },
  spinach: {
    'full-liquid': { s: 'avoid', r: 'Solid leafy vegetable — not allowed on a full liquid diet.', d: 'Blend into a smoothie to qualify.' },
    'low-fiber': { s: 'avoid', r: 'High-fiber leafy vegetable — avoid during low-residue.', d: 'Insoluble fiber.' },
    'diabetic-carb': { s: 'safe', r: 'Very low carb.', d: '~3 g carbohydrate per 1/2 cup cooked.' },
    'high-fiber': { s: 'safe', r: 'Good fiber source.', d: '~2.2 g fiber per 1/2 cup cooked.' },
  },
  potato: {
    'full-liquid': { s: 'avoid', r: 'Solid — not allowed on a full liquid diet.', d: 'Mashed potato thinned with milk could qualify.' },
    'low-fiber': { s: 'safe', r: 'Peeled potato is low fiber.', d: 'Skin contains most of the fiber; peel for low-residue.' },
    'diabetic-carb': { s: 'avoid', r: 'High glycemic starch — spikes blood sugar.', d: '~37 g carbohydrate per medium potato.' },
    'high-fiber': { s: 'caution', r: 'Fiber is in the skin — eat skin-on for benefit.', d: '~2 g fiber with skin; ~1 g peeled.' },
  },
  tomato: {
    'full-liquid': { s: 'avoid', r: 'Solid — not allowed unless pureed into juice.', d: 'Strained tomato juice is allowed; fruit is not.' },
    'low-fiber': { s: 'caution', r: 'Skin and seeds are higher residue — peel and seed.', d: 'Peeling reduces fiber content.' },
    'diabetic-carb': { s: 'safe', r: 'Low carb vegetable.', d: '~4 g carbohydrate per small tomato.' },
    'high-fiber': { s: 'safe', r: 'Good fiber source.', d: '~1.5 g fiber per small tomato.' },
  },
  'white-rice': {
    'full-liquid': { s: 'avoid', r: 'Solid grain — not allowed on a full liquid diet.', d: 'Cream of rice thinned with milk could qualify.' },
    'low-fiber': { s: 'safe', r: 'Refined grain — low residue.', d: '~0.6 g fiber per 1/2 cup.' },
    'diabetic-carb': { s: 'caution', r: 'Refined carb — count toward the meal total.', d: '~22 g carbohydrate per 1/2 cup.' },
    'high-fiber': { s: 'avoid', r: 'Refined grain — almost no fiber.', d: 'Swap for brown rice or quinoa.' },
  },
  'whole-wheat-bread': {
    'full-liquid': { s: 'avoid', r: 'Solid — not allowed on a full liquid diet.', d: 'Must be blended into a liquid.' },
    'low-fiber': { s: 'avoid', r: 'Whole grains are higher fiber — avoid during low-residue.', d: '~2 g fiber per slice.' },
    'diabetic-carb': { s: 'caution', r: 'Count carbs; choose whole grain for steadier sugar.', d: '~12 g carbohydrate per slice.' },
    'high-fiber': { s: 'safe', r: 'Whole grains add fiber.', d: '~2 g fiber per slice.' },
  },
  'sourdough-bread': {
    'full-liquid': { s: 'avoid', r: 'Solid — not allowed on a full liquid diet.', d: 'Not a liquid.' },
    'low-fiber': { s: 'caution', r: 'Refined white flour is lower fiber, but still some.', d: '~1 g fiber per slice.' },
    'diabetic-carb': { s: 'caution', r: 'Count carbs.', d: '~15 g carbohydrate per slice.' },
    'high-fiber': { s: 'caution', r: 'Modest fiber — whole grain is better.', d: '~1 g fiber per slice.' },
  },
  oatmeal: {
    'full-liquid': { s: 'caution', r: 'Thin oatmeal with extra milk to qualify as a liquid.', d: 'Cook with extra liquid and blend smooth.' },
    'low-fiber': { s: 'caution', r: 'Oats have soluble fiber — moderate during flares.', d: '~2 g fiber per 1/2 cup.' },
    'diabetic-carb': { s: 'caution', r: 'Count carbs; choose plain oats over sweetened.', d: '~14 g carbohydrate per 1/2 cup cooked.' },
    'high-fiber': { s: 'safe', r: 'Soluble fiber helps cholesterol and blood sugar.', d: '~2 g fiber per 1/2 cup cooked.' },
  },
  pasta: {
    'full-liquid': { s: 'avoid', r: 'Solid — not allowed on a full liquid diet.', d: 'Not a liquid.' },
    'low-fiber': { s: 'safe', r: 'Refined pasta is low residue.', d: '~1 g fiber per 1/2 cup.' },
    'diabetic-carb': { s: 'caution', r: 'Refined carb — count toward the meal total.', d: '~22 g carbohydrate per 1/2 cup.' },
    'high-fiber': { s: 'avoid', r: 'Refined pasta has little fiber — choose whole wheat.', d: 'Swap for whole-wheat pasta.' },
  },
  'brown-rice': {
    'full-liquid': { s: 'avoid', r: 'Solid grain — not allowed on a full liquid diet.', d: 'Not a liquid.' },
    'low-fiber': { s: 'avoid', r: 'Whole grain — higher residue.', d: '~1.5 g fiber per 1/2 cup.' },
    'diabetic-carb': { s: 'caution', r: 'Count carbs; whole grain is steadier than white.', d: '~22 g carbohydrate per 1/2 cup.' },
    'high-fiber': { s: 'safe', r: 'Whole grain adds fiber.', d: '~1.5 g fiber per 1/2 cup.' },
  },
  milk: {
    'full-liquid': { s: 'safe', r: 'Liquid — allowed on a full liquid diet.', d: 'Full-liquid staple.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'caution', r: 'Milk sugar counts toward carbs.', d: '~12 g carbohydrate per cup.' },
    'high-fiber': { s: 'safe', r: "No fiber, but doesn't conflict.", d: 'Neutral under high-fiber.' },
  },
  'lactose-free-milk': {
    'full-liquid': { s: 'safe', r: 'Liquid — allowed on a full liquid diet.', d: 'Full-liquid staple.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'caution', r: 'Milk sugar counts toward carbs.', d: '~12 g carbohydrate per cup.' },
    'high-fiber': { s: 'safe', r: "No fiber, but doesn't conflict.", d: 'Neutral under high-fiber.' },
  },
  'cheddar-cheese': {
    'full-liquid': { s: 'avoid', r: 'Solid cheese — not allowed on a full liquid diet.', d: 'Melted and thinned cheese sauce could qualify.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'safe', r: 'Minimal carbohydrate.', d: '<1 g carbohydrate per oz.' },
    'high-fiber': { s: 'safe', r: 'No fiber, but protein fits the diet.', d: 'Neutral protein.' },
  },
  'yogurt-plain': {
    'full-liquid': { s: 'safe', r: 'Smooth yogurt is allowed on a full liquid diet.', d: 'Blend with milk for thinner consistency.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'caution', r: 'Milk sugar counts toward carbs.', d: '~12 g carbohydrate per cup.' },
    'high-fiber': { s: 'safe', r: 'No fiber, but protein fits the diet.', d: 'Neutral protein.' },
  },
  butter: {
    'full-liquid': { s: 'safe', r: 'Melts to liquid — allowed.', d: 'Fat is allowed on a full liquid diet.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'safe', r: 'Essentially carb-free.', d: '<1 g carbohydrate per tbsp.' },
    'high-fiber': { s: 'safe', r: 'Neutral fat.', d: 'No fiber conflict.' },
  },
  'fresh-turkey-breast': {
    'full-liquid': { s: 'avoid', r: 'Solid meat — not allowed on a full liquid diet.', d: 'Puree and thin with broth to qualify.' },
    'low-fiber': { s: 'safe', r: 'Tender protein, low residue.', d: 'Low fiber.' },
    'diabetic-carb': { s: 'safe', r: 'Protein with no carbohydrate.', d: '~0 g carbohydrate.' },
    'high-fiber': { s: 'safe', r: 'Neutral protein — pair with high-fiber sides.', d: 'No fiber conflict.' },
  },
  'chicken-breast': {
    'full-liquid': { s: 'avoid', r: 'Solid meat — not allowed on a full liquid diet.', d: 'Puree and thin with broth to qualify.' },
    'low-fiber': { s: 'safe', r: 'Tender protein, low residue.', d: 'Low fiber.' },
    'diabetic-carb': { s: 'safe', r: 'Protein with no carbohydrate.', d: '~0 g carbohydrate.' },
    'high-fiber': { s: 'safe', r: 'Neutral protein — pair with high-fiber sides.', d: 'No fiber conflict.' },
  },
  'canned-tuna': {
    'full-liquid': { s: 'avoid', r: 'Solid fish — not allowed on a full liquid diet.', d: 'Puree and thin with liquid to qualify.' },
    'low-fiber': { s: 'safe', r: 'Low-fiber protein.', d: 'Low residue.' },
    'diabetic-carb': { s: 'safe', r: 'Protein with no carbohydrate.', d: '~0 g carbohydrate.' },
    'high-fiber': { s: 'safe', r: 'Neutral protein.', d: 'No fiber conflict.' },
  },
  eggs: {
    'full-liquid': { s: 'caution', r: 'Soft scrambled eggs are not liquid — blend or thin.', d: 'Blended eggnog-style is liquid; cooked eggs are not.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'safe', r: 'Almost no carbohydrate.', d: '~1 g carbohydrate per 2 eggs.' },
    'high-fiber': { s: 'safe', r: 'Neutral protein.', d: 'No fiber conflict.' },
  },
  bacon: {
    'full-liquid': { s: 'avoid', r: 'Solid meat — not allowed on a full liquid diet.', d: 'Not a liquid.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'safe', r: 'Essentially carb-free.', d: '~0 g carbohydrate.' },
    'high-fiber': { s: 'safe', r: 'Neutral protein.', d: 'No fiber conflict.' },
  },
  'potato-chips': {
    'full-liquid': { s: 'avoid', r: 'Solid snack — not allowed on a full liquid diet.', d: 'Not a liquid.' },
    'low-fiber': { s: 'safe', r: 'Refined snack, low fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'caution', r: 'Refined carbs — count toward the meal total.', d: '~15 g carbohydrate per oz.' },
    'high-fiber': { s: 'avoid', r: 'No fiber — not a high-fiber choice.', d: 'Choose nuts or seeds instead.' },
  },
  'chocolate-bar': {
    'full-liquid': { s: 'caution', r: 'Melts but may contain solid bits — avoid if uncertain.', d: 'Smooth chocolate melts; some bars contain nuts or crisps.' },
    'low-fiber': { s: 'safe', r: 'Low fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'avoid', r: 'High sugar — spikes blood sugar.', d: '~15 g carbohydrate per oz.' },
    'high-fiber': { s: 'safe', r: 'Dark chocolate has a little fiber — small portions.', d: '~3 g fiber per oz dark chocolate.' },
  },
  cookies: {
    'full-liquid': { s: 'avoid', r: 'Solid — not allowed on a full liquid diet.', d: 'Not a liquid.' },
    'low-fiber': { s: 'safe', r: 'Refined flour, low fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'avoid', r: 'High sugar and refined flour.', d: '~20 g carbohydrate per 2 cookies.' },
    'high-fiber': { s: 'avoid', r: 'No fiber — not a high-fiber choice.', d: 'Choose oat or whole-grain cookies.' },
  },
  'ice-cream': {
    'full-liquid': { s: 'safe', r: 'Melts to liquid — allowed on a full liquid diet.', d: 'Full-liquid favorite.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'avoid', r: 'High sugar — spikes blood sugar.', d: '~15 g carbohydrate per 1/2 cup.' },
    'high-fiber': { s: 'safe', r: 'No fiber, but neutral — enjoy in moderation.', d: 'No fiber conflict.' },
  },
  'orange-juice': {
    'full-liquid': { s: 'safe', r: 'Strained juice — allowed on a full liquid diet.', d: 'Full-liquid staple.' },
    'low-fiber': { s: 'safe', r: 'Juice is low residue.', d: 'No fiber.' },
    'diabetic-carb': { s: 'avoid', r: 'Liquid sugar — spikes blood sugar quickly.', d: '~26 g carbohydrate per cup.' },
    'high-fiber': { s: 'avoid', r: 'Juice has no fiber — eat the whole fruit instead.', d: 'Whole orange has ~3 g fiber; juice has none.' },
  },
  coffee: {
    'full-liquid': { s: 'safe', r: 'Liquid — allowed on a full liquid diet.', d: 'Black coffee is carb-free.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'safe', r: 'No carbohydrate.', d: '~0 g carbohydrate.' },
    'high-fiber': { s: 'safe', r: 'Neutral liquid.', d: 'No fiber conflict.' },
  },
  'soda-cola': {
    'full-liquid': { s: 'safe', r: 'Liquid — allowed on a full liquid diet.', d: 'Carbonation may cause bloating; small sips.' },
    'low-fiber': { s: 'safe', r: 'No fiber.', d: 'Low residue.' },
    'diabetic-carb': { s: 'avoid', r: 'Liquid sugar — spikes blood sugar.', d: '~39 g carbohydrate per can.' },
    'high-fiber': { s: 'safe', r: 'No fiber, but no conflict.', d: 'Neutral liquid.' },
  },
  'tomato-juice': {
    'full-liquid': { s: 'safe', r: 'Strained juice — allowed on a full liquid diet.', d: 'Full-liquid staple.' },
    'low-fiber': { s: 'safe', r: 'Juice is low residue.', d: 'No fiber.' },
    'diabetic-carb': { s: 'caution', r: 'Some sugar — count carbs.', d: '~10 g carbohydrate per cup.' },
    'high-fiber': { s: 'avoid', r: 'Juice has no fiber — eat whole vegetables instead.', d: 'Whole tomato has ~1.5 g fiber; juice has none.' },
  },
}

/** Convert an extra-rule spec into a ProtocolRule. */
export function toProtocolRule(protocol: ProtocolId, spec: RuleSpec): ProtocolRule {
  return {
    protocol,
    status: spec.s,
    plainReason: spec.r,
    clinicalDetail: spec.d,
  }
}

/* ==========================================================================
   Additional full-liquid swaps for solid-food items. Solid items can't be
   eaten on a full liquid diet, but a properly liquidized version can.
   These are merged in by ingredients.ts and tagged with
   protocols: ['full-liquid'] so they only appear under that protocol.
   ========================================================================== */

export const FULL_LIQUID_SWAPS: Record<string, string> = {
  'canned-chicken-noodle-soup': 'Strained chicken broth — a full-liquid staple',
  'deli-turkey': 'Blended and thinned turkey puree with broth (ask your care team)',
  'instant-ramen': 'Strained ramen broth — a full-liquid staple',
  'saltine-crackers': 'Blend crackers into soup or milk for a smooth liquid',
  'canned-peaches': 'Peach juice from the can (strain fruit)',
  banana: 'Blend banana with milk or yogurt into a smoothie',
  apple: 'Strained applesauce thinned with a little water or juice',
  blueberries: 'Blend berries and strain for a smooth berry drink',
  broccoli: 'Pureed broccoli soup, thinned with broth',
  'green-beans': 'Pureed green beans thinned with broth (fine strain)',
  spinach: 'Blended spinach smoothie with milk or juice',
  potato: 'Mashed potato thinned with milk or broth to a liquid consistency',
  tomato: 'Strained tomato juice (check sodium label)',
  'white-rice': 'Cream of rice thinned with milk or broth',
  'whole-wheat-bread': 'Blend bread into soup or milk (e.g. smooth bread soup)',
  'sourdough-bread': 'Blend bread into soup or milk for a smooth liquid',
  'brown-rice': 'Blend cooked brown rice with milk into a thin porridge',
  pasta: 'Overcooked pasta pureed with broth into a thin soup',
  'cheddar-cheese': 'Melt cheese into a thin cheese sauce',
  'fresh-turkey-breast': 'Puree cooked turkey with broth and thin to a liquid',
  'chicken-breast': 'Puree cooked chicken with broth and thin to a liquid',
  'canned-tuna': 'Puree tuna with broth or milk into a thin mousse',
  eggs: 'Blended eggnog-style drink (ask your care team before raw egg)',
  bacon: 'Crumbled bacon not allowed — use bacon-flavored broth instead',
  'potato-chips': 'Not appropriate — try cream of potato soup instead',
  cookies: 'Blend cookies with milk into a smooth shake',
}

/* ==========================================================================
   Rules for the Low Fat / Low Cholesterol protocol.
   Focus: saturated fat, trans fat, dietary cholesterol, fried foods.
   ========================================================================== */

export const LOW_FAT_RULES: Record<string, { s: 'safe' | 'caution' | 'avoid'; r: string; d: string }> = {
  'canned-chicken-noodle-soup': { s: 'safe', r: 'Low in fat.', d: '~2 g fat per cup; mostly broth and noodles.' },
  'low-sodium-chicken-broth': { s: 'safe', r: 'Fat-free.', d: '<0.5 g fat per cup.' },
  'deli-turkey': { s: 'caution', r: 'Choose lean turkey breast; avoid high-fat deli meats.', d: '~2 g fat per 2 oz lean breast; more in dark or processed meats.' },
  'instant-ramen': { s: 'avoid', r: 'Fried noodles are high in saturated fat.', d: '~14 g fat per packet, much of it saturated.' },
  'saltine-crackers': { s: 'safe', r: 'Low in fat.', d: '~2 g fat per 5 crackers.' },
  'canned-peaches': { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  banana: { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  apple: { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  blueberries: { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  broccoli: { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  'green-beans': { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  spinach: { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  potato: { s: 'safe', r: 'Fat-free when baked or boiled; avoid frying.', d: '~0.2 g fat per medium baked potato.' },
  tomato: { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  'white-rice': { s: 'safe', r: 'Fat-free.', d: '~0.4 g fat per 1/2 cup.' },
  'whole-wheat-bread': { s: 'safe', r: 'Low in fat.', d: '~1 g fat per slice.' },
  'sourdough-bread': { s: 'safe', r: 'Low in fat.', d: '~0.8 g fat per slice.' },
  oatmeal: { s: 'safe', r: 'Low in fat; soluble fiber helps cholesterol.', d: '~2 g fat per 1/2 cup.' },
  pasta: { s: 'safe', r: 'Low in fat when served without creamy sauce.', d: '~1 g fat per 1/2 cup.' },
  'brown-rice': { s: 'safe', r: 'Low in fat.', d: '~1 g fat per 1/2 cup.' },
  milk: { s: 'caution', r: 'Use 1% or skim instead of 2% or whole.', d: '~5 g fat per cup 2%; ~0.2 g skim.' },
  'lactose-free-milk': { s: 'caution', r: 'Choose low-fat lactose-free milk.', d: 'Fat depends on the milk it is made from.' },
  'cheddar-cheese': { s: 'avoid', r: 'Cheese is high in saturated fat and cholesterol.', d: '~9 g fat per oz, ~6 g saturated; ~28 mg cholesterol.' },
  'yogurt-plain': { s: 'caution', r: 'Choose nonfat or low-fat yogurt.', d: '~8 g fat per cup whole-milk yogurt; ~0 g nonfat.' },
  butter: { s: 'avoid', r: 'Butter is high in saturated fat and cholesterol.', d: '~7 g saturated fat and ~30 mg cholesterol per tbsp.' },
  'fresh-turkey-breast': { s: 'safe', r: 'Lean protein — no skin.', d: '~1 g fat per 3 oz skinless.' },
  'chicken-breast': { s: 'safe', r: 'Lean protein — remove skin.', d: '~3 g fat per 3 oz skinless.' },
  'canned-tuna': { s: 'safe', r: 'Lean fish — choose water-packed.', d: '~1 g fat per 3 oz in water.' },
  eggs: { s: 'caution', r: 'Egg yolks are high in cholesterol — limit to a few per week.', d: '~186 mg cholesterol per egg.' },
  bacon: { s: 'avoid', r: 'Bacon is high in saturated fat and sodium.', d: '~6 g fat per 2 slices, ~2 g saturated.' },
  'potato-chips': { s: 'avoid', r: 'Fried snack — high in fat.', d: '~10 g fat per oz.' },
  'chocolate-bar': { s: 'avoid', r: 'Milk chocolate is high in saturated fat.', d: '~9 g fat per oz, ~5 g saturated.' },
  cookies: { s: 'caution', r: 'Store-bought cookies often contain trans or saturated fat.', d: '~7 g fat per 2 cookies.' },
  'ice-cream': { s: 'avoid', r: 'High in saturated fat.', d: '~7 g fat per 1/2 cup, ~4 g saturated.' },
  'orange-juice': { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  coffee: { s: 'safe', r: 'Fat-free when black.', d: '0 g fat.' },
  'soda-cola': { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
  'tomato-juice': { s: 'safe', r: 'Fat-free.', d: '0 g fat.' },
}
