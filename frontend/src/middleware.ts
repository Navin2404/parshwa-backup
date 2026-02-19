import { NextRequest, NextResponse } from 'next/server';
import type { UserRole } from '@/lib/types/user.types';
import { ROLE_DEFAULT_ROUTE } from '@/lib/constants/routes';

const PROTECTED_PREFIXES = ['/dashboard', '/admin', '/sales', '/operations', '/super-admin', '/erp'];
const AUTH_ONLY_ROUTES = ['/login'];

const ROUTE_ROLE_MAP: Array<{ prefix: string; roles: UserRole[] }> = [
  { prefix: '/super-admin', roles: ['SUPER_ADMIN'] },
  { prefix: '/admin', roles: ['SUPER_ADMIN', 'ADMIN', 'MANAGEMENT'] },
  { prefix: '/sales', roles: ['SUPER_ADMIN', 'ADMIN', 'MANAGEMENT', 'SALES'] },
  { prefix: '/operations', roles: ['SUPER_ADMIN', 'ADMIN', 'MANAGEMENT', 'OPERATIONS'] },
  { prefix: '/dashboard', roles: ['ADMIN', 'MANAGEMENT', 'SALES', 'OPERATIONS'] },
  { prefix: '/erp', roles: ['ADMIN', 'MANAGEMENT', 'SALES', 'OPERATIONS'] },
];

function decodeToken(token: string): { id: number; email: string; role: UserRole } | null {
  try {
    const b64 = token.split('.')[1];
    if (!b64) return null;
    return JSON.parse(Buffer.from(b64, 'base64').toString('utf-8')) as {
      id: number;
      email: string;
      role: UserRole;
    };
  } catch {
    return null;
  }
}

export function middleware(req: NextRequest): NextResponse {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get('token')?.value ?? null;
  const user = token ? decodeToken(token) : null;

  // Redirect authenticated users away from /login
  if (AUTH_ONLY_ROUTES.some((r) => pathname.startsWith(r))) {
    if (user) {
      return NextResponse.redirect(new URL(ROLE_DEFAULT_ROUTE[user.role] ?? '/login', req.url));
    }
    return NextResponse.next();
  }

  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  if (!isProtected) return NextResponse.next();

  // Require auth
  if (!user) {
    const url = new URL('/login', req.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  // SUPER_ADMIN blocked from ERP routes — goes to super-admin panel
  if ((pathname.startsWith('/dashboard') || pathname.startsWith('/erp')) && user.role === 'SUPER_ADMIN') {
    return NextResponse.redirect(new URL('/super-admin', req.url));
  }

  // Check role access
  const match = ROUTE_ROLE_MAP.find((r) => pathname.startsWith(r.prefix));
  if (match && !match.roles.includes(user.role)) {
    return NextResponse.redirect(new URL(ROLE_DEFAULT_ROUTE[user.role] ?? '/login', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/login',
    '/dashboard/:path*',
    '/admin/:path*',
    '/sales/:path*',
    '/operations/:path*',
    '/super-admin/:path*',
    '/erp/:path*',
  ],
};
