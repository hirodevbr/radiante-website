'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export function CtaBanner() {
	return (
		<section className="py-12">
			<div className="container-radiante">
				<motion.div
					initial={{ scale: 0.98, opacity: 0 }}
					whileInView={{ scale: 1, opacity: 1 }}
					viewport={{ once: true, margin: '-120px' }}
					transition={{ duration: 0.6 }}
					className="card hud relative overflow-hidden"
				>
					<div className="absolute -right-10 -top-10 w-60 h-60 rounded-full bg-[color:var(--secondary)]/20 blur-3xl" />
					<div className="absolute -left-10 -bottom-10 w-60 h-60 rounded-full bg-[color:var(--primary)]/20 blur-3xl" />
					<div className="relative z-10 md:flex items-center justify-between gap-6">
						<div>
							<h3 className="text-white font-extrabold text-2xl">Pronto para entrar em campo?</h3>
							<p className="subtle mt-1">Crie ou encontre scrims agora e evolua com a Radiante.</p>
						</div>
						<div className="mt-4 md:mt-0 flex gap-3">
							<Link href="/scrims" className="btn-primary">Ver scrims</Link>
							<a href="https://discord.gg/radiante" target="_blank" rel="noreferrer" className="btn-outline">Entrar no Discord</a>
						</div>
					</div>
				</motion.div>
			</div>
		</section>
	);
}


