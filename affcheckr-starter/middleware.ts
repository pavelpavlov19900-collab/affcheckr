import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locales = ['en','es','de'];
  const hasLocale = locales.some(l => pathname.startsWith(`/${l}`) || pathname === `/${l}`);
  if (!hasLocale && pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/en';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
