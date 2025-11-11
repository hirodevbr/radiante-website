'use client';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import React from 'react';

type Props = {
	children: React.ReactNode;
	className?: string;
	delay?: number;
};

export function MotionCard({ children, className, delay = 0 }: Props) {
	return (
		<motion.div
			initial={{ y: 14, opacity: 0 }}
			whileInView={{ y: 0, opacity: 1 }}
			viewport={{ once: true, margin: '-60px' }}
			transition={{ duration: 0.6, delay }}
			className={clsx('rounded-xl border border-white/10 bg-[rgba(255,255,255,0.03)] hud', className)}
		>
			{children}
		</motion.div>
	);
}


