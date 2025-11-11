'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export function Navbar() {
	const [me, setMe] = useState<{ username: string; role: 'owner' | 'admin' } | null>(null);
	const [loading, setLoading] = useState(true);
		async function refreshMe() {
			const res = await fetch('/api/auth/me', { cache: 'no-store' });
			const data = await res.json();
			setMe(data.user);
			setLoading(false);
		}
		useEffect(() => {
			refreshMe();
			function onFocus() {
				refreshMe();
			}
			function onStorage(e: StorageEvent) {
				if (e.key === 'auth:changed') refreshMe();
			}
			window.addEventListener('focus', onFocus);
			window.addEventListener('storage', onStorage);
			return () => {
				window.removeEventListener('focus', onFocus);
				window.removeEventListener('storage', onStorage);
			};
		}, []);

	async function logout() {
		await fetch('/api/auth/logout', { method: 'POST' });
		location.href = '/admin/login';
	}
	return (
		<header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-md">
			<div className="container-radiante h-16 flex items-center justify-between">
				<Link href="/" className="flex items-center gap-3">
					<Image
						src="https://images-ext-1.discordapp.net/external/ZnFTw28zhmnfwSd7X_RkloNpNPEks_zKc08ILIJL1iE/%3Fsize%3D4096/https/cdn.discordapp.com/icons/964720877579165708/a_433c7927f61375bfb14a583fb3b273e4.gif"
						alt="Radiante"
						width={28}
						height={28}
					/>
					<span className="font-extrabold tracking-wider bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--secondary)] bg-clip-text text-transparent">
						RADIANTE
					</span>
				</Link>

				<nav className="flex items-center gap-2">
					<Link href="/scrims" className="btn-ghost text-sm">Scrims</Link>
					<Link href="/blog" className="btn-ghost text-sm">Blog</Link>
					<Link href="/admin" className="btn-ghost text-sm">Admin</Link>
					<a href="https://discord.gg/radiante" target="_blank" rel="noreferrer" className="btn-outline text-sm">
						Discord
					</a>
					{loading ? (
						<span className="text-white/60 text-sm">Carregando…</span>
					) : me ? (
						<div className="flex items-center gap-3">
							<span className="text-white/80 text-sm hidden sm:inline">{me.username} ({me.role})</span>
							<button
								onClick={logout}
								className="btn-outline text-sm px-3 py-1.5"
							>
								Sair
							</button>
						</div>
					) : (
						<Link href="/admin/login" className="btn-primary text-sm">Entrar</Link>
					)}
				</nav>
			</div>
		</header>
	);
}


