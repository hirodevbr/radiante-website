import jwt from 'jsonwebtoken';
import { UserRole } from './users';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

export type JwtPayload = {
	sub: string; // user id
	username: string;
	role: UserRole;
};

export function signToken(payload: JwtPayload, expiresIn = '7d') {
	return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function verifyToken(token: string): JwtPayload | null {
	try {
		return jwt.verify(token, JWT_SECRET) as JwtPayload;
	} catch {
		return null;
	}
}


