const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

export function toEnglishDigits(input: string): string {
  let out = input;
  PERSIAN_DIGITS.forEach((pd, i) => {
    out = out.replaceAll(pd, String(i));
  });
  ARABIC_DIGITS.forEach((ad, i) => {
    out = out.replaceAll(ad, String(i));
  });
  return out;
}

export function formatToman(amount: number): string {
  return new Intl.NumberFormat('fa-IR').format(Math.round(amount));
}

export function normalizePersian(text: string): string {
  return toEnglishDigits(text)
    .toLowerCase()
    .replaceAll('ي', 'ی')
    .replaceAll('ك', 'ک')
    .replaceAll('ة', 'ه')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replaceAll('\u200c', ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function calcDiscountPercent(price: number, compareAt?: number): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
