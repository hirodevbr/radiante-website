import { NextResponse } from 'next/server';
import { findUserByUsername, seedOwnerIfEmpty, verifyPassword } from '@/lib/users';
import { signToken } from '@/lib/jwt';

export async function POST(req: Request) {
	await seedOwnerIfEmpty();
	const { username, password } = await req.json();
	if (!username || !password) {
		return NextResponse.json({ error: 'Usuário e senha obrigatórios.' }, { status: 400 });
	}
	const user = await findUserByUsername(username);
	if (!user) {
		return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
	}
	const ok = await verifyPassword(user, password);
	if (!ok) {
		return NextResponse.json({ error: 'Credenciais inválidas.' }, { status: 401 });
	}
	const token = signToken({ sub: user.id, username: user.username, role: user.role });
	const res = NextResponse.json({ ok: true, user: { id: user.id, username: user.username, role: user.role } });
	res.cookies.set('auth_token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' });
	return res;
}


