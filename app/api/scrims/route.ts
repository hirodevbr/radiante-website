import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';
import { verifyToken } from '@/lib/jwt';
import { NextRequest } from 'next/server';

const DATA_PATH = path.join(process.cwd(), 'data', 'scrims.json');

async function ensureFile() {
	try {
		await fs.access(DATA_PATH);
	} catch {
		await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
		await fs.writeFile(DATA_PATH, JSON.stringify({ scrims: [] }, null, 2), 'utf-8');
	}
}

export async function GET() {
	await ensureFile();
	const raw = await fs.readFile(DATA_PATH, 'utf-8');
	return NextResponse.json(JSON.parse(raw));
}

export async function POST(request: NextRequest) {
	await ensureFile();
	const token = request.cookies.get('auth_token')?.value;
	const payload = token ? verifyToken(token) : null;
	const role = payload?.role ?? 'member';
	if (role !== 'admin' && role !== 'owner') {
		return NextResponse.json({ error: 'Apenas administradores podem criar scrims.' }, { status: 403 });
	}
	const body = await request.json();
	const { title, dateISO, rank, region, notes } = body ?? {};
	if (!title || !dateISO || !rank || !region) {
		return NextResponse.json({ error: 'Campos obrigatórios ausentes.' }, { status: 400 });
	}
	const raw = await fs.readFile(DATA_PATH, 'utf-8');
	const data = JSON.parse(raw) as { scrims: any[] };
	const id = crypto.randomUUID();
	data.scrims.push({ id, title, dateISO, rank, region, notes: notes ?? '' });
	await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2), 'utf-8');
	return NextResponse.json({ ok: true, id });
}


