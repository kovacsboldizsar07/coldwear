// "Karácsonyig megérkezik" delivery promise. This is a binding promise to buyers, so it is shown only
// until the order cutoff below, then it disappears on its own and the normal "GLS 1–2 munkanap" copy returns.
// CUTOFF MUST MATCH WHAT THE FULFILLMENT PARTNER AND GLS CAN DELIVER BEFORE 24 DECEMBER. Change only this date.
export const XMAS_ORDER_CUTOFF = new Date('2026-12-20T23:59:59+01:00');
/** Human label of the cutoff, used in every Christmas delivery text. */
export const XMAS_CUTOFF_LABEL = 'december 20. (vasárnap) éjfélig';
export function xmasDeliveryActive(now = new Date()) {
  return now < XMAS_ORDER_CUTOFF;
}
export const XMAS_SHORT = 'Karácsonyig garantáltan megérkezik';
export const XMAS_LINE = `Rendelj ${XMAS_CUTOFF_LABEL}, és a csomagod garantáltan megérkezik karácsony előtt.`;
