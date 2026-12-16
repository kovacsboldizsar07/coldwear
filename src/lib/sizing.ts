export const GLOVE_SIZES = [
  { size: 'M', palm: [17, 19], width: [7, 8] },
  { size: 'L', palm: [19, 20], width: [8, 9] },
  { size: 'XL', palm: [20, 22], width: [9, 10] },
] as const;

/** The glove sizes on sale (S and XXL were discontinued in Dec 2026). */
export const GLOVE_SIZE_NAMES: readonly string[] = GLOVE_SIZES.map((g) => g.size);

export const SOCK_SIZES = [
  { size: '35–38', shoes: [35, 36, 37, 38] },
  { size: '39–42', shoes: [39, 40, 41, 42] },
  { size: '43–46', shoes: [43, 44, 45, 46] },
] as const;

/** Palm circumference (cm) → glove size. On a boundary the larger size wins. */
export function gloveSizeFor(palmCm: number): string {
  const hit = GLOVE_SIZES.find((g) => palmCm < g.palm[1]);
  return hit ? hit.size : 'XL';
}

export function sockSizeFor(shoe: number): string | undefined {
  return SOCK_SIZES.find((s) => (s.shoes as readonly number[]).includes(shoe))?.size;
}

export const fmt = (n: number) => String(n).replace('.', ',');
