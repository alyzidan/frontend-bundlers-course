// ═══════════════════════════════════════════════════════════════
//  "Educational" file — intentionally demonstrating an anti-pattern
// ═══════════════════════════════════════════════════════════════
// Here we are using legacy Lodash (CJS).
// When we reach the bundle analysis stage,
// we will see how this causes a disaster for the final bundle size.
// ═══════════════════════════════════════════════════════════════

import _ from 'lodash'; //  Imports the entire Lodash library (~70KB minified)

export function chunkTransactions<T>(items: T[], size: number): T[][] {
  return _.chunk(items, size); // Even though we only need the 'chunk' function!
}

export function uniqueUsers<T>(items: T[], key: keyof T): T[] {
  return _.uniqBy(items, key);
}
