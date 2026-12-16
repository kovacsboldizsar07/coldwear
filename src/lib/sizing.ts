export const GLOVE_SIZES = [
  { size: 'Kicsi', code: 'M', palm: [17, 19], width: [7, 8] },
  { size: 'Közepes', code: 'L', palm: [19, 20], width: [8, 9] },
  { size: 'Nagy', code: 'XL', palm: [20, 22], width: [9, 10] },
] as const;

/** The glove sizes on sale, by the name shown to shoppers (S and XXL were discontinued in Dec 2026). */
export const GLOVE_SIZE_NAMES: readonly string[] = GLOVE_SIZES.map((g) => g.size);

/**
 * True if a Shopify glove variant title is one of the sizes on sale. The Shopify variants were renamed
 * M/L/XL → Kicsi/Közepes/Nagy (SKUs CW-GLOVE-M/L/XL unchanged), so the old letter titles still match.
 */
export function isGloveSizeTitle(title: string): boolean {
  return GLOVE_SIZES.some((g) => g.size === title || g.code === title);
}

/** The Shopify variant for a shown size name, whether the variant is titled by name or by its old letter. */
export function gloveVariantFor<T extends { title: string }>(variants: readonly T[] | undefined, size: string): T | undefined {
  const g = GLOVE_SIZES.find((x) => x.size === size);
  return variants?.find((v) => v.title === size || (g && v.title === g.code));
}

export const SOCK_SIZES = [
  { size: '35–38', shoes: [35, 36, 37, 38] },
  { size: '39–42', shoes: [39, 40, 41, 42] },
  { size: '43–46', shoes: [43, 44, 45, 46] },
] as const;

/** Palm circumference (cm) → glove size. On a boundary the larger size wins. */
export function gloveSizeFor(palmCm: number): string {
  const hit = GLOVE_SIZES.find((g) => palmCm < g.palm[1]);
  return hit ? hit.size : 'Nagy';
}

export function sockSizeFor(shoe: number): string | undefined {
  return SOCK_SIZES.find((s) => (s.shoes as readonly number[]).includes(shoe))?.size;
}

export const fmt = (n: number) => String(n).replace('.', ',');
