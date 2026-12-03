/**
 * The webshop operator's legal details, shown on the legal pages (ÁSZF, adatvédelem, visszaküldés)
 * and in the newsletter consent text. Hungarian law requires these on the site; change them only here.
 * TODO: fill in the new operator's details before merging.
 */
export const OPERATOR = {
  /** Full registered name, e.g. "Példa Korlátolt Felelősségű Társaság (Példa Kft.)" or a sole trader's name + "egyéni vállalkozó". */
  legalName: "[ÜZEMELTETŐ TELJES NEVE]",
  /** Short name used in running text. */
  name: "[ÜZEMELTETŐ RÖVID NEVE]",
  /** Registered seat, also used as the returns and complaints address. */
  address: "[SZÉKHELY / CÍM]",
  taxId: "[ADÓSZÁM]",
  /** Cégjegyzékszám for a company, nyilvántartási szám for a sole trader. */
  registryLabel: "Cégjegyzékszám",
  registryNumber: "[CÉGJEGYZÉKSZÁM]",
  email: "coldwear26@gmail.com",
} as const;
