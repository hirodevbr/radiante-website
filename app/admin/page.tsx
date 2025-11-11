'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';

type User = { id: string; username: string; role: 'owner' | 'admin'; createdAt: string };

export default function AdminDashboard() {
	const [user, setUser] = useState<User | null>(null);
	const [users, setUsers] = useState<User[]>([]);
	const [loading, setLoading] = useState(true);
	const [form, setForm] = useState({ username: '', password: '' });
	const [error, setError] = useState<string | null>(null);
	const [query, setQuery] = useState('');

	async function fetchMe() {
		const res = await fetch('/api/auth/me', { cache: 'no-store' });
		const data = await res.json();
		setUser(data.user);
	}

	async function fetchUsers() {
		const res = await fetch('/api/users', { cache: 'no-store' });
		const data = await res.json();
		if (res.ok) setUsers(data.users);
	}

	useEffect(() => {
		(async () => {
			await fetchMe();
			await fetchUsers();
			setLoading(false);
		})();
	}, []);

	async function createAdmin(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		const res = await fetch('/api/users', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(form),
		});
		const data = await res.json();
		if (!res.ok) {
			setError(data.error || 'Erro ao criar usuário');
		} else {
			setForm({ username: '', password: '' });
			await fetchUsers();
		}
	}

	async function removeUser(id: string) {
		setError(null);
		const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
		const data = await res.json();
		if (!res.ok) {
			setError(data.error || 'Erro ao deletar usuário');
		} else {
			await fetchUsers();
		}
	}

	async function logout() {
		await fetch('/api/auth/logout', { method: 'POST' });
		try { localStorage.setItem('auth:changed', String(Date.now())); } catch {}
		location.href = '/admin/login';
	}

	const filtered = useMemo(() => {
		if (!query) return users;
		return users.filter(u =>
			u.username.toLowerCase().includes(query.toLowerCase()) ||
			u.role.toLowerCase().includes(query.toLowerCase())
		);
	}, [users, query]);

	if (loading) return <section className="container-radiante py-12"><p className="text-white/70">Carregando…</p></section>;

	return (
		<section className="container-radiante py-12">
			<div className="flex items-center justify-between">
				<h1 className="font-extrabold">Painel Admin</h1>
				<div className="flex items-center gap-3">
					<span className="rounded-full px-2 py-1 text-xs bg-white/10 border border-white/15 text-white/70">
						{user?.role === 'owner' ? 'Dono' : 'Admin'}
					</span>
					<p className="text-white/70 text-sm">Logado como {user?.username}</p>
					<button onClick={logout} className="rounded-md border border-white/15 px-3 py-2 text-sm hover:bg-white/10">Sair</button>
				</div>
			</div>

			<div className="grid md:grid-cols-2 gap-8 mt-8">
				<motion.div
					initial={{ y: 16, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.5 }}
					className="card hud"
				>
					<h3 className="font-semibold">Criar novo admin</h3>
					<form className="mt-4 grid gap-3" onSubmit={createAdmin}>
						<input
							required
							placeholder="Usuário (ex: joao)"
							value={form.username}
							onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
							className="w-full rounded-md bg-white/5 border border-white/10 px-3 py-2"
						/>
						<input
							required
							type="password"
							placeholder="Senha temporária"
							value={form.password}
							onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
							className="w-full rounded-md bg-white/5 border border-white/10 px-3 py-2"
						/>
						<button type="submit" className="rounded-md bg-[color:var(--primary)] px-4 py-2 font-semibold text-white hover:brightness-110 shadow-neon">
							Criar admin
						</button>
						{error && <p className="text-red-400 text-sm">{error}</p>}
					</form>
					<p className="text-xs text-white/50 mt-3">Somente o dono pode remover qualquer admin. Remover dono é bloqueado para evitar perda de acesso.</p>
				</motion.div>

				<motion.div
					initial={{ y: 16, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.5, delay: 0.05 }}
					className="card hud"
				>
					<div className="flex items-center justify-between">
						<h3 className="font-semibold">Contas</h3>
						<input
							placeholder="Buscar por usuário/nível"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							className="rounded-md bg-white/5 border border-white/10 px-3 py-1.5 text-sm"
						/>
					</div>
					<div className="mt-4 grid gap-3">
						{filtered.map(u => (
							<div key={u.id} className="flex items-center justify-between border border-white/10 rounded-md px-3 py-2 bg-white/5">
								<div>
									<p className="text-white">{u.username}</p>
									<p className="text-white/60 text-xs">
										<span className="rounded-full px-2 py-0.5 text-[10px] bg-white/10 border border-white/15 uppercase tracking-wider">
											{u.role}
										</span>
										{' '}• {new Date(u.createdAt).toLocaleString()}
									</p>
								</div>
								<button
									disabled={u.role === 'owner'}
									onClick={() => removeUser(u.id)}
									className="rounded-md border border-white/15 px-3 py-1.5 text-sm hover:bg-white/10 disabled:opacity-50"
								>
									Remover
								</button>
							</div>
						))}
						{filtered.length === 0 && <p className="text-white/60 text-sm">Nenhuma conta encontrada.</p>}
					</div>
				</motion.div>
			</div>
		</section>
	);
}


