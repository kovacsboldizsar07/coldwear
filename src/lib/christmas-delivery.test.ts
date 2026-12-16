import { describe, expect, it } from 'vitest';
import { xmasDeliveryActive, XMAS_ORDER_CUTOFF } from './christmas-delivery';
describe('christmas delivery promise', () => {
  it('shows before the cutoff and hides after it', () => {
    expect(xmasDeliveryActive(new Date('2026-12-16T12:00:00+01:00'))).toBe(true);
    expect(xmasDeliveryActive(new Date(XMAS_ORDER_CUTOFF.getTime() + 1000))).toBe(false);
  });
});
