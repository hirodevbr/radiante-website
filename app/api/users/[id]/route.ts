import { NextRequest, NextResponse } from 'next/server';
import { deleteUser, seedOwnerIfEmpty } from '@/lib/users';
import { verifyToken } from '@/lib/jwt';

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
	await seedOwnerIfEmpty();
	const token = req.cookies.get('auth_token')?.value;
	const payload = token ? verifyToken(token) : null;
	if (!payload || (payload.role !== 'admin' && payload.role !== 'owner')) {
		return NextResponse.json({ error: 'Não autorizado.' }, { status: 401 });
	}
	try {
		await deleteUser(params.id, payload.role);
		return NextResponse.json({ ok: true });
	} catch (e: any) {
		return NextResponse.json({ error: e.message ?? 'Erro ao deletar usuário.' }, { status: 400 });
	}
}


