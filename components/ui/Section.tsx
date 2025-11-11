'use client';
import { motion } from 'framer-motion';
import React from 'react';

type Props = {
	title: string;
	subtitle?: string;
	children: React.ReactNode;
	className?: string;
};

export function Section({ title, subtitle, children, className }: Props) {
	return (
		<section className={className}>
			<div className="container-radiante">
				<motion.div
					initial={{ y: 16, opacity: 0 }}
					whileInView={{ y: 0, opacity: 1 }}
					viewport={{ once: true, margin: '-80px' }}
					transition={{ duration: 0.6 }}
				>
					<h2 className="section-title">{title}</h2>
					{subtitle && <p className="subtle mt-2">{subtitle}</p>}
				</motion.div>
				<div className="mt-8">
					{children}
				</div>
			</div>
		</section>
	);
}


