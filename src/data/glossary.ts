import type { GlossaryEntry } from '../types/content';

export const glossaryData: GlossaryEntry[] = [
  // === BEGINNER ===
  { id: 'g-gather', englishTerm: 'Gather', hebrewExplanation: 'איסוף חומרים מהסביבה — עצים, סלעים, צמחים ופירות', category: 'resources', minLevel: 1, spoilerLevel: 1, relatedTerms: ['Stamina', 'Backpack'] },
  { id: 'g-stamina', englishTerm: 'Stamina', hebrewExplanation: 'מד האנרגיה של הפוקימון — יורד עם עבודה ומתחדש ליד Campfire או עם אוכל', category: 'general', minLevel: 1, spoilerLevel: 1, relatedTerms: ['Campfire', 'Berry Snack'] },
  { id: 'g-campfire', englishTerm: 'Campfire', hebrewExplanation: 'מדורה — משמשת למנוחה, חידוש Stamina, בישול, ו-Fast Travel', category: 'general', minLevel: 1, spoilerLevel: 1, relatedTerms: ['Stamina', 'Fast Travel', 'Cooking Pot'] },
  { id: 'g-base-camp', englishTerm: 'Base Camp', hebrewExplanation: 'הבסיס הראשי שלכם — מבנה שמכיל את שולחן העבודה, אחסון וכלים', category: 'building', minLevel: 2, spoilerLevel: 1, relatedTerms: ['Crafting Bench', 'Storage Chest'] },
  { id: 'g-crafting-bench', englishTerm: 'Crafting Bench', hebrewExplanation: 'שולחן יצירה — בו מייצרים כלים, רהיטים ואוכל מחומרי גלם', category: 'crafting', minLevel: 3, spoilerLevel: 1, relatedTerms: ['Iron Forge', 'Blueprint'] },
  { id: 'g-backpack', englishTerm: 'Backpack', hebrewExplanation: 'התיק שלכם — מתחיל עם 30 משבצות, אפשר לשדרג בהמשך', category: 'items', minLevel: 1, spoilerLevel: 1, relatedTerms: ['Storage Chest'] },
  { id: 'g-wood-planks', englishTerm: 'Wood Planks', hebrewExplanation: 'לוחות עץ — חומר בנייה בסיסי, מקבלים מחיתוך עצים', category: 'resources', minLevel: 1, spoilerLevel: 1, relatedTerms: ['Hardwood', 'Stone Blocks'] },
  { id: 'g-stone-blocks', englishTerm: 'Stone Blocks', hebrewExplanation: 'אבני בנייה — חומר בסיסי מכריית סלעים', category: 'resources', minLevel: 1, spoilerLevel: 1, relatedTerms: ['Wood Planks', 'Iron Ore'] },
  { id: 'g-berry-snack', englishTerm: 'Berry Snack', hebrewExplanation: 'חטיף גרגרים — מחדש Stamina מהר, אפשר לאסוף משיחים או ליצור ב-Cooking Pot', category: 'items', minLevel: 1, spoilerLevel: 1, relatedTerms: ['Stamina', 'Cooking Pot'] },
  { id: 'g-friendship-level', englishTerm: 'Friendship Level', hebrewExplanation: 'רמת החברות עם הפוקימון — 1 עד 10, עולה עם עבודה משותפת ומתנות', category: 'friendship', minLevel: 3, spoilerLevel: 1, relatedTerms: ['Cooperation Mode', 'Special Move', 'Favorite Treats'] },

  // === EARLY ===
  { id: 'g-cooperation', englishTerm: 'Cooperation Mode', hebrewExplanation: 'מצב שיתוף פעולה — נפתח ב-Friendship 3, חוסך Stamina ומאיץ עבודה', category: 'friendship', minLevel: 11, spoilerLevel: 2, relatedTerms: ['Friendship Level', 'Special Move'] },
  { id: 'g-partner-lodge', englishTerm: 'Partner Lodge', hebrewExplanation: 'בית אירוח לפוקימונים — בונים ברמה 12, מאפשר גיוס פוקימונים חדשים', category: 'building', minLevel: 12, spoilerLevel: 2, relatedTerms: ['Partner Pokémon', 'Welcome Mat'] },
  { id: 'g-iron-ore', englishTerm: 'Iron Ore', hebrewExplanation: 'עפרת ברזל — חומר מתקדם שנכרה מסלעים כהים עם Stone Pickaxe', category: 'resources', minLevel: 14, spoilerLevel: 2, relatedTerms: ['Iron Forge', 'Stone Pickaxe'] },
  { id: 'g-iron-forge', englishTerm: 'Iron Forge', hebrewExplanation: 'כור ברזל — מאפשר יצירת כלים וציוד מברזל', category: 'crafting', minLevel: 14, spoilerLevel: 2, relatedTerms: ['Iron Ore', 'Iron Pickaxe'] },
  { id: 'g-fast-travel', englishTerm: 'Fast Travel', hebrewExplanation: 'מעבר מהיר בין נקודות Campfire שהודלקו, עולה Warp Crystal', category: 'traversal', minLevel: 8, spoilerLevel: 1, relatedTerms: ['Campfire', 'Warp Crystal'] },
  { id: 'g-hardwood', englishTerm: 'Hardwood', hebrewExplanation: 'עץ קשה — חומר בנייה מתקדם, דורש Iron Axe לחיתוך', category: 'resources', minLevel: 15, spoilerLevel: 2, relatedTerms: ['Iron Axe', 'Wood Planks'] },
  { id: 'g-favorite-treats', englishTerm: 'Favorite Treats', hebrewExplanation: 'חטיף אהוב — לכל פוקימון יש מאכל מועדף שמעלה Friendship פי 3', category: 'items', minLevel: 12, spoilerLevel: 2, relatedTerms: ['Friendship Level', 'Honey Berry'] },
  { id: 'g-warp-crystal', englishTerm: 'Warp Crystal', hebrewExplanation: 'קריסטל שיגור — נמצא במערות, משמש ל-Fast Travel', category: 'items', minLevel: 8, spoilerLevel: 1, relatedTerms: ['Fast Travel', 'Crystal Caves'] },

  // === MID ===
  { id: 'g-crystal-caves', englishTerm: 'Crystal Caves', hebrewExplanation: 'מערות קריסטל — אזור תת-קרקעי מלא באוצרות נדירים, נפתח ברמה 22', category: 'locations', minLevel: 22, spoilerLevel: 3, relatedTerms: ['Glow Markers', 'Rare Gems', 'Ancient Blueprints'] },
  { id: 'g-special-move', englishTerm: 'Special Move', hebrewExplanation: 'מהלך מיוחד — יכולת ייחודית לכל פוקימון, נפתחת ב-Friendship 5', category: 'moves', minLevel: 22, spoilerLevel: 3, relatedTerms: ['Vine Bridge', 'Flame Forge', 'Aqua Path'] },
  { id: 'g-glow-markers', englishTerm: 'Glow Markers', hebrewExplanation: 'סמנים זוהרים — מושלכים על קירות לסימון דרך במערות חשוכות', category: 'items', minLevel: 22, spoilerLevel: 3, relatedTerms: ['Crystal Caves', 'Torch'] },
  { id: 'g-ancient-blueprints', englishTerm: 'Ancient Blueprints', hebrewExplanation: 'תוכניות עתיקות — נמצאות ב-Crystal Caves, פותחות מבנים מיוחדים', category: 'unlockables', minLevel: 22, spoilerLevel: 3, relatedTerms: ['Blueprint System', 'Crystal Caves'] },
  { id: 'g-vine-bridge', englishTerm: 'Vine Bridge', hebrewExplanation: 'גשר גפנים — Special Move של Leafpaw, יוצר גשר צמחים מעל פערים', category: 'moves', minLevel: 22, spoilerLevel: 3, relatedTerms: ['Special Move', 'Leafpaw'] },
  { id: 'g-starstone', englishTerm: 'Starstone', hebrewExplanation: 'אבן כוכב — חומר נדיר מאוד שנמצא רק ב-Mountain Peak, דרוש למבנים ולמנחות', category: 'resources', minLevel: 30, spoilerLevel: 3, relatedTerms: ['Mountain Peak', 'Legendary Partners'] },

  // === ADVANCED ===
  { id: 'g-legendary-shrine', englishTerm: 'Legendary Shrine', hebrewExplanation: 'מקדש אגדי — ב-Mountain Peak, שם מגייסים Legendary Partners', category: 'locations', minLevel: 38, spoilerLevel: 4, relatedTerms: ['Legendary Partners', 'Elemental Arcs'] },
  { id: 'g-efficiency-rating', englishTerm: 'Efficiency Rating', hebrewExplanation: 'דירוג יעילות — מדד כולל לביצועי ה-Base, משפיע על Crafting Speed ו-Stamina Recovery', category: 'qol', minLevel: 36, spoilerLevel: 4, relatedTerms: ['Base Layout', 'Decoration Bonus'] },
  { id: 'g-elemental-arcs', englishTerm: 'Elemental Arcs', hebrewExplanation: 'שרשרת המשימות האלמנטרית — 4 קשתות שפותחות גישה ל-Legendary Shrine', category: 'unlockables', minLevel: 30, spoilerLevel: 4, relatedTerms: ['Legendary Shrine', 'Legendary Partners'] },
  { id: 'g-terravolt', englishTerm: 'Terravolt', hebrewExplanation: 'פוקימון אגדי של אדמה — יכולת מיוחדת: Earth Shaper שמשנה את הטופוגרפיה', category: 'pokemon', minLevel: 38, spoilerLevel: 4, relatedTerms: ['Legendary Partners', 'Starstone Crown'] },
  { id: 'g-wind-glider', englishTerm: 'Wind Glider', hebrewExplanation: 'גלשן רוח — אמצעי תנועה מתקדם שנפתח ברמה 20, טיסה חופשית ללא עלות', category: 'traversal', minLevel: 20, spoilerLevel: 2, relatedTerms: ['Fast Travel', 'Skyweaver'] },
];
