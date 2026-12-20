import { toEnglishDigits } from './persian';
import { PROMO_CODES } from './pricing';

export function normalizePhone(raw: string): string {
  return toEnglishDigits(raw).replace(/[\s\-()]/g, '');
}

export function validateIranMobile(raw: string): string | null {
  const cleaned = normalizePhone(raw);
  if (!cleaned) return 'لطفاً شماره موبایل خود را وارد کنید.';
  if (!/^09\d{9}$/.test(cleaned)) {
    return 'شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد.';
  }
  return null;
}

export function validateFullName(raw: string): string | null {
  const trimmed = raw.trim();
  if (trimmed.length < 3) return 'لطفاً نام و نام خانوادگی خود را کامل وارد کنید.';
  return null;
}

export function validateAddress(raw: string): string | null {
  const trimmed = raw.trim();
  if (trimmed.length < 10) return 'لطفاً آدرس دقیق (خیابان، کوچه، پلاک/واحد) را وارد کنید.';
  return null;
}

export function validatePostalCode(raw: string): string | null {
  const cleaned = toEnglishDigits(raw).replace(/[\s-]/g, '');
  if (!cleaned) return null;
  if (!/^\d{10}$/.test(cleaned)) return 'کد پستی باید ۱۰ رقم بدون خط تیره باشد.';
  return null;
}

export function evaluatePromoCode(
  rawCode: string,
  subtotal: number
): { valid: true; code: string; percent: number } | { valid: false; error: string } {
  const normalized = toEnglishDigits(rawCode).trim().toUpperCase();
  if (!normalized) return { valid: false, error: 'لطفاً کد تخفیف را وارد کنید.' };
  const rule = PROMO_CODES[normalized];
  if (!rule) return { valid: false, error: 'کد تخفیف وارد شده معتبر نیست.' };
  if (subtotal < rule.minSubtotal) {
    return {
      valid: false,
      error: `کد ${normalized} برای سفارش‌های بالای ${new Intl.NumberFormat('fa-IR').format(rule.minSubtotal)} تومان فعال است.`,
    };
  }
  return { valid: true, code: normalized, percent: rule.percent };
}
