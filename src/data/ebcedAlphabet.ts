export type ElementType = "ates" | "hava" | "su" | "toprak";

export interface EbcedLetter {
  order: number;
  letter: string;
  name: string;
  latinHint: string;
  value: number;
  group: string;
  element: ElementType;
}

export const EBCED_ALPHABET: readonly EbcedLetter[] = [
  { order: 1, letter: "ا", name: "Elif", latinHint: "A, E", value: 1, group: "Ebced", element: "ates" },
  { order: 2, letter: "ب", name: "Be", latinHint: "B", value: 2, group: "Ebced", element: "hava" },
  { order: 3, letter: "ج", name: "Cim", latinHint: "C", value: 3, group: "Ebced", element: "su" },
  { order: 4, letter: "د", name: "Dal", latinHint: "D", value: 4, group: "Ebced", element: "toprak" },
  { order: 5, letter: "ه", name: "He", latinHint: "H, E", value: 5, group: "Hevvez", element: "ates" },
  { order: 6, letter: "و", name: "Vav", latinHint: "V, O, Ö, U, Ü", value: 6, group: "Hevvez", element: "hava" },
  { order: 7, letter: "ز", name: "Ze", latinHint: "Z", value: 7, group: "Hevvez", element: "su" },
  { order: 8, letter: "ح", name: "Ha", latinHint: "H", value: 8, group: "Huttî", element: "toprak" },
  { order: 9, letter: "ط", name: "Tı", latinHint: "T", value: 9, group: "Huttî", element: "ates" },
  { order: 10, letter: "ي", name: "Ye", latinHint: "Y, İ, I", value: 10, group: "Huttî", element: "hava" },
  { order: 11, letter: "ك", name: "Kef", latinHint: "K", value: 20, group: "Kelemen", element: "su" },
  { order: 12, letter: "ل", name: "Lam", latinHint: "L", value: 30, group: "Kelemen", element: "toprak" },
  { order: 13, letter: "م", name: "Mim", latinHint: "M", value: 40, group: "Kelemen", element: "ates" },
  { order: 14, letter: "ن", name: "Nun", latinHint: "N", value: 50, group: "Kelemen", element: "hava" },
  { order: 15, letter: "س", name: "Sin", latinHint: "S", value: 60, group: "Sa‘fes", element: "su" },
  { order: 16, letter: "ع", name: "Ayın", latinHint: "A, I, Ö, U", value: 70, group: "Sa‘fes", element: "toprak" },
  { order: 17, letter: "ف", name: "Fe", latinHint: "F", value: 80, group: "Sa‘fes", element: "ates" },
  { order: 18, letter: "ص", name: "Sad", latinHint: "S", value: 90, group: "Sa‘fes", element: "hava" },
  { order: 19, letter: "ق", name: "Kaf", latinHint: "K", value: 100, group: "Karaşet", element: "su" },
  { order: 20, letter: "ر", name: "Re", latinHint: "R", value: 200, group: "Karaşet", element: "toprak" },
  { order: 21, letter: "ش", name: "Şın", latinHint: "Ş", value: 300, group: "Karaşet", element: "ates" },
  { order: 22, letter: "ت", name: "Te", latinHint: "T", value: 400, group: "Karaşet", element: "hava" },
  { order: 23, letter: "ث", name: "Se", latinHint: "S", value: 500, group: "Sehaz", element: "su" },
  { order: 24, letter: "خ", name: "Hı", latinHint: "H", value: 600, group: "Sehaz", element: "toprak" },
  { order: 25, letter: "ذ", name: "Zel", latinHint: "Z", value: 700, group: "Sehaz", element: "ates" },
  { order: 26, letter: "ض", name: "Dad", latinHint: "D, Z", value: 800, group: "Dazığ", element: "hava" },
  { order: 27, letter: "ظ", name: "Zı", latinHint: "Z", value: 900, group: "Dazığ", element: "su" },
  { order: 28, letter: "غ", name: "Gayın", latinHint: "G, Ğ", value: 1000, group: "Dazığ", element: "toprak" },
];

export const OTTOMAN_EXTENSIONS: Record<string, { name: string; value: number; element: ElementType }> = {
  "پ": { name: "Pe", value: 2, element: "hava" },
  "چ": { name: "Çim", value: 3, element: "su" },
  "ژ": { name: "Je", value: 7, element: "su" },
  "گ": { name: "Gef", value: 20, element: "su" },
  "ڭ": { name: "Sağır Kef", value: 20, element: "su" },
};

export const ARABIC_CHAR_NORMALIZATION: Record<string, string> = {
  "آ": "ا",
  "أ": "ا",
  "إ": "ا",
  "ٱ": "ا",
  "ء": "ا",
  "ة": "ه",
  "ۀ": "ه",
  "ە": "ه",
  "ى": "ي",
  "ی": "ي",
  "ئ": "ي",
  "ؤ": "و",
  "ک": "ك",
};
