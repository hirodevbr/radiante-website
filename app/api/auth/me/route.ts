import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';

export async function GET(req: NextRequest) {
	const token = req.cookies.get('auth_token')?.value;
	if (!token) return NextResponse.json({ user: null });
	const payload = verifyToken(token);
	if (!payload) return NextResponse.json({ user: null });
	return NextResponse.json({ user: { id: payload.sub, username: payload.username, role: payload.role } });
}


