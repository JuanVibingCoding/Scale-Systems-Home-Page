import type { NextRequest } from 'next/server';

/** Límite por IP. Cada limitador lleva su propia cuenta (el chat no gasta la del formulario). */
export function createRateLimiter(windowMs: number, maxRequests: number) {
  const cuenta = new Map<string, { count: number; resetAt: number }>();
  return function check(ip: string): boolean {
    const now = Date.now();
    if (cuenta.size > 5000) for (const [k, v] of cuenta) if (now > v.resetAt) cuenta.delete(k);
    const entry = cuenta.get(ip);
    if (!entry || now > entry.resetAt) {
      cuenta.set(ip, { count: 1, resetAt: now + windowMs });
      return true;
    }
    entry.count++;
    return entry.count <= maxRequests;
  };
}

export function getClientIp(req: NextRequest): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
}
