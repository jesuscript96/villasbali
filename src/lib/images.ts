/**
 * Image helpers.
 *
 * Images resolve in priority order (see <SmartImage>):
 *   1. Baserow CMS url (edit in the database)
 *   2. A file dropped locally in /public/images/<name>  ->  localImg('name.jpg')
 *   3. A remote placeholder (so nothing ever looks broken)
 *
 * To match the sales deck exactly, drop the files listed in
 * /public/images/README.md into that folder — no code changes needed.
 */

/** Resolve a file placed in /public/images (served at the site root by Vite). */
export const localImg = (name: string) => `/images/${name}`;

/** Remote placeholders used only when neither Baserow nor a local file exists. */
export const PLACEHOLDER = {
  hero: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80',
  villa: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
  bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2038&q=80',
  area: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80',
  interior: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
  // Material swatch placeholders (roof / teak wood / plaster / stone)
  matRoof: 'https://images.unsplash.com/photo-1632759145351-1d592919f522?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  matWood: 'https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  matPlaster: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  matStone: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
} as const;
