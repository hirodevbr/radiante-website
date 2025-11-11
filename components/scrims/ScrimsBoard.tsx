/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useEffect, useMemo, useState } from 'react';
import { format } from 'date-fns';
import Link from 'next/link';

type Scrim = {
	id: string;
	title: string;
	dateISO: string;
	rank: string;
	region: string;
	notes?: string;
};

const RANKS = ['Iron', 'Bronze', 'Prata', 'Ouro', 'Platina', 'Diamante', 'Ascendente', 'Imortal', 'Radiante'];
const REGIONS = ['BR', 'NA', 'LATAM', 'EU'];

export default function ScrimsBoard() {
	const [me, setMe] = useState<{ username: string; role: 'owner' | 'admin' } | null>(null);
	const [authLoading, setAuthLoading] = useState(true);
	const [scrims, setScrims] = useState<Scrim[]>([]);
	const [loading, setLoading] = useState(true);
	const [rank, setRank] = useState<string>('Todos');
	const [region, setRegion] = useState<string>('Todos');

	const [form, setForm] = useState<{ title: string; dateISO: string; rank: string; region: string; notes: string }>({
		title: '',
		dateISO: '',
		rank: 'Ouro',
		region: 'BR',
		notes: '',
	});

	async function fetchScrims() {
		setLoading(true);
		const res = await fetch('/api/scrims', { cache: 'no-store' });
		const data = await res.json();
		setScrims(data.scrims ?? []);
		setLoading(false);
	}

	useEffect(() => {
		fetchScrims();
		(async () => {
			const res = await fetch('/api/auth/me', { cache: 'no-store' });
			const data = await res.json();
			setMe(data.user);
			setAuthLoading(false);
		})();
		function onStorage(e: StorageEvent) {
			if (e.key === 'auth:changed') {
				(async () => {
					const res = await fetch('/api/auth/me', { cache: 'no-store' });
					const data = await res.json();
					setMe(data.user);
				})();
			}
		}
		window.addEventListener('storage', onStorage);
		return () => window.removeEventListener('storage', onStorage);
	}, []);

	const filtered = useMemo(() => {
		return scrims
			.filter((s) => (rank === 'Todos' ? true : s.rank === rank))
			.filter((s) => (region === 'Todos' ? true : s.region === region))
			.sort((a, b) => a.dateISO.localeCompare(b.dateISO));
	}, [scrims, rank, region]);

	async function submit(e: React.FormEvent) {
		e.preventDefault();
		const res = await fetch('/api/scrims', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(form),
		});
		if (res.ok) {
			setForm({ title: '', dateISO: '', rank: 'Ouro', region: 'BR', notes: '' });
			fetchScrims();
		}
	}

	return (
		<div className="grid md:grid-cols-[1.2fr_0.8fr] gap-8">
			<div>
				<div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
					<div className="flex gap-3">
						<select value={rank} onChange={(e) => setRank(e.target.value)} className="select">
							<option>Todos</option>
							{RANKS.map((r) => <option key={r}>{r}</option>)}
						</select>
						<select value={region} onChange={(e) => setRegion(e.target.value)} className="select">
							<option>Todos</option>
							{REGIONS.map((r) => <option key={r}>{r}</option>)}
						</select>
					</div>
					<button onClick={fetchScrims} className="btn-outline text-sm">
						Atualizar
					</button>
				</div>

				<div className="mt-6 grid gap-4">
					{loading && <p className="text-white/60">Carregando…</p>}
					{!loading && filtered.length === 0 && <p className="text-white/60">Nenhuma scrim encontrada.</p>}
					{filtered.map((s) => (
						<div key={s.id} className="card hud">
							<div className="flex items-center justify-between gap-4">
								<div>
									<h3 className="font-semibold text-white">{s.title}</h3>
									<p className="text-white/60 text-sm mt-1">
										{format(new Date(s.dateISO), 'dd/MM/yyyy HH:mm')} • {s.rank} • {s.region}
									</p>
								</div>
								<a
									href="https://discord.gg/radiante"
									target="_blank"
									rel="noreferrer"
									className="btn btn-ghost"
								>
									Combinar no Discord
								</a>
							</div>
							{s.notes && <p className="mt-3 text-white/75">{s.notes}</p>}
						</div>
					))}
				</div>
			</div>

			<div className="card hud">
				<h3 className="font-semibold">Criar scrim</h3>
				{authLoading ? (
					<p className="mt-4 text-white/70">Carregando…</p>
				) : !me ? (
					<div className="mt-4">
						<p className="text-white/70">Entre no painel admin para criar scrims.</p>
						<Link
							href="/admin/login"
							className="mt-4 btn-primary"
						>Ir para login</Link>
					</div>
				) : me.role !== 'admin' && me.role !== 'owner' ? (
					<p className="mt-4 text-white/70">
						Seu perfil é <strong>membro</strong>. Apenas administradores podem criar scrims. Você pode participar usando o botão “Combinar no Discord”.
					</p>
				) : (
					<form className="mt-4 grid gap-3" onSubmit={submit}>
						<input
							required
							placeholder="Título (ex: 5x5 treino — mapas: Ascent/Bind)"
							value={form.title}
							onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
							className="input"
						/>
						<input
							required
							type="datetime-local"
							value={form.dateISO}
							onChange={(e) => setForm((f) => ({ ...f, dateISO: e.target.value }))}
							className="input"
						/>
						<div className="grid grid-cols-2 gap-3">
							<select
								value={form.rank}
								onChange={(e) => setForm((f) => ({ ...f, rank: e.target.value }))}
								className="select"
							>
								{RANKS.map((r) => <option key={r}>{r}</option>)}
							</select>
							<select
								value={form.region}
								onChange={(e) => setForm((f) => ({ ...f, region: e.target.value }))}
								className="select"
							>
								{REGIONS.map((r) => <option key={r}>{r}</option>)}
							</select>
						</div>
						<textarea
							placeholder="Observações (horário flex, mapa preferido, etc.)"
							value={form.notes}
							onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
							className="textarea"
							rows={3}
						/>
						<button
							type="submit"
							className="btn-primary"
						>
							Publicar scrim
						</button>
					</form>
				)}
			</div>
		</div>
	);
}


