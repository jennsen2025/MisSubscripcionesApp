// src/utils/validations.ts
export function isValidEmail(email: string) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

export function isValidPhone(phone: string) {
  // Simple pattern: 7-15 números (ajusta si necesitas otro formato)
  const re = /^[0-9]{7,15}$/;
  return re.test(phone);
}

export function minLength(value: string, length: number) {
  return String(value || "").trim().length >= length;
}
