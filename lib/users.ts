import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

export type UserRole = 'owner' | 'admin';
export type UserRecord = {
	id: string;
	username: string;
	passwordHash: string;
	role: UserRole;
	createdAt: string;
};

const USERS_PATH = path.join(process.cwd(), 'data', 'users.json');

async function ensureUsersFile() {
	try {
		await fs.access(USERS_PATH);
	} catch {
		await fs.mkdir(path.dirname(USERS_PATH), { recursive: true });
		await fs.writeFile(USERS_PATH, JSON.stringify({ users: [] }, null, 2), 'utf-8');
	}
}

async function readUsers(): Promise<{ users: UserRecord[] }> {
	await ensureUsersFile();
	const raw = await fs.readFile(USERS_PATH, 'utf-8');
	return JSON.parse(raw);
}

async function writeUsers(data: { users: UserRecord[] }) {
	await fs.writeFile(USERS_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export async function seedOwnerIfEmpty(): Promise<UserRecord> {
	const data = await readUsers();
	if (data.users.length > 0) return data.users.find(u => u.role === 'owner')!;
	const username = process.env.OWNER_USERNAME || 'owner';
	const password = process.env.OWNER_PASSWORD || 'change-me-now';
	const passwordHash = await bcrypt.hash(password, 10);
	const owner: UserRecord = {
		id: crypto.randomUUID(),
		username,
		passwordHash,
		role: 'owner',
		createdAt: new Date().toISOString(),
	};
	data.users.push(owner);
	await writeUsers(data);
	console.warn(`[Radiante] Owner criado: ${username}. Altere a senha no painel admin.`);
	return owner;
}

export async function findUserByUsername(username: string) {
	const data = await readUsers();
	return data.users.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
}

export async function findUserById(id: string) {
	const data = await readUsers();
	return data.users.find(u => u.id === id) || null;
}

export async function listUsers(): Promise<UserRecord[]> {
	const data = await readUsers();
	return data.users;
}

export async function createAdminUser(username: string, password: string, creatorRole: UserRole): Promise<UserRecord> {
	if (creatorRole !== 'owner' && creatorRole !== 'admin') {
		throw new Error('Permissão insuficiente.');
	}
	const existing = await findUserByUsername(username);
	if (existing) throw new Error('Usuário já existe.');
	const passwordHash = await bcrypt.hash(password, 10);
	const user: UserRecord = {
		id: crypto.randomUUID(),
		username,
		passwordHash,
		role: 'admin', // somente owner pode existir como owner e é único
		createdAt: new Date().toISOString(),
	};
	const data = await readUsers();
	data.users.push(user);
	await writeUsers(data);
	return user;
}

export async function deleteUser(targetId: string, actorRole: UserRole) {
	const data = await readUsers();
	const target = data.users.find(u => u.id === targetId);
	if (!target) throw new Error('Usuário não encontrado.');
	if (target.role === 'owner') {
		if (actorRole !== 'owner') {
			throw new Error('Somente o dono pode remover o dono.');
		} else {
			// Evitar lockout: não permitir remover o único owner
			throw new Error('Não é permitido remover a conta do dono.');
		}
	}
	// Admin pode deletar admin; owner pode deletar qualquer admin
	if (actorRole !== 'owner' && actorRole !== 'admin') {
		throw new Error('Permissão insuficiente.');
	}
	data.users = data.users.filter(u => u.id !== targetId);
	await writeUsers(data);
}

export async function verifyPassword(user: UserRecord, password: string) {
	return bcrypt.compare(password, user.passwordHash);
}


