import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from './lib/jwt';

export function middleware(req: NextRequest) {
	const { pathname } = req.nextUrl;
	// Se tentar acessar /admin (qualquer rota), exigir auth (exceto /admin/login)
	if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
		const token = req.cookies.get('auth_token')?.value;
		const payload = token ? verifyToken(token) : null;
		if (!payload || (payload.role !== 'owner' && payload.role !== 'admin')) {
			const url = req.nextUrl.clone();
			url.pathname = '/admin/login';
			return NextResponse.redirect(url);
		}
	}
	// Se já estiver logado e tentar acessar /admin/login, redirecionar para /admin
	if (pathname === '/admin/login') {
		const token = req.cookies.get('auth_token')?.value;
		const payload = token ? verifyToken(token) : null;
		if (payload && (payload.role === 'owner' || payload.role === 'admin')) {
			const url = req.nextUrl.clone();
			url.pathname = '/admin';
			return NextResponse.redirect(url);
		}
	}
	return NextResponse.next();
}

export const config = {
	matcher: ['/admin/:path*'],
};


