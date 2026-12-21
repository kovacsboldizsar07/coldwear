// From 21 December 2026 delivery before Christmas can no longer be promised (GLS holiday volume).
// The storefront shows this notice in two places (purchase panel, cart) until Christmas Eve, then hides it on its own.
export const XMAS_NOTICE_UNTIL = new Date('2026-12-24T23:59:59+01:00');
export function xmasNoticeActive(now = new Date()) {
  return now < XMAS_NOTICE_UNTIL;
}
export const XMAS_NOTICE_TITLE = 'Karácsonyig már nem garantált a szállítás';
export const XMAS_NOTICE_BODY = 'Az ünnepi csomagforgalom miatt a GLS kézbesítés a szokásos 1–2 munkanapnál tovább tarthat.';
