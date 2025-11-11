'use client';
import { motion } from 'framer-motion';

export function Hero() {
	return (
		<section className="relative overflow-hidden">
			<div className="pointer-events-none absolute inset-0">
				<div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[color:var(--primary)]/20 blur-3xl" />
				<div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[color:var(--secondary)]/20 blur-3xl" />
			</div>
			<div className="container-radiante py-16 md:py-24">
				<div className="grid md:grid-cols-2 gap-10 items-center">
					<div>
						<motion.h1
							initial={{ y: 20, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.6 }}
							className="font-extrabold"
						>
							<span className="block text-white">Scrims de Valorant</span>
							<span className="block bg-gradient-to-r from-[color:var(--primary)] to-[color:var(--secondary)] bg-clip-text text-transparent">
								para elevar seu jogo
							</span>
						</motion.h1>
						<motion.p
							initial={{ y: 20, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.7, delay: 0.1 }}
							className="mt-5 max-w-xl"
						>
							Organize partidas, encontre times compatíveis e aprenda táticas no nosso blog.
							Junte-se ao servidor e participe da comunidade Radiante.
						</motion.p>

						<motion.div
							initial={{ y: 20, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ duration: 0.7, delay: 0.2 }}
							className="mt-8 flex items-center gap-4"
						>
							<a
								className="btn-primary"
								href="https://discord.gg/radiante"
								target="_blank"
								rel="noreferrer"
							>
								Entrar no Discord
							</a>
							<a
								className="btn-outline"
								href="/scrims"
							>
								Ver scrims
							</a>
						</motion.div>
					</div>

					<motion.div
						initial={{ scale: 0.95, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={{ duration: 0.8, delay: 0.1 }}
						className="relative aspect-square rounded-2xl glass"
					>
						<div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[color:var(--primary)]/20 to-[color:var(--secondary)]/20" />
						<div className="absolute inset-0 grid place-items-center">
							<div className="text-center">
								<p className="text-white/60">Comunidade</p>
								<p className="text-5xl md:text-6xl font-extrabold tracking-widest text-white">RADIANTE</p>
								<p className="mt-2 text-white/60">Valorant • Scrims • Táticas</p>
							</div>
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}


