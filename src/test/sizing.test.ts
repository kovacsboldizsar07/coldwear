import { describe, expect, it } from 'vitest';
import { gloveSizeFor, gloveVariantFor, isGloveSizeTitle, sockSizeFor } from '@/lib/sizing';

describe('glove size calculator', () => {
  it('17.5 cm → Kicsi', () => expect(gloveSizeFor(17.5)).toBe('Kicsi'));
  it('16 cm → Kicsi (smallest size)', () => expect(gloveSizeFor(16)).toBe('Kicsi'));
  it('18.5 cm → Kicsi', () => expect(gloveSizeFor(18.5)).toBe('Kicsi'));
  it('19.5 cm → Közepes', () => expect(gloveSizeFor(19.5)).toBe('Közepes'));
  it('21 cm → Nagy', () => expect(gloveSizeFor(21)).toBe('Nagy'));
  it('23 cm → Nagy (largest size)', () => expect(gloveSizeFor(23)).toBe('Nagy'));
  it('boundary 19 cm picks the larger size (Közepes)', () => expect(gloveSizeFor(19)).toBe('Közepes'));
});

describe('sock size calculator', () => {
  it('37 → 35–38', () => expect(sockSizeFor(37)).toBe('35–38'));
  it('42 → 39–42', () => expect(sockSizeFor(42)).toBe('39–42'));
  it('43 → 43–46', () => expect(sockSizeFor(43)).toBe('43–46'));
});

describe('glove size names', () => {
  const variants = [{ id: 's', title: 'S' }, { id: 'm', title: 'M' }, { id: 'l', title: 'Közepes' }];
  it('finds a variant still titled by letter', () => expect(gloveVariantFor(variants, 'Kicsi')?.id).toBe('m'));
  it('finds a renamed variant', () => expect(gloveVariantFor(variants, 'Közepes')?.id).toBe('l'));
  it('hides discontinued sizes', () => expect(['S', 'M', 'Nagy', 'XXL'].filter(isGloveSizeTitle)).toEqual(['M', 'Nagy']));
});
