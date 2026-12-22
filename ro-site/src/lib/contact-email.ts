// Adresa de contact, protejată de roboții care colectează adrese pentru spam.
// Stocată ca coduri de caractere, ca adresa întreagă să nu apară nici în HTML,
// nici în bundle-ul JS (minificatorul nu poate lipi textul la loc).
export const EMAIL_CODES = [
  99, 111, 110, 116, 97, 99, 116, 64, 109, 101, 45, 99, 111, 110, 99, 101, 112, 116, 46, 114, 111,
];

/** Adresa completă – pentru afișare doar prin ProtectedEmail sau în browser. */
export function contactEmail(): string {
  return String.fromCharCode(...EMAIL_CODES);
}
