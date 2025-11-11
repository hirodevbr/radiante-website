'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function AdminLoginPage() {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	async function submit(e: React.FormEvent) {
		e.preventDefault();
		setError(null);
		setLoading(true);
		const res = await fetch('/api/auth/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ username, password }),
		});
		setLoading(false);
		const data = await res.json();
		if (!res.ok) {
			setError(data.error || 'Falha ao entrar.');
			return;
		}
		try {
			localStorage.setItem('auth:changed', String(Date.now()));
		} catch {}
		location.href = '/admin';
	}

	return (
		<section className="container-radiante py-20">
			<div className="mx-auto max-w-md">
				<motion.div
					initial={{ y: 20, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.6 }}
					className="card hud rounded-2xl p-8 shadow-neon"
				>
					<div className="flex items-center gap-3">
						<img
							src="https://images-ext-1.discordapp.net/external/ZnFTw28zhmnfwSd7X_RkloNpNPEks_zKc08ILIJL1iE/%3Fsize%3D4096/https/cdn.discordapp.com/icons/964720877579165708/a_433c7927f61375bfb14a583fb3b273e4.gif"
							alt="Radiante"
							className="w-10 h-10 rounded"
						/>
						<h1 className="font-extrabold">Painel Admin</h1>
					</div>
					<p className="mt-2 text-white/70">Entre com suas credenciais para continuar.</p>
					<form className="mt-6 grid gap-4" onSubmit={submit}>
						<div>
							<label className="block text-xs uppercase tracking-wider text-white/60 mb-1">Usuário</label>
							<input
								required
								placeholder="ex: hiro"
								value={username}
								onChange={(e) => setUsername(e.target.value)}
								className="w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--secondary)]/50"
							/>
						</div>
						<div>
							<label className="block text-xs uppercase tracking-wider text-white/60 mb-1">Senha</label>
							<input
								required
								type="password"
								placeholder="Sua senha"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--secondary)]/50"
							/>
						</div>
						<button disabled={loading} type="submit" className="btn-primary disabled:opacity-50">
							{loading ? 'Entrando…' : 'Entrar'}
						</button>
						{error && <p className="text-red-400 text-sm">{error}</p>}
					</form>
				</motion.div>
			</div>
		</section>
	);
}


