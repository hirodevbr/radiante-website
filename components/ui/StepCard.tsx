'use client';
import { motion } from 'framer-motion';

type Props = {
	step: number;
	title: string;
	description: string;
	delay?: number;
};

export function StepCard({ step, title, description, delay = 0 }: Props) {
	return (
		<motion.div
			initial={{ y: 20, opacity: 0 }}
			whileInView={{ y: 0, opacity: 1 }}
			viewport={{ once: true, margin: '-80px' }}
			transition={{ duration: 0.6, delay }}
			className="card hud"
		>
			<div className="flex items-start gap-4">
				<div className="rounded-full w-9 h-9 grid place-items-center bg-[color:var(--primary)]/20 border border-[color:var(--primary)]/40 text-white font-bold">
					{step}
				</div>
				<div>
					<h4 className="text-white font-semibold">{title}</h4>
					<p className="subtle mt-1">{description}</p>
				</div>
			</div>
		</motion.div>
	);
}


