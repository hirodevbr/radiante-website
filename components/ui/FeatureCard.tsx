'use client';
import { motion } from 'framer-motion';
import React from 'react';

type Props = {
	icon?: React.ReactNode;
	title: string;
	description: string;
	delay?: number;
};

export function FeatureCard({ icon, title, description, delay = 0 }: Props) {
	return (
		<motion.div
			initial={{ y: 18, opacity: 0 }}
			whileInView={{ y: 0, opacity: 1 }}
			viewport={{ once: true, margin: '-80px' }}
			transition={{ duration: 0.6, delay }}
			className="card hud"
		>
			<div className="flex items-start gap-3">
				{icon && <div className="shrink-0">{icon}</div>}
				<div>
					<h3 className="text-white font-semibold">{title}</h3>
					<p className="subtle mt-2">{description}</p>
				</div>
			</div>
		</motion.div>
	);
}


