import { NextRequest, NextResponse } from 'next/server';
import { createAdminUser, listUsers, seedOwnerIfEmpty } from '@/lib/users';
import { verifyToken } from '@/lib/jwt';

function requireAdminOrOwner(req: NextRequest) {
	const token = req.cookies.get('auth_token')?.value;
	const payload = token ? verifyToken(token) : null;
	if (!payload || (payload.role !== 'admin' && payload.role !== 'owner')) {
		return null;
	}
	return payload;
}

export async function GET(req: NextRequest) {
	await seedOwnerIfEmpty();
	const payload = requireAdminOrOwner(req);
	if (!payload) return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
	const users = await listUsers();
	// Ocultar hash
	return NextResponse.json({
		users: users.map(u => ({ id: u.id, username: u.username, role: u.role, createdAt: u.createdAt })),
	});
}

export async function POST(req: NextRequest) {
	await seedOwnerIfEmpty();
	const payload = requireAdminOrOwner(req);
	if (!payload) return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
	const { username, password } = await req.json();
	if (!username || !password) {
		return NextResponse.json({ error: 'Usuário e senha são obrigatórios.' }, { status: 400 });
	}
	try {
		const user = await createAdminUser(username, password, payload.role);
		return NextResponse.json({ user: { id: user.id, username: user.username, role: user.role } });
	} catch (e: any) {
		return NextResponse.json({ error: e.message ?? 'Erro ao criar usuário.' }, { status: 400 });
	}
}


