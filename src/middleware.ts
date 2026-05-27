import createIntlMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createIntlMiddleware(routing);

const PUBLIC_PATTERNS = [
  /^\/(vi|en)\/?$/,
  /^\/(vi|en)\/login(\/.*)?$/,
  /^\/(vi|en)\/forgot-password(\/.*)?$/,
  /^\/(vi|en)\/reset-password(\/.*)?$/,
  /^\/(vi|en)\/request-access(\/.*)?$/,
  /^\/(vi|en)\/helpdesk(\/.*)?$/,
  /^\/(vi|en)\/security-notice(\/.*)?$/,
  /^\/(vi|en)\/legal(\/.*)?$/,
];

const ADMIN_PATTERN = /^\/(vi|en)\/admin(\/.*)?$/;

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // Should never match these because of `config.matcher`, but defence in depth.
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.match(/\.(png|jpg|jpeg|svg|ico|webp|css|js|map|txt|xml)$/)
  ) {
    return NextResponse.next();
  }

  const isPublic = PUBLIC_PATTERNS.some((p) => p.test(pathname));
  const session = req.cookies.get('dds_session')?.value;
  const role = req.cookies.get('dds_role')?.value;

  if (!isPublic && !session) {
    const locale = pathname.match(/^\/(vi|en)/)?.[1] || 'vi';
    const url = req.nextUrl.clone();
    url.pathname = `/${locale}/login`;
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  if (ADMIN_PATTERN.test(pathname)) {
    const allowed = role === 'IT_ADMIN' || role === 'SUPER_ADMIN' || role === 'DIRECTOR';
    if (!allowed) {
      const locale = pathname.match(/^\/(vi|en)/)?.[1] || 'vi';
      const url = req.nextUrl.clone();
      url.pathname = `/${locale}/dashboard`;
      return NextResponse.redirect(url);
    }
  }

  return intlMiddleware(req);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon|.*\\..*).*)'],
};
